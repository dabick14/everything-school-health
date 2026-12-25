import { Check } from '@phosphor-icons/react/dist/ssr'
import { MessageButton } from './message-button'
import { Reveal } from './reveal'

const healthCheckIncludes = [
  'A review of your current health setup against SHEP and Ghana Health Service standards',
  'A health policy checklist for your school, yours to keep whether you work with us or not',
  'A clear list of the gaps, with the most urgent ones first',
]

export function HealthCheckOffer() {
  return (
    <section id='health-check' className='px-4 py-10 md:px-8 md:py-14'>
      <Reveal className='mx-auto grid max-w-7xl gap-12 overflow-hidden rounded-3xl bg-panel p-8 text-on-panel md:p-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:p-20'>
        <div>
          <p className='text-xs font-medium uppercase tracking-[0.16em] text-accent'>Free for schools</p>
          <h2 className='mt-5 font-display text-4xl leading-[1.05] tracking-tight md:text-5xl'>
            Start with a free School Health Check.
          </h2>
          <p className='mt-6 max-w-[46ch] text-lg leading-relaxed text-on-panel-muted'>
            A 30-minute conversation with a school health expert. We look at what you have today and show you exactly what is missing.
          </p>
          <MessageButton
            size='lg'
            className='mt-10'
            message="Hello ESH, I'd like to book a free School Health Check for my school."
          />
        </div>
        <ul className='grid content-center gap-4'>
          {healthCheckIncludes.map((item, i) => (
            <Reveal as='li' key={item} delay={0.1 + i * 0.08} className='flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 md:p-6'>
              <span className='mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent'>
                <Check weight='bold' className='size-4' aria-hidden />
              </span>
              <span className='leading-relaxed'>{item}</span>
            </Reveal>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}

const steps = [
  {
    title: 'Assess',
    body: 'We review your current health policies, programmes, staffing and environment, on site and on paper.',
  },
  {
    title: 'Plan',
    body: 'Together with your team, we turn the findings into a clear action plan with owners, timelines and priorities.',
  },
  {
    title: 'Implement',
    body: 'We train your staff, place health professionals where needed and support you as the changes go live.',
  },
  {
    title: 'Review',
    body: 'We measure what is working, adjust what is not and keep your programme in line with SHEP requirements.',
  },
]

export function Process({ heading = 'How we work with your school' }: { heading?: string }) {
  return (
    <section id='process' className='px-4 py-20 md:px-8 md:py-28'>
      <div className='mx-auto max-w-7xl'>
        <Reveal>
          <h2 className='max-w-[18ch] font-display text-4xl leading-[1.05] tracking-tight md:text-5xl'>{heading}</h2>
        </Reveal>
        <ol className='mt-14 grid gap-10 md:grid-cols-2 md:gap-x-10 lg:grid-cols-4'>
          {steps.map((s, i) => (
            <Reveal as='li' key={s.title} delay={i * 0.08} className='border-t-2 border-ink pt-6'>
              <h3 className='font-display text-2xl tracking-tight'>{s.title}</h3>
              <p className='mt-3 leading-relaxed text-muted'>{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
