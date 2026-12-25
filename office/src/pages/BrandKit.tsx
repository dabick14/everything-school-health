import { useEffect, useState } from 'react'
import { Check, Copy, DownloadSimple, PencilSimple, Plus, Trash } from '@phosphor-icons/react'
import type { FileRecord, Snippet } from '../../shared/types'
import { api, formatSize } from '../api'

const colours = [
  { name: 'ESH Orange', hex: '#F26A0C', use: 'Logo, buttons, highlights' },
  { name: 'Deep Orange', hex: '#B04600', use: 'Orange text on light backgrounds' },
  { name: 'Ink', hex: '#161616', use: 'Text and dark backgrounds' },
  { name: 'Paper', hex: '#F6F6F4', use: 'Page backgrounds' },
  { name: 'Soft Orange', hex: '#FDEBDC', use: 'Tinted panels' },
  { name: 'Stone', hex: '#595955', use: 'Secondary text' },
]

const fonts = [
  { name: 'Bricolage Grotesque', role: 'Headlines', url: 'https://fonts.google.com/specimen/Bricolage+Grotesque', className: 'font-display' },
  { name: 'Geist', role: 'Body text', url: 'https://fonts.google.com/specimen/Geist', className: 'font-sans' },
]

function useCopy() {
  const [copied, setCopied] = useState<string | null>(null)
  return {
    copied,
    copy: async (key: string, text: string) => {
      try {
        await navigator.clipboard.writeText(text)
        setCopied(key)
        setTimeout(() => setCopied((k) => (k === key ? null : k)), 1500)
      } catch {
        setCopied(null)
      }
    },
  }
}

