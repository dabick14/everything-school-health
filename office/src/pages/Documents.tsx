import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { DownloadSimple, Eye, FileText, MagnifyingGlass, Trash, UploadSimple } from '@phosphor-icons/react'
import { FOLDERS, type FileRecord, type Folder } from '../../shared/types'
import { api, formatDate, formatSize } from '../api'

function expiryState(expires: string | null) {
  if (!expires) return null
  const days = Math.ceil((new Date(`${expires}T00:00:00`).getTime() - Date.now()) / 86_400_000)
  if (days < 0) return { label: `Expired ${expires}`, tone: 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300' }
  if (days <= 30) return { label: `Expires in ${days} day${days === 1 ? '' : 's'}`, tone: 'bg-accent-soft text-accent-text' }
  return { label: `Expires ${expires}`, tone: 'bg-line text-muted' }
}

export function Documents() {
  const [files, setFiles] = useState<FileRecord[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [folder, setFolder] = useState<Folder | 'All'>('All')
  const [query, setQuery] = useState('')

  const load = useCallback(() => {
    api<FileRecord[]>('/files')
      .then(setFiles)
      .catch((e: Error) => setError(e.message))
  }, [])
  useEffect(load, [load])

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: files?.length ?? 0 }
    for (const f of files ?? []) c[f.folder] = (c[f.folder] ?? 0) + 1
    return c
  }, [files])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (files ?? []).filter(
      (f) => (folder === 'All' || f.folder === folder) && (!q || f.name.toLowerCase().includes(q) || f.tags.toLowerCase().includes(q)),
    )
  }, [files, folder, query])

  return (
    <div>
      <h1 className='font-display text-4xl tracking-tight'>Documents</h1>
      <p className='mt-2 text-muted'>Certificates, registration papers, proposals and everything else, in one place.</p>

      <div className='mt-8 grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)]'>
        <nav aria-label='Folders' className='flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible'>
          {(['All', ...FOLDERS] as const).map((f) => (
            <button
              key={f}
              type='button'
              onClick={() => setFolder(f)}
              aria-current={folder === f ? 'true' : undefined}
              className={`flex shrink-0 items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-left text-sm transition-colors ${
                folder === f ? 'bg-ink font-medium text-bg' : 'text-muted hover:bg-surface hover:text-ink'
              }`}
            >
              {f === 'All' ? 'All documents' : f}
              <span className='tabular-nums opacity-70'>{counts[f] ?? 0}</span>
            </button>
          ))}
        </nav>

        <div className='min-w-0'>
          <Uploader defaultFolder={folder === 'All' ? 'Other' : folder} onUploaded={(row) => setFiles((list) => [row, ...(list ?? [])])} />

          <div className='relative mt-6'>
            <MagnifyingGlass className='pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted' aria-hidden />
            <label htmlFor='doc-search' className='sr-only'>
              Search documents
            </label>
            <input
              id='doc-search'
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder='Search by name or tag'
              className='h-11 w-full rounded-xl border border-line bg-surface pl-11 pr-4 text-[15px] focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30'
            />
          </div>

          {error && <p className='mt-6 rounded-2xl border border-red-300 bg-red-50 p-4 text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-300'>{error}</p>}

          {!files && !error && (
            <div className='mt-6 grid gap-2' aria-busy='true'>
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className='h-16 animate-pulse rounded-xl bg-surface' />
              ))}
            </div>
          )}

          {files && visible.length === 0 && (
            <div className='mt-6 rounded-3xl border border-dashed border-line p-10 text-center'>
              <FileText className='mx-auto size-9 text-accent-text' aria-hidden />
              <p className='mt-3 font-medium'>{query ? 'No documents match that search.' : 'This folder is empty.'}</p>
              <p className='mt-1 text-sm text-muted'>Drop files into the box above to add them.</p>
            </div>
          )}

          {files && visible.length > 0 && (
            <ul className='mt-6 divide-y divide-line rounded-2xl border border-line bg-surface'>
              {visible.map((f) => (
                <FileRow
                  key={f.id}
                  file={f}
                  onChange={(row) => setFiles((list) => list?.map((x) => (x.id === row.id ? row : x)) ?? null)}
                  onDelete={() => setFiles((list) => list?.filter((x) => x.id !== f.id) ?? null)}
                />
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}

function Uploader({ defaultFolder, onUploaded }: { defaultFolder: Folder; onUploaded: (row: FileRecord) => void }) {
  const [folder, setFolder] = useState<Folder>(defaultFolder)
  const [expires, setExpires] = useState('')
  const [dragging, setDragging] = useState(false)
  const [status, setStatus] = useState<{ kind: 'idle' | 'busy' | 'done' | 'error'; text?: string }>({ kind: 'idle' })
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => setFolder(defaultFolder), [defaultFolder])

  async function upload(list: FileList | null) {
    if (!list?.length) return
    const files = Array.from(list)
    let done = 0
    setStatus({ kind: 'busy', text: `Uploading ${files.length} file${files.length === 1 ? '' : 's'}…` })
    try {
      for (const file of files) {
        const form = new FormData()
        form.append('file', file)
        form.append('folder', folder)
        if (expires) form.append('expires_on', expires)
        onUploaded(await api<FileRecord>('/files', { method: 'POST', body: form }))
        done++
      }
      setStatus({ kind: 'done', text: `Uploaded ${done} file${done === 1 ? '' : 's'} to ${folder}.` })
      setExpires('')
    } catch (e) {
      setStatus({ kind: 'error', text: `${(e as Error).message}${done ? ` (${done} uploaded before the error)` : ''}` })
    }
    if (input.current) input.current.value = ''
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault()
        setDragging(true)
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDragging(false)
        upload(e.dataTransfer.files)
      }}
      className={`rounded-3xl border-2 border-dashed p-6 transition-colors ${dragging ? 'border-accent bg-accent-soft' : 'border-line bg-surface'}`}
    >
      <div className='flex flex-wrap items-end gap-4'>
        <div className='grid gap-2'>
          <label htmlFor='up-folder' className='text-sm font-medium'>
            Folder
          </label>
          <select
            id='up-folder'
            value={folder}
            onChange={(e) => setFolder(e.target.value as Folder)}
            className='h-11 rounded-xl border border-line bg-bg px-3 text-[15px] focus:border-accent focus:outline-none'
          >
            {FOLDERS.map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
        </div>
        <div className='grid gap-2'>
          <label htmlFor='up-expires' className='text-sm font-medium'>
            Expiry date <span className='font-normal text-muted'>(optional)</span>
          </label>
          <input
            id='up-expires'
            type='date'
            value={expires}
            onChange={(e) => setExpires(e.target.value)}
            className='h-11 rounded-xl border border-line bg-bg px-3 text-[15px] focus:border-accent focus:outline-none'
          />
        </div>
        <button
          type='button'
          onClick={() => input.current?.click()}
          disabled={status.kind === 'busy'}
          className='inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-bg transition-transform active:scale-[0.98] disabled:opacity-60'
        >
          <UploadSimple className='size-4' aria-hidden />
          Choose files
        </button>
        <input ref={input} type='file' multiple className='hidden' onChange={(e) => upload(e.target.files)} />
      </div>
      <p className='mt-4 text-sm text-muted' aria-live='polite'>
        {status.kind === 'idle' && 'Or drag files here. Up to 50 MB each. Add an expiry date for certificates and we email a reminder 30 days before.'}
        {status.kind !== 'idle' && <span className={status.kind === 'error' ? 'text-red-700 dark:text-red-400' : ''}>{status.text}</span>}
      </p>
    </div>
  )
}

function FileRow({ file, onChange, onDelete }: { file: FileRecord; onChange: (row: FileRecord) => void; onDelete: () => void }) {
  const [confirming, setConfirming] = useState(false)
  const [editingExpiry, setEditingExpiry] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const expiry = expiryState(file.expires_on)
  const canPreview = /^(image\/|application\/pdf|text\/)/.test(file.content_type)

  async function saveExpiry(value: string) {
    try {
      onChange(await api<FileRecord>(`/files/${file.id}`, { method: 'PATCH', body: JSON.stringify({ expires_on: value || null }) }))
      setEditingExpiry(false)
    } catch (e) {
      setError((e as Error).message)
    }
  }

  async function remove() {
    try {
      await api(`/files/${file.id}`, { method: 'DELETE' })
      onDelete()
    } catch (e) {
      setError((e as Error).message)
      setConfirming(false)
    }
  }

  return (
    <li className='flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-4'>
      <FileText className='size-6 shrink-0 text-accent-text' aria-hidden />
      <div className='min-w-0 flex-1'>
        <p className='truncate font-medium'>{file.name}</p>
        <p className='text-sm text-muted'>
          {file.folder} · {formatSize(file.size)} · added {formatDate(file.created_at)}
        </p>
        {error && <p className='text-sm text-red-700 dark:text-red-400'>{error}</p>}
      </div>

      {editingExpiry ? (
        <span className='flex items-center gap-2'>
          <label htmlFor={`exp-${file.id}`} className='sr-only'>
            Expiry date for {file.name}
          </label>
          <input
            id={`exp-${file.id}`}
            type='date'
            defaultValue={file.expires_on ?? ''}
            onBlur={(e) => saveExpiry(e.target.value)}
            autoFocus
            className='h-9 rounded-lg border border-line bg-bg px-2 text-sm'
          />
        </span>
      ) : (
        <button
          type='button'
          onClick={() => setEditingExpiry(true)}
          className={`rounded-full px-2.5 py-1 text-xs font-medium ${expiry ? expiry.tone : 'text-muted hover:text-ink'}`}
        >
          {expiry ? expiry.label : 'Add expiry'}
        </button>
      )}

      <div className='flex items-center gap-1'>
        {canPreview && (
          <a href={`/api/files/${file.id}/download?inline=1`} target='_blank' rel='noopener noreferrer' className='inline-flex size-9 items-center justify-center rounded-full text-muted hover:bg-bg hover:text-ink' aria-label={`Open ${file.name}`}>
            <Eye className='size-4' />
          </a>
        )}
        <a href={`/api/files/${file.id}/download`} className='inline-flex size-9 items-center justify-center rounded-full text-muted hover:bg-bg hover:text-ink' aria-label={`Download ${file.name}`}>
          <DownloadSimple className='size-4' />
        </a>
        {confirming ? (
          <span className='flex items-center gap-1 text-sm'>
            <button type='button' onClick={remove} className='h-9 rounded-full bg-red-700 px-3 font-medium text-white'>
              Delete forever
            </button>
            <button type='button' onClick={() => setConfirming(false)} className='h-9 rounded-full px-3 text-muted hover:text-ink'>
              Keep
            </button>
          </span>
        ) : (
          <button type='button' onClick={() => setConfirming(true)} className='inline-flex size-9 items-center justify-center rounded-full text-muted hover:bg-bg hover:text-red-700' aria-label={`Delete ${file.name}`}>
            <Trash className='size-4' />
          </button>
        )}
      </div>
    </li>
  )
}
