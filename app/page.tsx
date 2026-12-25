import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  ArrowUpRight,
  EnvelopeSimple,
  FirstAidKit,
  Heartbeat,
  Phone,
  ShieldCheck,
  Stethoscope,
  Trophy,
  UsersThree,
  WhatsappLogo,
} from '@phosphor-icons/react/dist/ssr'
import { Nav } from '@/components/site/nav'
import { Footer } from '@/components/site/footer'
import { MessageButton } from '@/components/site/message-button'
import { Reveal } from '@/components/site/reveal'
import { HealthCheckOffer, Process } from '@/components/site/sections'
import { Faq, type FaqItem } from '@/components/site/faq'
import { ContactForm } from '@/components/site/contact-form'
import { site, whatsappLink } from '@/lib/site'

const proof = [
  { icon: ShieldCheck, text: 'Aligned with the GES SHEP minimum package' },
  { icon: Heartbeat, text: 'Hands-on CPR and first aid training' },
  { icon: Stethoscope, text: 'Qualified nurses, counsellors and physiotherapists' },
  { icon: UsersThree, text: 'Over 20 years of combined experience' },
]

const faqs: FaqItem[] = [
  {
    q: 'What is the SHEP minimum package?',
    a: 'It is the set of school health services the Ghana Education Service expects every basic and secondary school to have in place under the School Health Education Programme. We help you meet it with a programme coordinated by a qualified expert.',
  },
  {
    q: 'Can you provide a school nurse, even temporarily?',
    a: 'Yes. We place qualified school nurses, counsellors and physiotherapists, and we provide substitute and temporary staff when yours are away, so care does not stop.',
  },
  {
    q: 'Who is the CPR and first aid training for?',
    a: 'Teachers, administrators, coaches and support staff. Sessions are hands-on, so everyone practises on training manikins instead of just watching.',
  },
  {
    q: 'Do you cover sports events?',
    a: 'Yes. We provide qualified medical professionals on site for sports events, and we help schools plan athletic safety all year round.',
  },
  {
    q: 'What does the School Health Check cost?',
    a: 'Nothing. It is a free first conversation so you can see where your school stands before you commit to anything.',
  },
  {
    q: 'How do we get started?',
    a: 'Send us a message on WhatsApp or fill in the form below. Tell us your school and what you need, and we will take it from there.',
  },
]

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        {/* Hero */}
        <section className='px-4 pb-16 pt-10 md:px-8 md:pb-24 md:pt-16'>
          <div className='mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16'>
            <div>
              <Reveal>
                <p className='text-xs font-medium uppercase tracking-[0.16em] text-accent-text'>
                  School health for Ghanaian schools
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <h1 className='mt-6 font-display text-5xl font-semibold leading-[0.98] tracking-[-0.035em] md:text-6xl xl:text-[4.5rem]'>
                  Your school&apos;s health programme, handled.
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className='mt-7 max-w-[44ch] text-lg leading-relaxed text-muted md:text-xl'>
                  We plan it, staff it and train your team, so emergencies get handled and SHEP standards are met.
                </p>
              </Reveal>
              <Reveal delay={0.18} className='mt-10 flex flex-wrap items-center gap-3'>
                <MessageButton size='lg' />
                <Link
                  href='#services'
                  className='inline-flex h-14 items-center gap-2 rounded-full border border-line px-7 font-medium transition-colors hover:border-ink'
                >
                  See services
                  <ArrowRight className='size-4' aria-hidden />
                </Link>
              </Reveal>
            </div>
            <Reveal delay={0.1} className='relative'>
              <div className='relative aspect-[4/3] overflow-hidden rounded-3xl lg:aspect-[5/5.2]'>
                <Image
                  src='/eshfront3.jpg'
                  alt='An ESH trainer guides a teacher through rescue breaths on a CPR manikin'
                  fill
                  priority
                  sizes='(min-width: 1024px) 50vw, 100vw'
                  className='object-cover object-[60%_50%]'
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* Proof strip */}
        <section aria-label='Why schools choose ESH' className='px-4 md:px-8'>
          <ul className='mx-auto grid max-w-7xl gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4'>
            {proof.map(({ icon: Icon, text }) => (
              <li key={text} className='flex items-center gap-4 bg-surface p-6'>
                <Icon className='size-7 shrink-0 text-accent-text' aria-hidden />
                <span className='text-[15px] leading-snug'>{text}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Problem */}
        <section className='px-4 py-24 md:px-8 md:py-36'>
          <Reveal className='mx-auto max-w-5xl'>
            <p className='font-display text-3xl leading-[1.15] tracking-tight md:text-5xl md:leading-[1.1]'>
              Most schools only find the gaps in their health plan on the day a child gets hurt.{' '}
              <span className='text-muted'>
                No trained first aider on duty. An empty first aid box. A policy nobody has read. We fix that before it matters.
              </span>
            </p>
          </Reveal>
        </section>

        {/* Services bento */}
        <section id='services' className='px-4 pb-20 md:px-8 md:pb-28'>
          <div className='mx-auto max-w-7xl'>
            <Reveal>
              <h2 className='max-w-[20ch] font-display text-4xl leading-[1.05] tracking-tight md:text-5xl'>
                Everything your school needs to keep students healthy.
              </h2>
            </Reveal>

            <div className='mt-14 grid gap-4 md:grid-cols-6 md:grid-rows-[auto_auto_auto]'>
              {/* Training, with photo */}
              <Reveal className='group relative min-h-[420px] overflow-hidden rounded-3xl md:col-span-4 md:row-span-2'>
                <Image
                  src='/eshfront2.JPG'
                  alt='School staff practising chest compressions on CPR manikins'
                  fill
                  sizes='(min-width: 768px) 66vw, 100vw'
                  className='object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent' />
                <div className='absolute inset-x-0 bottom-0 p-7 text-white md:p-10'>
                  <FirstAidKit className='size-8' aria-hidden />
                  <h3 className='mt-4 font-display text-3xl tracking-tight md:text-4xl'>CPR and first aid training</h3>
                  <p className='mt-3 max-w-[46ch] leading-relaxed text-white/85'>
                    Hands-on sessions that get teachers and staff ready to act in the first minutes of an emergency.
                  </p>
                </div>
              </Reveal>

              {/* Consulting */}
              <Reveal delay={0.06} className='md:col-span-2'>
                <Link
                  href='/consulting'
                  className='group flex h-full min-h-[240px] flex-col justify-between rounded-3xl bg-accent p-7 text-on-accent transition-transform duration-500 hover:-translate-y-1'
                >
                  <div className='flex items-start justify-between'>
                    <ShieldCheck className='size-8' aria-hidden />
                    <ArrowUpRight className='size-6 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5' aria-hidden />
                  </div>
                  <div>
                    <h3 className='font-display text-2xl tracking-tight'>School health consulting</h3>
                    <p className='mt-2 leading-relaxed'>Programme reviews, health policies and SHEP compliance, done with your team.</p>
                  </div>
                </Link>
              </Reveal>

              {/* Staffing */}
              <Reveal delay={0.12} className='flex min-h-[240px] flex-col justify-between rounded-3xl border border-line bg-surface p-7 md:col-span-2'>
                <Stethoscope className='size-8 text-accent-text' aria-hidden />
                <div>
                  <h3 className='font-display text-2xl tracking-tight'>Qualified health staff</h3>
                  <p className='mt-2 leading-relaxed text-muted'>
                    School nurses, counsellors and physiotherapists, plus temporary cover so care never stops.
                  </p>
                </div>
              </Reveal>

              {/* Athletic safety */}
              <Reveal className='flex min-h-[220px] flex-col justify-between gap-10 rounded-3xl bg-panel p-7 text-on-panel md:col-span-3 md:p-10'>
                <Trophy className='size-8 text-accent' aria-hidden />
                <div>
                  <h3 className='font-display text-2xl tracking-tight md:text-3xl'>Athletic safety</h3>
                  <p className='mt-2 max-w-[44ch] leading-relaxed text-on-panel-muted'>
                    Safety planning, staffing and training to protect your student athletes all season.
                  </p>
                </div>
              </Reveal>

              {/* Event cover */}
              <Reveal delay={0.06} className='flex min-h-[220px] flex-col justify-between gap-10 rounded-3xl border border-line bg-accent-soft p-7 md:col-span-3 md:p-10'>
                <Heartbeat className='size-8 text-accent-text' aria-hidden />
                <div>
                  <h3 className='font-display text-2xl tracking-tight md:text-3xl'>Medical cover for sports events</h3>
                  <p className='mt-2 max-w-[44ch] leading-relaxed text-muted'>
                    Qualified professionals on site at your sports days, games and inter-school competitions.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <HealthCheckOffer />

        <Process />

        {/* About */}
        <section id='about' className='px-4 py-20 md:px-8 md:py-28'>
          <div className='mx-auto max-w-7xl border-t border-line pt-16 md:pt-20'>
            <Reveal>
              <h2 className='max-w-[22ch] font-display text-4xl leading-[1.05] tracking-tight md:text-5xl'>
                Built by health professionals and educators who work in schools.
              </h2>
            </Reveal>
            <Reveal delay={0.08} className='mt-10 grid gap-8 md:grid-cols-2 md:gap-16'>
              <p className='text-lg leading-relaxed text-muted'>
                Everything School Health was founded by a team of healthcare professionals and educators who wanted better health outcomes for students and staff.
              </p>
              <p className='text-lg leading-relaxed text-muted'>
                Our consultants bring over 20 years of combined experience across public health, nursing, education and policy, and we put all of it into making your school a safer place to learn.
              </p>
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section id='faq' className='px-4 py-20 md:px-8 md:py-28'>
          <div className='mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20'>
            <Reveal className='lg:sticky lg:top-28 lg:self-start'>
              <h2 className='font-display text-4xl leading-[1.05] tracking-tight md:text-5xl'>Questions schools ask us</h2>
              <p className='mt-5 max-w-[34ch] leading-relaxed text-muted'>
                Something else on your mind? Ask us directly on WhatsApp.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <Faq items={faqs} />
            </Reveal>
          </div>
        </section>

        {/* Contact */}
        <section id='contact' className='px-4 pb-24 pt-8 md:px-8 md:pb-32'>
          <div className='mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20'>
            <Reveal className='min-w-0'>
              <h2 className='font-display text-5xl font-semibold leading-[1] tracking-[-0.03em] md:text-6xl'>
                Tell us about your school.
              </h2>
              <p className='mt-6 max-w-[40ch] text-lg leading-relaxed text-muted'>
                Send a message and a member of our team will get back to you to talk through what your school needs.
              </p>
              <div className='mt-12 grid gap-3'>
                <ContactRow href={whatsappLink()} external icon={<WhatsappLogo weight='fill' className='size-5' />} label='WhatsApp' value={site.phoneDisplay} />
                <ContactRow href={site.phoneHref} icon={<Phone className='size-5' />} label='Call' value={site.phoneDisplay} />
                <ContactRow href={`mailto:${site.email}`} icon={<EnvelopeSimple className='size-5' />} label='Email' value={site.email} />
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <ContactForm />
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

function ContactRow({
  href,
  icon,
  label,
  value,
  external,
}: {
  href: string
  icon: React.ReactNode
  label: string
  value: string
  external?: boolean
}) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className='group flex min-w-0 items-center gap-4 rounded-full border border-line py-2 pl-2 pr-6 transition-colors hover:border-ink'
    >
      <span className='inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-text' aria-hidden>
        {icon}
      </span>
      <span className='hidden text-sm text-muted sm:inline'>{label}</span>
      <span className='min-w-0 truncate font-medium sm:ml-auto'>{value}</span>
    </a>
  )
}
