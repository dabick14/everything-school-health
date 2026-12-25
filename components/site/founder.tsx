import Image from 'next/image'
import { ArrowUpRight, FirstAidKit, GraduationCap, HandHeart, Hospital, UsersThree } from '@phosphor-icons/react/dist/ssr'
import { founder } from '@/lib/site'
import { Reveal } from './reveal'

const credentials = [
  { icon: Hospital, text: '25 years leading school health at Lincoln Community School, Accra, 14 of them as Head School Nurse' },
  { icon: GraduationCap, text: 'Registered nurse and midwife, MSc Clinical Leadership and Management (University of Ghana), BA Psychology' },
  { icon: FirstAidKit, text: 'Certified instructor, Pediatric First Aid for Caregivers and Teachers, American Academy of Pediatrics' },
  { icon: HandHeart, text: 'Advanced child protection training with ICPA, AISA and the Gundersen National Child Protection Training Center' },
  { icon: UsersThree, text: 'Member of the National Association of School Nurses (USA)' },
]

const stats = [
  { value: '35+', label: 'Years in nursing' },
  { value: '25', label: 'Years in school health' },
  { value: '100+', label: 'Schools with trained staff' },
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
              {founder.name} began nursing at Korle Bu Teaching Hospital in 1989, including seven years as a cardiothoracic theatre nurse. She then spent 25 years running school health at Lincoln Community School, where she set up the school clinics, wrote its first aid manual and led its response to the 2009 H1N1 epidemic.
            </p>
            <p>
              She founded Everything School Health to bring that standard to schools across Ghana. With her background in psychology, much of her work today is helping schools build counselling and mental health programmes. She still oversees every school we work with, backed by a team of nurses, counsellors and trainers.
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
            <p className='mt-1 text-muted'>{founder.postnominals}</p>
            <p className='mt-2 font-medium text-accent-text'>{founder.role}, ESH</p>
            <dl className='mt-8 grid grid-cols-3 gap-4 border-t border-line pt-8'>
              {stats.map((s) => (
                <div key={s.label} className='flex flex-col-reverse justify-end'>
                  <dt className='mt-1 text-sm leading-snug text-muted'>{s.label}</dt>
                  <dd className='font-display text-3xl font-semibold tracking-tight text-accent-text md:text-4xl'>{s.value}</dd>
                </div>
              ))}
            </dl>
            <p className='mt-8 border-t border-line pt-6 text-sm leading-relaxed text-muted'>
              First recipient of the scholarship award at the 16th Biennial School Nurses International Conference, Hong Kong, 2011
            </p>
            <a
              href={founder.linkedin}
              target='_blank'
              rel='noopener noreferrer'
              className='mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-ink'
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
