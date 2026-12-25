import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { HTTPException } from 'hono/http-exception'
import { EmailMessage } from 'cloudflare:email'
import { ENQUIRY_STATUSES, FOLDERS, type Enquiry, type FileRecord, type Snippet } from '../shared/types'
import { verifyAccessJwt } from './access'

type Env = {
  DB: D1Database
  FILES: R2Bucket
  MAILER: SendEmail
  ASSETS: Fetcher
  SITE_ORIGIN: string
  MAIL_FROM: string
  ALLOWED_EMAILS: string
  ACCESS_TEAM_DOMAIN: string
  ACCESS_AUD: string
}

type Vars = { user: string }

const app = new Hono<{ Bindings: Env; Variables: Vars }>()

const MAX_UPLOAD_BYTES = 50 * 1024 * 1024

// ---------------------------------------------------------------------------
// Public: the website contact form posts here. Everything else needs a login.
// ---------------------------------------------------------------------------

app.use('/api/enquiry', (c, next) =>
  cors({
    origin: [c.env.SITE_ORIGIN, 'http://localhost:3000'],
    allowMethods: ['POST', 'OPTIONS'],
    allowHeaders: ['Content-Type'],
  })(c, next),
)

app.post('/api/enquiry', async (c) => {
  const body = await c.req.json<Record<string, unknown>>().catch(() => ({}) as Record<string, unknown>)
  // Honeypot: real people never fill in this hidden field.
  if (typeof body.website === 'string' && body.website.trim()) return c.json({ ok: true })

  const field = (key: string, max: number) => (typeof body[key] === 'string' ? (body[key] as string).trim().slice(0, max) : '')
  const enquiry = {
    name: field('name', 120),
    role: field('role', 120),
    school: field('school', 200),
    contact: field('contact', 200),
    message: field('message', 4000),
  }
  if (!enquiry.name || !enquiry.school || !enquiry.message) {
    return c.json({ error: 'Name, school and message are required.' }, 400)
  }

  const row = await c.env.DB.prepare(
    'INSERT INTO enquiries (name, role, school, contact, message) VALUES (?, ?, ?, ?, ?) RETURNING id',
  )
    .bind(enquiry.name, enquiry.role || null, enquiry.school, enquiry.contact || null, enquiry.message)
    .first<{ id: number }>()

  c.executionCtx.waitUntil(
    sendMail(c.env, `New enquiry: ${enquiry.school}`, [
      `${enquiry.name}${enquiry.role ? `, ${enquiry.role}` : ''} at ${enquiry.school} sent an enquiry from the website.`,
      '',
      enquiry.message,
      '',
      `Contact: ${enquiry.contact || 'not given (they were sent to WhatsApp)'}`,
      '',
      `Open it in the dashboard: https://office.everythingschoolhealth.com/#enquiry-${row?.id ?? ''}`,
    ]).catch((err) => console.error('enquiry email failed', err)),
  )

  return c.json({ ok: true })
})

// ---------------------------------------------------------------------------
// Login: Cloudflare Access sits in front of office.everythingschoolhealth.com.
// The worker checks Access's signed token as well, so nothing is reachable
// without it, and only approved emails get in.
// ---------------------------------------------------------------------------

app.use('/api/*', async (c, next) => {
  const host = new URL(c.req.url).hostname
  const isLocal = host === 'localhost' || host === '127.0.0.1'
  const allowed = c.env.ALLOWED_EMAILS.split(',').map((e) => e.trim().toLowerCase())

  if (isLocal && !c.env.ACCESS_AUD) {
    c.set('user', allowed[0] ?? 'local@dev')
    return next()
  }

  const token = c.req.header('Cf-Access-Jwt-Assertion')
  if (!token || !c.env.ACCESS_TEAM_DOMAIN || !c.env.ACCESS_AUD) {
    throw new HTTPException(401, { message: 'Please sign in.' })
  }
  const email = await verifyAccessJwt(token, c.env.ACCESS_TEAM_DOMAIN, c.env.ACCESS_AUD)
  if (!email || !allowed.includes(email.toLowerCase())) {
    throw new HTTPException(403, { message: 'This account does not have access to ESH Office.' })
  }
  c.set('user', email)
  await next()
})

app.get('/api/me', (c) => c.json({ email: c.get('user') }))

// --- Enquiries --------------------------------------------------------------

app.get('/api/enquiries', async (c) => {
  const { results } = await c.env.DB.prepare(
    `SELECT * FROM enquiries ORDER BY CASE status WHEN 'new' THEN 0 ELSE 1 END, created_at DESC LIMIT 500`,
  ).all<Enquiry>()
  return c.json(results)
})

