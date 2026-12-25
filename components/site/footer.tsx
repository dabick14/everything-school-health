import Link from 'next/link'
import Image from 'next/image'
import { navLinks, site, whatsappLink } from '@/lib/site'

export function Footer() {
  return (
    <footer className='border-t border-line'>
      <div className='mx-auto grid max-w-7xl gap-12 px-4 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:px-8'>
        <div>
          <Image src='/esh-logo.svg' alt='Everything School Health' width={812} height={510} className='h-9 w-auto' />
          <p className='mt-5 font-display text-lg tracking-tight'>A healthy learner is a better learner.</p>
          <p className='mt-2 max-w-[36ch] leading-relaxed text-muted'>
            School health consultancy, training and staffing for basic and secondary schools in Ghana, since 2014.
          </p>
        </div>
        <nav aria-label='Footer' className='grid content-start gap-3 text-sm'>
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className='w-fit text-muted transition-colors hover:text-ink'>
              {l.label}
            </Link>
          ))}
          <Link href='/#contact' className='w-fit text-muted transition-colors hover:text-ink'>
            Contact
          </Link>
        </nav>
        <address className='grid content-start gap-3 text-sm not-italic'>
          <a href={whatsappLink()} target='_blank' rel='noopener noreferrer' className='w-fit text-muted transition-colors hover:text-ink'>
            WhatsApp {site.phoneDisplay}
          </a>
          <a href={site.phoneHref} className='w-fit text-muted transition-colors hover:text-ink'>
            Call {site.phoneDisplay}
          </a>
          <a href={`mailto:${site.email}`} className='w-fit text-muted transition-colors hover:text-ink'>
            {site.email}
          </a>
        </address>
      </div>
      <div className='mx-auto max-w-7xl border-t border-line px-4 py-6 text-sm text-muted md:px-8'>
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  )
}
