'use client'

import { useState } from 'react'
import { WhatsappLogo } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'
import { site, whatsappLink } from '@/lib/site'

type Fields = { name: string; school: string; role: string; contact: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>

const empty: Fields = { name: '', school: '', role: '', contact: '', message: '' }

const inputClass =
  'h-12 w-full rounded-xl border border-line bg-bg px-4 text-[15px] text-ink placeholder:text-muted/80 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 aria-[invalid=true]:border-red-600'

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (!f.name.trim()) e.name = 'Please tell us your name.'
  if (!f.school.trim()) e.school = 'Please tell us which school you are with.'
  if (!f.message.trim()) e.message = 'Please tell us a little about what you need.'
  return e
}

// No backend: the form turns the details into a pre-written WhatsApp message.
export function ContactForm() {
  const [fields, setFields] = useState<Fields>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((f) => ({ ...f, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const found = validate(fields)
    setErrors(found)
    if (Object.keys(found).length) return

    const lines = [
      `Hello ESH, my name is ${fields.name.trim()}${fields.role.trim() ? `, ${fields.role.trim()}` : ''} at ${fields.school.trim()}.`,
      '',
      fields.message.trim(),
    ]
    // Open WhatsApp first, inside the click, so pop-up blockers allow it.
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener,noreferrer')
    const website = (e.currentTarget as HTMLFormElement).elements.namedItem('website') as HTMLInputElement | null
    fetch(site.enquiryEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...fields, website: website?.value ?? '' }),
      keepalive: true,
    }).catch(() => {
      // WhatsApp already has the message; a failed save shouldn't block the visitor.
    })
    setSent(true)
  }

  if (sent) {
    return (
      <div className='flex min-h-[420px] flex-col items-start justify-center rounded-3xl border border-line bg-surface p-8 md:p-10'>
        <span className='inline-flex size-12 items-center justify-center rounded-full bg-accent-soft text-accent-text'>
          <WhatsappLogo weight='fill' className='size-6' aria-hidden />
        </span>
        <h3 className='mt-6 font-display text-2xl tracking-tight'>WhatsApp should now be open.</h3>
        <p className='mt-3 max-w-[42ch] leading-relaxed text-muted'>
          Your message is written and ready. Press send in WhatsApp and our team will reply there.
        </p>
        <button
          type='button'
          onClick={() => {
            setFields(empty)
            setSent(false)
          }}
          className='mt-8 text-sm font-medium text-accent-text underline underline-offset-4'
        >
          Write another message
        </button>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={onSubmit} className='relative grid gap-5 rounded-3xl border border-line bg-surface p-6 md:p-10'>
      <div className='grid gap-5 sm:grid-cols-2'>
        <Field id='name' label='Your name' error={errors.name}>
          <input id='name' autoComplete='name' value={fields.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} className={inputClass} />
        </Field>
        <Field id='role' label='Your role' hint='Optional'>
          <input id='role' placeholder='e.g. Head teacher' value={fields.role} onChange={set('role')} className={inputClass} />
        </Field>
      </div>
      <Field id='school' label='School name' error={errors.school}>
        <input id='school' autoComplete='organization' value={fields.school} onChange={set('school')} aria-invalid={!!errors.school} aria-describedby={errors.school ? 'school-error' : undefined} className={inputClass} />
      </Field>
      <Field id='contact' label='Phone or email' hint='Optional, so we can reply if WhatsApp fails'>
        <input id='contact' autoComplete='tel' value={fields.contact} onChange={set('contact')} className={inputClass} />
      </Field>
      <Field id='message' label='What do you need help with?' error={errors.message}>
        <textarea
          id='message'
          rows={5}
          placeholder='e.g. We want CPR training for 30 staff this term.'
          value={fields.message}
          onChange={set('message')}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={cn(inputClass, 'h-auto resize-none py-3')}
        />
      </Field>
      {/* Hidden from people; bots that fill every field get ignored. */}
      <div aria-hidden className='absolute -left-[9999px] h-px w-px overflow-hidden'>
        <label htmlFor='website'>Website</label>
        <input id='website' name='website' tabIndex={-1} autoComplete='off' />
      </div>
      <button
        type='submit'
        className='mt-1 inline-flex h-14 items-center justify-center gap-2 rounded-full bg-ink px-7 font-medium text-bg transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]'
      >
        <WhatsappLogo weight='fill' className='size-5' aria-hidden />
        Send on WhatsApp
      </button>
      <p className='text-center text-sm text-muted'>Opens WhatsApp with your message ready to send.</p>
    </form>
  )
}

function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string
  label: string
  hint?: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className='grid gap-2'>
      <label htmlFor={id} className='flex items-baseline justify-between text-sm font-medium'>
        {label}
        {hint && <span className='font-normal text-muted'>{hint}</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className='text-sm text-red-700 dark:text-red-400'>
          {error}
        </p>
      )}
    </div>
  )
}
