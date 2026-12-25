import Image from 'next/image'
import { ArrowUpRight, Certificate, FirstAidKit, GraduationCap, Globe } from '@phosphor-icons/react/dist/ssr'
import { founder } from '@/lib/site'
import { Reveal } from './reveal'

const credentials = [
  { icon: GraduationCap, text: 'Registered nurse with a degree in psychology' },
  { icon: FirstAidKit, text: 'Certified first aid trainer, American Academy of Pediatrics' },
  { icon: Globe, text: '20+ years of school health practice at an international school with 60+ nationalities' },
  { icon: Certificate, text: 'Trains 100+ government school health staff free of charge every year' },
]

const stats = [
  { value: '100+', label: 'Schools with trained staff' },
  { value: '2014', label: 'Founded ESH' },
  { value: '20+', label: 'Years in school health' },
]

export function Founder() {
  const firstName = founder.name.split(' ')[0]

  return (
    <section id='founder' className='px-4 py-20 md:px-8 md:py-28'>
      <div className='mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20'>
        <Reveal className='min-w-0'>
          <p className='text-xs font-medium uppercase tracking-[0.16em] text-accent-text'>The founder</p>
          <h2 className='mt-6 font-display text-5xl font-semibold leading-[1.02] tracking-[-0.03em] md:text-6xl'>
            You work with {firstName}. <span className='text-accent-text'>Directly.</span>
          </h2>
          <div className='mt-8 grid max-w-[58ch] gap-5 text-lg leading-relaxed text-muted'>
            <p>
              {founder.name} founded Everything School Health in 2014 and still oversees every school we work with, backed by a team of nurses, trainers and field staff.
            </p>
            <p>
              Her specialty is the part most schools never get help with: turning health rules on paper into a sick bay, a policy and a staff team that actually work on a normal school day. Every programme starts with her looking at how your school runs.
            </p>
          </div>
          <ul className='mt-10 grid gap-4'>
            {credentials.map(({ icon: Icon, text }) => (
              <li key={text} className='flex items-center gap-4'>
                <span className='inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-text' aria-hidden>
                  <Icon className='size-5' />
                </span>
                <span className='leading-snug'>{text}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className='rounded-3xl border border-line bg-surface p-8 text-center shadow-[0_30px_80px_-40px_rgb(242_106_12/0.35)] md:p-10'>
            <div className='relative mx-auto size-40 overflow-hidden rounded-3xl bg-accent-soft md:size-48'>
              {founder.photo ? (
                <Image src={founder.photo} alt={`Portrait of ${founder.name}`} fill sizes='192px' className='object-cover' />
              ) : (
                <span className='flex h-full items-center justify-center font-display text-6xl font-semibold tracking-tight text-accent-text' aria-hidden>
                  {founder.name
                    .split(' ')
                    .map((p) => p[0])
                    .join('')}
                </span>
              )}
            </div>
            <h3 className='mt-7 font-display text-2xl tracking-tight'>{founder.name}</h3>
            <p className='mt-1 text-muted'>RN, BA Psychology</p>
            <p className='mt-2 font-medium text-accent-text'>{founder.role}, ESH</p>
            <dl className='mt-8 grid grid-cols-3 gap-4 border-t border-line pt-8'>
              {stats.map((s) => (
                <div key={s.label} className='flex flex-col-reverse justify-end'>
                  <dt className='mt-1 text-sm leading-snug text-muted'>{s.label}</dt>
                  <dd className='font-display text-3xl font-semibold tracking-tight text-accent-text md:text-4xl'>{s.value}</dd>
                </div>
              ))}
            </dl>
            <a
              href={founder.linkedin}
              target='_blank'
              rel='noopener noreferrer'
              className='mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-ink'
            >
              View {firstName} on LinkedIn
              <ArrowUpRight className='size-4' aria-hidden />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