app.patch('/api/enquiries/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const body = await c.req.json<{ status?: string; notes?: string }>()
  if (body.status !== undefined && !ENQUIRY_STATUSES.includes(body.status as never)) {
    return c.json({ error: 'Unknown status.' }, 400)
  }
  const row = await c.env.DB.prepare(
    `UPDATE enquiries SET status = COALESCE(?, status), notes = COALESCE(?, notes), updated_at = datetime('now')
     WHERE id = ? RETURNING *`,
  )
    .bind(body.status ?? null, body.notes !== undefined ? body.notes.slice(0, 8000) : null, id)
    .first<Enquiry>()
  if (!row) return c.json({ error: 'Enquiry not found.' }, 404)
  return c.json(row)
})

// --- Files ------------------------------------------------------------------

app.get('/api/files', async (c) => {
  const folder = c.req.query('folder')
  const q = c.req.query('q')?.trim()
  let sql = 'SELECT * FROM files'
  const where: string[] = []
  const args: unknown[] = []
  if (folder) {
    where.push('folder = ?')
    args.push(folder)
  }
  if (q) {
    where.push('(name LIKE ? OR tags LIKE ?)')
    args.push(`%${q}%`, `%${q}%`)
  }
  if (where.length) sql += ` WHERE ${where.join(' AND ')}`
  sql += ' ORDER BY created_at DESC LIMIT 1000'
  const { results } = await c.env.DB.prepare(sql).bind(...args).all<FileRecord>()
  return c.json(results)
})

app.post('/api/files', async (c) => {
  const form = await c.req.parseBody()
  const file = form.file
  const folder = typeof form.folder === 'string' ? form.folder : ''
  if (!(file instanceof File)) return c.json({ error: 'Choose a file to upload.' }, 400)
  if (!FOLDERS.includes(folder as never)) return c.json({ error: 'Choose a folder.' }, 400)
  if (file.size > MAX_UPLOAD_BYTES) return c.json({ error: 'Files can be up to 50 MB.' }, 400)

  const safeName = file.name.replace(/[^\w.\- ()]+/g, '_').slice(0, 180) || 'file'
  const key = `${folder}/${crypto.randomUUID()}-${safeName}`
  const contentType = file.type || 'application/octet-stream'
  await c.env.FILES.put(key, file.stream(), { httpMetadata: { contentType } })

  const expires = typeof form.expires_on === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(form.expires_on) ? form.expires_on : null
  const tags = typeof form.tags === 'string' ? form.tags.slice(0, 300) : ''
  const row = await c.env.DB.prepare(
    `INSERT INTO files (key, name, folder, size, content_type, tags, expires_on, uploaded_by)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?) RETURNING *`,
  )
    .bind(key, file.name, folder, file.size, contentType, tags, expires, c.get('user'))
    .first<FileRecord>()
  return c.json(row, 201)
})

app.patch('/api/files/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const body = await c.req.json<{ folder?: string; tags?: string; expires_on?: string | null; name?: string }>()
  if (body.folder !== undefined && !FOLDERS.includes(body.folder as never)) return c.json({ error: 'Unknown folder.' }, 400)
  const expires = body.expires_on === undefined ? undefined : body.expires_on && /^\d{4}-\d{2}-\d{2}$/.test(body.expires_on) ? body.expires_on : null
  const row = await c.env.DB.prepare(
    `UPDATE files SET
       folder = COALESCE(?, folder),
       tags = COALESCE(?, tags),
       name = COALESCE(?, name),
       expires_on = CASE WHEN ? THEN ? ELSE expires_on END,
       reminded_at = CASE WHEN ? THEN NULL ELSE reminded_at END
     WHERE id = ? RETURNING *`,
  )
    .bind(
      body.folder ?? null,
      body.tags !== undefined ? body.tags.slice(0, 300) : null,
      body.name ? body.name.slice(0, 200) : null,
      expires !== undefined ? 1 : 0,
      expires ?? null,
      expires !== undefined ? 1 : 0,
      id,
    )
    .first<FileRecord>()
  if (!row) return c.json({ error: 'File not found.' }, 404)
  return c.json(row)
})

