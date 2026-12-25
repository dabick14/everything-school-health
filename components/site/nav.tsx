'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { List, X, WhatsappLogo } from '@phosphor-icons/react'
import { navLinks, whatsappLink } from '@/lib/site'

export function Nav() {
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()

  return (
    <header className='sticky top-0 z-40 border-b border-line/70 bg-bg/80 backdrop-blur-xl'>
      <div className='mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-[72px] md:px-8'>
        <Link href='/' aria-label='Everything School Health home' className='flex items-center gap-3'>
          <Image src='/esh-logo.svg' alt='' width={812} height={510} priority className='h-7 w-auto' />
          <span className='hidden font-display text-[15px] font-semibold tracking-tight sm:inline'>
            Everything School Health
          </span>
        </Link>

        <nav aria-label='Main' className='hidden items-center gap-8 lg:flex'>
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className='text-sm text-muted transition-colors hover:text-ink'
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className='flex items-center gap-2'>
          <a
            href={whatsappLink()}
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full bg-accent px-4 text-sm font-medium text-on-accent transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98]'
          >
            <WhatsappLogo weight='fill' className='size-[18px]' aria-hidden />
            Message us
          </a>
          <button
            type='button'
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls='mobile-menu'
            aria-label={open ? 'Close menu' : 'Open menu'}
            className='inline-flex size-10 items-center justify-center rounded-full border border-line text-ink lg:hidden'
          >
            {open ? <X className='size-5' /> : <List className='size-5' />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id='mobile-menu'
            aria-label='Mobile'
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className='border-t border-line bg-bg px-4 pb-6 pt-2 lg:hidden'
          >
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className='block border-b border-line py-4 font-display text-xl tracking-tight'
              >
                {l.label}
              </Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