export function BrandKit() {
  const { copied, copy } = useCopy()
  const [brandFiles, setBrandFiles] = useState<FileRecord[] | null>(null)

  useEffect(() => {
    api<FileRecord[]>(`/files?folder=${encodeURIComponent('Brand kit')}`)
      .then(setBrandFiles)
      .catch(() => setBrandFiles([]))
  }, [])

  return (
    <div className='grid gap-14'>
      <div>
        <h1 className='font-display text-4xl tracking-tight'>Brand kit</h1>
        <p className='mt-2 max-w-[60ch] text-muted'>Logos, colours, fonts and approved text for proposals, flyers, social media and printers.</p>
      </div>

      <section aria-labelledby='logo-h'>
        <h2 id='logo-h' className='font-display text-2xl tracking-tight'>Logo files</h2>
        <div className='mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          <div className='flex items-center justify-center rounded-3xl border border-line bg-[#f6f6f4] p-10'>
            <img src='/esh-logo.svg' alt='ESH logo in orange' className='h-16 w-auto' />
          </div>
          <div className='flex items-center justify-center rounded-3xl bg-[#161616] p-10'>
            <img src='/icon.svg' alt='ESH app icon' className='h-20 w-auto' />
          </div>
          <div className='grid content-start gap-2 rounded-3xl border border-line bg-surface p-6'>
            <p className='font-medium'>Files in the Brand kit folder</p>
            {brandFiles === null && <p className='text-sm text-muted'>Loading…</p>}
            {brandFiles?.length === 0 && (
              <p className='text-sm leading-relaxed text-muted'>
                None yet. Upload logo files, letterheads and templates in Documents, folder &quot;Brand kit&quot;, and they appear here.
              </p>
            )}
            {brandFiles?.map((f) => (
              <a key={f.id} href={`/api/files/${f.id}/download`} className='flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm hover:bg-bg'>
                <span className='truncate'>{f.name}</span>
                <span className='flex shrink-0 items-center gap-2 text-muted'>
                  {formatSize(f.size)}
                  <DownloadSimple className='size-4' aria-hidden />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby='colour-h'>
        <h2 id='colour-h' className='font-display text-2xl tracking-tight'>Colours</h2>
        <ul className='mt-5 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6'>
          {colours.map((c) => (
            <li key={c.hex}>
              <button type='button' onClick={() => copy(c.hex, c.hex)} className='group w-full text-left'>
                <span className='block aspect-[4/3] rounded-2xl border border-line' style={{ background: c.hex }} />
                <span className='mt-3 block font-medium'>{c.name}</span>
                <span className='flex items-center gap-1.5 font-mono text-sm text-muted'>
                  {c.hex}
                  {copied === c.hex ? <Check className='size-3.5 text-accent-text' aria-label='Copied' /> : <Copy className='size-3.5 opacity-0 group-hover:opacity-100' aria-hidden />}
                </span>
                <span className='block text-xs text-muted'>{c.use}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby='font-h'>
        <h2 id='font-h' className='font-display text-2xl tracking-tight'>Fonts</h2>
        <div className='mt-5 grid gap-4 md:grid-cols-2'>
          {fonts.map((f) => (
            <a key={f.name} href={f.url} target='_blank' rel='noopener noreferrer' className='rounded-3xl border border-line bg-surface p-6 transition-colors hover:border-muted'>
              <p className='text-sm text-muted'>{f.role}</p>
              <p className={`mt-2 text-4xl tracking-tight ${f.className}`}>{f.name}</p>
              <p className={`mt-3 text-muted ${f.className}`}>A healthy learner is a better learner.</p>
              <p className='mt-4 text-sm font-medium text-accent-text'>Free on Google Fonts</p>
            </a>
          ))}
        </div>
      </section>

      <Snippets copied={copied} copy={copy} />
    </div>
  )
}

function Snippets({ copied, copy }: { copied: string | null; copy: (key: string, text: string) => void }) {
  const [items, setItems] = useState<Snippet[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [editing, setEditing] = useState<number | 'new' | null>(null)

  useEffect(() => {
    api<Snippet[]>('/snippets')
      .then(setItems)
      .catch((e: Error) => setError(e.message))
  }, [])

  async function save(id: number | 'new', title: string, body: string) {
    try {
      if (id === 'new') {
        const row = await api<Snippet>('/snippets', { method: 'POST', body: JSON.stringify({ title, body }) })
        setItems((l) => [...(l ?? []), row])
      } else {
        const row = await api<Snippet>(`/snippets/${id}`, { method: 'PATCH', body: JSON.stringify({ title, body }) })
        setItems((l) => l?.map((s) => (s.id === id ? row : s)) ?? null)
      }
      setEditing(null)
      setError(null)
    } catch (e) {
      setError((e as Error).message)
    }
  }

  async function remove(id: number) {
    await api(`/snippets/${id}`, { method: 'DELETE' })
    setItems((l) => l?.filter((s) => s.id !== id) ?? null)
  }

  return (
    <section aria-labelledby='text-h'>
      <div className='flex items-end justify-between gap-4'>
        <div>
          <h2 id='text-h' className='font-display text-2xl tracking-tight'>Ready-to-use text</h2>
          <p className='mt-1 text-muted'>Click Copy and paste into proposals, emails and social posts.</p>
        </div>
        <button type='button' onClick={() => setEditing('new')} className='inline-flex h-10 items-center gap-2 rounded-full border border-line px-4 text-sm font-medium hover:border-ink'>
          <Plus className='size-4' aria-hidden />
          Add text
        </button>
      </div>
      {error && <p className='mt-4 text-sm text-red-700 dark:text-red-400'>{error}</p>}
      <div className='mt-5 grid gap-4 md:grid-cols-2'>
        {editing === 'new' && <SnippetEditor onSave={(t, b) => save('new', t, b)} onCancel={() => setEditing(null)} />}
        {items?.map((s) =>
          editing === s.id ? (
            <SnippetEditor key={s.id} initial={s} onSave={(t, b) => save(s.id, t, b)} onCancel={() => setEditing(null)} />
          ) : (
            <article key={s.id} className='flex flex-col rounded-3xl border border-line bg-surface p-6'>
              <div className='flex items-start justify-between gap-3'>
                <h3 className='font-medium'>{s.title}</h3>
                <div className='flex shrink-0 gap-1'>
                  <button type='button' onClick={() => setEditing(s.id)} className='inline-flex size-8 items-center justify-center rounded-full text-muted hover:bg-bg hover:text-ink' aria-label={`Edit ${s.title}`}>
                    <PencilSimple className='size-4' />
                  </button>
                  <button type='button' onClick={() => remove(s.id)} className='inline-flex size-8 items-center justify-center rounded-full text-muted hover:bg-bg hover:text-red-700' aria-label={`Delete ${s.title}`}>
                    <Trash className='size-4' />
                  </button>
                </div>
              </div>
              <p className='mt-3 flex-1 whitespace-pre-wrap text-[15px] leading-relaxed text-muted'>{s.body}</p>
              <button type='button' onClick={() => copy(`s-${s.id}`, s.body)} className='mt-5 inline-flex h-9 w-fit items-center gap-2 rounded-full bg-accent-soft px-4 text-sm font-medium text-accent-text'>
                {copied === `s-${s.id}` ? <Check className='size-4' aria-hidden /> : <Copy className='size-4' aria-hidden />}
                {copied === `s-${s.id}` ? 'Copied' : 'Copy'}
              </button>
            </article>
          ),
        )}
      </div>
    </section>
  )
}

function SnippetEditor({ initial, onSave, onCancel }: { initial?: Snippet; onSave: (title: string, body: string) => void; onCancel: () => void }) {
  const [title, setTitle] = useState(initial?.title ?? '')
  const [body, setBody] = useState(initial?.body ?? '')
  const id = initial?.id ?? 'new'
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        onSave(title, body)
      }}
      className='grid gap-3 rounded-3xl border border-accent bg-surface p-6'
    >
      <label htmlFor={`st-${id}`} className='text-sm font-medium'>
        Title
      </label>
      <input id={`st-${id}`} value={title} onChange={(e) => setTitle(e.target.value)} className='h-10 rounded-xl border border-line bg-bg px-3' />
      <label htmlFor={`sb-${id}`} className='text-sm font-medium'>
        Text
      </label>
      <textarea id={`sb-${id}`} rows={6} value={body} onChange={(e) => setBody(e.target.value)} className='rounded-xl border border-line bg-bg px-3 py-2 leading-relaxed' />
      <div className='flex gap-2'>
        <button type='submit' className='h-10 rounded-full bg-ink px-5 text-sm font-medium text-bg'>
          Save
        </button>
        <button type='button' onClick={onCancel} className='h-10 rounded-full px-4 text-sm text-muted hover:text-ink'>
          Cancel
        </button>
      </div>
    </form>
  )
}
