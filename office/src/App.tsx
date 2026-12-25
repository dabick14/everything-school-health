import { useEffect, useState } from 'react'
import { EnvelopeSimple, Folders, Palette } from '@phosphor-icons/react'
import { api } from './api'
import { Enquiries } from './pages/Enquiries'
import { Documents } from './pages/Documents'
import { BrandKit } from './pages/BrandKit'

const tabs = [
  { id: 'enquiries', label: 'Enquiries', icon: EnvelopeSimple },
  { id: 'documents', label: 'Documents', icon: Folders },
  { id: 'brand', label: 'Brand kit', icon: Palette },
] as const
type TabId = (typeof tabs)[number]['id']

function tabFromHash(): TabId {
  const h = window.location.hash.replace('#', '')
  if (h.startsWith('enquiry-')) return 'enquiries'
  return (tabs.find((t) => t.id === h)?.id ?? 'enquiries') as TabId
}

export function App() {
  const [tab, setTab] = useState<TabId>(tabFromHash)
  const [email, setEmail] = useState<string | null>(null)
  const [authError, setAuthError] = useState<string | null>(null)

  useEffect(() => {
    const onHash = () => setTab(tabFromHash())
    window.addEventListener('hashchange', onHash)
    api<{ email: string }>('/me')
      .then((me) => setEmail(me.email))
      .catch((err: Error) => setAuthError(err.message))
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  if (authError) {
    return (
      <main className='mx-auto grid min-h-dvh max-w-md place-content-center px-4 text-center'>
        <img src='/esh-logo.svg' alt='ESH' className='mx-auto h-10 w-auto' />
        <h1 className='mt-8 font-display text-3xl tracking-tight'>You can&apos;t open ESH Office yet</h1>
        <p className='mt-3 leading-relaxed text-muted'>{authError}</p>
        <p className='mt-2 text-sm text-muted'>Ask David to add your email address to the approved list.</p>
      </main>
    )
  }

  return (
    <div className='min-h-dvh'>
      <header className='sticky top-0 z-20 border-b border-line bg-bg/85 backdrop-blur-xl'>
        <div className='mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:px-8'>
          <div className='flex items-center gap-3'>
            <img src='/esh-logo.svg' alt='' className='h-6 w-auto' />
            <span className='font-display text-[15px] font-semibold tracking-tight'>Office</span>
          </div>
          <nav aria-label='Sections' className='flex gap-1 rounded-full border border-line bg-surface p-1'>
            {tabs.map(({ id, label, icon: Icon }) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={tab === id ? 'page' : undefined}
                className={`inline-flex h-9 items-center gap-2 rounded-full px-3 text-sm font-medium transition-colors sm:px-4 ${
                  tab === id ? 'bg-ink text-bg' : 'text-muted hover:text-ink'
                }`}
              >
                <Icon className='size-4' aria-hidden />
                <span className='hidden sm:inline'>{label}</span>
              </a>
            ))}
          </nav>
          <span className='hidden max-w-[220px] truncate text-sm text-muted md:block'>{email ?? ''}</span>
        </div>
      </header>
      <main className='mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-10'>
        {tab === 'enquiries' && <Enquiries />}
        {tab === 'documents' && <Documents />}
        {tab === 'brand' && <BrandKit />}
      </main>
    </div>
  )
}
