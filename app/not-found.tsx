import Link from 'next/link'
import { ArrowLeft } from '@phosphor-icons/react/dist/ssr'
import { Nav } from '@/components/site/nav'
import { Footer } from '@/components/site/footer'
import { MessageButton } from '@/components/site/message-button'

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className='px-4 py-24 md:px-8 md:py-36'>
        <div className='mx-auto max-w-3xl'>
          <p className='font-display text-lg text-accent-text'>Page not found</p>
          <h1 className='mt-4 font-display text-5xl font-semibold leading-[1] tracking-[-0.03em] md:text-6xl'>
            This page doesn&apos;t exist, but we can still help.
          </h1>
          <p className='mt-6 max-w-[48ch] text-lg leading-relaxed text-muted'>
            The link may be old or mistyped. Head back to the homepage, or message us and tell us what you were looking for.
          </p>
          <div className='mt-10 flex flex-wrap items-center gap-3'>
            <MessageButton size='lg' />
            <Link
              href='/'
              className='inline-flex h-14 items-center gap-2 rounded-full border border-line px-7 font-medium transition-colors hover:border-ink'
            >
              <ArrowLeft className='size-4' aria-hidden />
              Back to homepage
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