app.get('/api/files/:id/download', async (c) => {
  const row = await c.env.DB.prepare('SELECT * FROM files WHERE id = ?').bind(Number(c.req.param('id'))).first<FileRecord>()
  if (!row) return c.json({ error: 'File not found.' }, 404)
  const object = await c.env.FILES.get(row.key)
  if (!object) return c.json({ error: 'File is missing from storage.' }, 404)
  const inline = c.req.query('inline') === '1'
  return new Response(object.body, {
    headers: {
      'Content-Type': row.content_type,
      'Content-Length': String(row.size),
      'Content-Disposition': `${inline ? 'inline' : 'attachment'}; filename*=UTF-8''${encodeURIComponent(row.name)}`,
      'Cache-Control': 'private, no-store',
    },
  })
})

app.delete('/api/files/:id', async (c) => {
  const row = await c.env.DB.prepare('DELETE FROM files WHERE id = ? RETURNING key').bind(Number(c.req.param('id'))).first<{ key: string }>()
  if (!row) return c.json({ error: 'File not found.' }, 404)
  await c.env.FILES.delete(row.key)
  return c.json({ ok: true })
})

// --- Brand text snippets ----------------------------------------------------

app.get('/api/snippets', async (c) => {
  const { results } = await c.env.DB.prepare('SELECT * FROM snippets ORDER BY position, id').all<Snippet>()
  return c.json(results)
})

app.post('/api/snippets', async (c) => {
  const body = await c.req.json<{ title?: string; body?: string }>()
  if (!body.title?.trim() || !body.body?.trim()) return c.json({ error: 'Add a title and the text.' }, 400)
  const row = await c.env.DB.prepare(
    `INSERT INTO snippets (title, body, position) VALUES (?, ?, (SELECT COALESCE(MAX(position), 0) + 1 FROM snippets)) RETURNING *`,
  )
    .bind(body.title.trim().slice(0, 120), body.body.trim().slice(0, 8000))
    .first<Snippet>()
  return c.json(row, 201)
})

app.patch('/api/snippets/:id', async (c) => {
  const body = await c.req.json<{ title?: string; body?: string }>()
  const row = await c.env.DB.prepare(
    `UPDATE snippets SET title = COALESCE(?, title), body = COALESCE(?, body), updated_at = datetime('now') WHERE id = ? RETURNING *`,
  )
    .bind(body.title?.trim().slice(0, 120) || null, body.body?.trim().slice(0, 8000) || null, Number(c.req.param('id')))
    .first<Snippet>()
  if (!row) return c.json({ error: 'Snippet not found.' }, 404)
  return c.json(row)
})

app.delete('/api/snippets/:id', async (c) => {
  await c.env.DB.prepare('DELETE FROM snippets WHERE id = ?').bind(Number(c.req.param('id'))).run()
  return c.json({ ok: true })
})

app.onError((err, c) => {
  if (err instanceof HTTPException) return c.json({ error: err.message }, err.status)
  console.error(err)
  return c.json({ error: 'Something went wrong. Please try again.' }, 500)
})

// ---------------------------------------------------------------------------
// Email and the daily expiry reminder
// ---------------------------------------------------------------------------

async function sendMail(env: Env, subject: string, lines: string[]) {
  const to = 'everythingschoolhealth@gmail.com'
  const encodedSubject = `=?UTF-8?B?${btoa(String.fromCharCode(...new TextEncoder().encode(subject)))}?=`
  const raw = [
    `From: ESH Office <${env.MAIL_FROM}>`,
    `To: ${to}`,
    `Subject: ${encodedSubject}`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: <${crypto.randomUUID()}@everythingschoolhealth.com>`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    '',
    lines.join('\r\n'),
  ].join('\r\n')
  await env.MAILER.send(new EmailMessage(env.MAIL_FROM, to, raw))
}

async function remindExpiringFiles(env: Env) {
  const { results } = await env.DB.prepare(
    `SELECT * FROM files
     WHERE expires_on IS NOT NULL AND reminded_at IS NULL AND date(expires_on) <= date('now', '+30 days')
     ORDER BY expires_on`,
  ).all<FileRecord>()
  if (!results.length) return
  await sendMail(env, `${results.length} document${results.length === 1 ? '' : 's'} expiring soon`, [
    'These documents in ESH Office expire within 30 days:',
    '',
    ...results.map((f) => `- ${f.name} (${f.folder}): expires ${f.expires_on}`),
    '',
    'Upload the renewed versions at https://office.everythingschoolhealth.com',
  ])
  const ids = results.map((f) => f.id)
  await env.DB.prepare(`UPDATE files SET reminded_at = datetime('now') WHERE id IN (${ids.map(() => '?').join(',')})`)
    .bind(...ids)
    .run()
}

export default {
  fetch: app.fetch,
  async scheduled(_event, env, ctx) {
    ctx.waitUntil(remindExpiringFiles(env))
  },
} satisfies ExportedHandler<Env>
