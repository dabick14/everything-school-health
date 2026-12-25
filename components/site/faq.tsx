'use client'

import { useState } from 'react'
import { Plus } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'

export type FaqItem = { q: string; a: string }

export function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className='divide-y divide-line border-y border-line'>
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.q}>
            <h3>
              <button
                type='button'
                id={`faq-q-${i}`}
                aria-expanded={isOpen}
                aria-controls={`faq-a-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className='flex w-full items-center justify-between gap-6 py-6 text-left font-display text-lg tracking-tight md:text-xl'
              >
                {item.q}
                <Plus
                  aria-hidden
                  className={cn(
                    'size-5 shrink-0 text-accent-text transition-transform duration-300',
                    isOpen && 'rotate-45',
                  )}
                />
              </button>
            </h3>
            <div
              id={`faq-a-${i}`}
              role='region'
              aria-labelledby={`faq-q-${i}`}
              className={cn(
                'grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none',
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
              )}
            >
              <div className='overflow-hidden'>
                <p className='max-w-[60ch] pb-6 leading-relaxed text-muted'>{item.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
