import { useEffect, useMemo, useState } from 'react'
import { EnvelopeSimpleOpen, WhatsappLogo } from '@phosphor-icons/react'
import { ENQUIRY_STATUSES, type Enquiry, type EnquiryStatus } from '../../shared/types'
import { api, formatDate } from '../api'

const statusStyle: Record<EnquiryStatus, string> = {
  new: 'bg-accent text-on-accent',
  replied: 'bg-accent-soft text-accent-text',
  booked: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
  closed: 'bg-line text-muted',
}

const statusLabel: Record<EnquiryStatus, string> = { new: 'New', replied: 'Replied', booked: 'Booked', closed: 'Closed' }

function whatsappFor(contact: string | null) {
  const digits = contact?.replace(/[^\d]/g, '') ?? ''
  if (digits.length < 9 || /@/.test(contact ?? '')) return null
  const intl = digits.startsWith('0') ? `233${digits.slice(1)}` : digits
  return `https://wa.me/${intl}`
}

export function Enquiries() {
  const [items, setItems] = useState<Enquiry[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [filter, setFilter] = useState<EnquiryStatus | 'all'>('all')
  const [selectedId, setSelectedId] = useState<number | null>(() => {
    const m = window.location.hash.match(/^#enquiry-(\d+)/)
    return m ? Number(m[1]) : null
  })

  useEffect(() => {
    api<Enquiry[]>('/enquiries')
      .then((rows) => {
        setItems(rows)
        setSelectedId((id) => id ?? rows[0]?.id ?? null)
      })
      .catch((e: Error) => setError(e.message))
  }, [])

  const visible = useMemo(() => (items ?? []).filter((e) => filter === 'all' || e.status === filter), [items, filter])
  const selected = items?.find((e) => e.id === selectedId) ?? null
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: items?.length ?? 0 }
    for (const e of items ?? []) c[e.status] = (c[e.status] ?? 0) + 1
    return c
  }, [items])

  async function update(id: number, patch: Partial<Pick<Enquiry, 'status' | 'notes'>>) {
    const row = await api<Enquiry>(`/enquiries/${id}`, { method: 'PATCH', body: JSON.stringify(patch) })
    setItems((list) => list?.map((e) => (e.id === id ? row : e)) ?? null)
  }

  return (
    <div>
      <div className='flex flex-wrap items-end justify-between gap-4'>
        <div>
          <h1 className='font-display text-4xl tracking-tight'>Enquiries</h1>
          <p className='mt-2 text-muted'>Every message sent through the website form, newest first.</p>
        </div>
        <div className='flex flex-wrap gap-2' role='group' aria-label='Filter by status'>
          {(['all', ...ENQUIRY_STATUSES] as const).map((s) => (
            <button
              key={s}
              type='button'
              onClick={() => setFilter(s)}
              aria-pressed={filter === s}
              className={`h-9 rounded-full border px-4 text-sm font-medium transition-colors ${
                filter === s ? 'border-ink bg-ink text-bg' : 'border-line text-muted hover:text-ink'
              }`}
            >
              {s === 'all' ? 'All' : statusLabel[s]} <span className='tabular-nums opacity-70'>{counts[s] ?? 0}</span>
            </button>
          ))}
        </div>
      </div>

      {error && <p className='mt-8 rounded-2xl border border-red-300 bg-red-50 p-4 text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-300'>{error}</p>}

      {!items && !error && (
        <div className='mt-8 grid gap-3' aria-busy='true'>
          {[0, 1, 2].map((i) => (
            <div key={i} className='h-24 animate-pulse rounded-2xl bg-surface' />
          ))}
        </div>
      )}

      {items && items.length === 0 && (
        <div className='mt-10 rounded-3xl border border-dashed border-line p-12 text-center'>
          <EnvelopeSimpleOpen className='mx-auto size-10 text-accent-text' aria-hidden />
          <h2 className='mt-4 font-display text-2xl tracking-tight'>No enquiries yet</h2>
          <p className='mx-auto mt-2 max-w-[46ch] text-muted'>
            When a school fills in the form on everythingschoolhealth.com, it appears here and is emailed to the ESH inbox.
          </p>
        </div>
      )}

      {items && items.length > 0 && (
        <div className='mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]'>
          <ul className='grid content-start gap-3'>
            {visible.map((e) => (
              <li key={e.id}>
                <button
                  type='button'
                  onClick={() => {
                    setSelectedId(e.id)
                    history.replaceState(null, '', `#enquiry-${e.id}`)
                  }}
                  className={`w-full rounded-2xl border p-5 text-left transition-colors ${
                    selectedId === e.id ? 'border-ink bg-surface' : 'border-line bg-surface hover:border-muted'
                  }`}
                >
                  <div className='flex items-start justify-between gap-3'>
                    <div className='min-w-0'>
                      <p className='truncate font-medium'>{e.school}</p>
                      <p className='truncate text-sm text-muted'>
                        {e.name}
                        {e.role ? `, ${e.role}` : ''}
                      </p>
                    </div>
                    <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyle[e.status]}`}>{statusLabel[e.status]}</span>
                  </div>
                  <p className='mt-3 line-clamp-2 text-sm leading-relaxed text-muted'>{e.message}</p>
                  <p className='mt-3 text-xs text-muted'>{formatDate(e.created_at)}</p>
                </button>
              </li>
            ))}
            {visible.length === 0 && <li className='rounded-2xl border border-dashed border-line p-6 text-center text-sm text-muted'>Nothing with this status.</li>}
          </ul>

          {selected && <EnquiryDetail key={selected.id} enquiry={selected} onUpdate={(patch) => update(selected.id, patch)} />}
        </div>
      )}
    </div>
  )
}

function EnquiryDetail({ enquiry, onUpdate }: { enquiry: Enquiry; onUpdate: (patch: Partial<Pick<Enquiry, 'status' | 'notes'>>) => Promise<void> }) {
  const [notes, setNotes] = useState(enquiry.notes)
  const [saving, setSaving] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')
  const wa = whatsappFor(enquiry.contact)

  async function save(patch: Partial<Pick<Enquiry, 'status' | 'notes'>>) {
    setSaving('saving')
    try {
      await onUpdate(patch)
      setSaving('saved')
    } catch {
      setSaving('error')
    }
  }

  return (
    <article className='self-start rounded-3xl border border-line bg-surface p-6 md:p-8 lg:sticky lg:top-24'>
      <p className='text-sm text-muted'>{formatDate(enquiry.created_at)}</p>
      <h2 className='mt-2 font-display text-3xl tracking-tight'>{enquiry.school}</h2>
      <p className='mt-1 text-muted'>
        {enquiry.name}
        {enquiry.role ? `, ${enquiry.role}` : ''}
      </p>

      <p className='mt-6 whitespace-pre-wrap leading-relaxed'>{enquiry.message}</p>

      <dl className='mt-6 grid gap-1 border-t border-line pt-5 text-sm'>
        <dt className='text-muted'>Contact</dt>
        <dd className='font-medium'>{enquiry.contact || 'Not given. They were sent to WhatsApp, so check the ESH WhatsApp for their message.'}</dd>
      </dl>
      {wa && (
        <a href={wa} target='_blank' rel='noopener noreferrer' className='mt-4 inline-flex h-10 items-center gap-2 rounded-full bg-accent px-4 text-sm font-medium text-on-accent'>
          <WhatsappLogo weight='fill' className='size-4' aria-hidden />
          Reply on WhatsApp
        </a>
      )}

      <fieldset className='mt-8'>
        <legend className='text-sm font-medium'>Status</legend>
        <div className='mt-3 flex flex-wrap gap-2'>
          {ENQUIRY_STATUSES.map((s) => (
            <button
              key={s}
              type='button'
              onClick={() => save({ status: s })}
              aria-pressed={enquiry.status === s}
              className={`h-9 rounded-full border px-4 text-sm font-medium transition-colors ${
                enquiry.status === s ? 'border-transparent ' + statusStyle[s] : 'border-line text-muted hover:text-ink'
              }`}
            >
              {statusLabel[s]}
            </button>
          ))}
        </div>
      </fieldset>

      <div className='mt-6 grid gap-2'>
        <label htmlFor='notes' className='text-sm font-medium'>
          Notes
        </label>
        <textarea
          id='notes'
          rows={4}
          value={notes}
          onChange={(e) => {
            setNotes(e.target.value)
            setSaving('idle')
          }}
          onBlur={() => notes !== enquiry.notes && save({ notes })}
          placeholder='e.g. Called the head on Monday, sending a proposal for 20 staff.'
          className='w-full resize-y rounded-xl border border-line bg-bg px-4 py-3 text-[15px] focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30'
        />
        <p className='h-5 text-sm text-muted' aria-live='polite'>
          {saving === 'saving' && 'Saving…'}
          {saving === 'saved' && 'Saved'}
          {saving === 'error' && <span className='text-red-700 dark:text-red-400'>Could not save. Check your connection and try again.</span>}
        </p>
      </div>
    </article>
  )
}
