import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from '@phosphor-icons/react/dist/ssr'
import { Nav } from '@/components/site/nav'
import { Footer } from '@/components/site/footer'
import { MessageButton } from '@/components/site/message-button'
import { Reveal } from '@/components/site/reveal'
import { HealthCheckOffer, Process } from '@/components/site/sections'

export const metadata: Metadata = {
  title: 'School Health Consulting',
  description:
    'Programme evaluations, health policy development, vendor recommendations and staffing guidance for schools in Ghana, aligned with the GES SHEP minimum package.',
  alternates: { canonical: '/consulting' },
}

const groups = [
  {
    title: 'Counselling and mental health',
    summary: 'Build a school counselling programme that supports emotional well-being and learning.',
    items: [
      { name: 'Needs assessment', body: 'Surveys, interviews and focus groups with students, staff and parents to find out what your school needs.' },
      { name: 'Counselling programme design', body: 'Structure, policies and referral procedures for mental health support, plus peer support and well-being workshops.' },
      { name: 'Counsellor support and supervision', body: 'Guidance on recruiting and training counsellors, then supervision and evaluation as the programme runs.' },
    ],
  },
  {
    title: 'Programme evaluations',
    summary: 'Find out where your health programme stands today.',
    items: [
      { name: 'Compliance audits', body: 'We check your health programme against Ghana Health Service and Ministry of Education standards, including the SHEP minimum package.' },
      { name: 'Effectiveness analysis', body: 'We collect and analyse data to show which health initiatives are working and which are not.' },
      { name: 'Gap identification', body: 'We pinpoint what is missing and give you a strategy to close each gap.' },
    ],
  },
  {
    title: 'Policy and programme development',
    summary: 'Put the right policies and programmes in writing and in practice.',
    items: [
      { name: 'Health programme development', body: 'Complete school health programmes covering physical health services and school counselling.' },
      { name: 'Policies and strategic planning', body: 'Staff health policies, safeguarding policies and a strategic plan your team can follow.' },
      { name: 'Wellness programme design', body: 'Programmes that cover the physical, mental and social health of students and staff.' },
    ],
  },
  {
    title: 'School clinic and safe environment',
    summary: 'Run a sick bay and a school day that keep children safe.',
    items: [
      { name: 'Clinic set-up and operations', body: 'We set up your sick bay or clinic and provide clinical supervision as it runs.' },
      { name: 'First aid manual and forms', body: 'A first aid manual plus injury, incident and medication authorisation forms for your staff.' },
      { name: 'Safe school environment', body: 'Hygiene, food safety and emergency preparedness measures, with training for cleaners, kitchen staff and facilities teams.' },
    ],
  },
  {
    title: 'Vendor recommendations',
    summary: 'Choose health service providers with confidence.',
    items: [
      { name: 'Vendor evaluation', body: 'We assess providers on quality, reliability and fit with your school.' },
      { name: 'Contract negotiation', body: 'Guidance on agreeing terms that get you the best value and quality.' },
      { name: 'Implementation support', body: 'Help with onboarding, integrating services and managing the relationship over time.' },
    ],
  },
  {
    title: 'Staffing guidance',
    summary: 'Get the right health team for the size and needs of your school.',
    items: [
      { name: 'Needs assessment', body: 'We work out the health staff you need based on your school size, population and health needs.' },
      { name: 'Role development', body: 'Job descriptions, qualifications and performance measures for every health role.' },
      { name: 'Professional development', body: 'Training that keeps your health staff current with best practice.' },
    ],
  },
]

export default function ConsultingPage() {
  return (
    <>
      <Nav />
      <main>
        {/* Hero */}
        <section className='px-4 pb-16 pt-10 md:px-8 md:pb-24 md:pt-16'>
          <div className='mx-auto grid max-w-7xl items-end gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16'>
            <div>
              <Reveal>
                <h1 className='font-display text-5xl font-semibold leading-[0.98] tracking-[-0.035em] md:text-6xl xl:text-[4.5rem]'>
                  Expert guidance for school health programmes.
                </h1>
              </Reveal>
              <Reveal delay={0.08}>
                <p className='mt-7 max-w-[46ch] text-lg leading-relaxed text-muted md:text-xl'>
                  Since 2014 we have helped schools evaluate, build and staff health programmes that protect students and meet SHEP standards.
                </p>
              </Reveal>
              <Reveal delay={0.14} className='mt-10 flex flex-wrap items-center gap-3'>
                <MessageButton size='lg' message="Hello ESH, I'd like to talk about school health consulting for my school." />
                <Link
                  href='#process'
                  className='inline-flex h-14 items-center gap-2 rounded-full border border-line px-7 font-medium transition-colors hover:border-ink'
                >
                  See our process
                  <ArrowRight className='size-4' aria-hidden />
                </Link>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <div className='relative aspect-[4/3] overflow-hidden rounded-3xl'>
                <Image
                  src='/photos/training-group-compressions.webp'
                  alt='School staff practising chest compressions during an ESH training session'
                  fill
                  priority
                  sizes='(min-width: 1024px) 45vw, 100vw'
                  className='object-cover'
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* Service groups */}
        <section className='px-4 py-20 md:px-8 md:py-28'>
          <div className='mx-auto max-w-7xl'>
            <Reveal>
              <h2 className='max-w-[20ch] font-display text-4xl leading-[1.05] tracking-tight md:text-5xl'>
                Six ways we strengthen your health programme
              </h2>
            </Reveal>
            <div className='mt-16 grid gap-16 md:gap-20'>
              {groups.map((g) => (
                <Reveal key={g.title} className='grid gap-8 border-t border-line pt-10 lg:grid-cols-[1fr_2fr] lg:gap-16'>
                  <div>
                    <h3 className='font-display text-3xl tracking-tight'>{g.title}</h3>
                    <p className='mt-3 max-w-[32ch] leading-relaxed text-muted'>{g.summary}</p>
                  </div>
                  <dl className='grid gap-8 sm:grid-cols-3 sm:gap-6'>
                    {g.items.map((item) => (
                      <div key={item.name}>
                        <dt className='font-medium'>{item.name}</dt>
                        <dd className='mt-2 text-[15px] leading-relaxed text-muted'>{item.body}</dd>
                      </div>
                    ))}
                  </dl>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <Process heading='A collaborative process built around your school' />

        <HealthCheckOffer />
      </main>
      <Footer />
    </>
  )
}
