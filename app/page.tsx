import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  ArrowUpRight,
  Buildings,
  Certificate,
  Check,
  EnvelopeSimple,
  FirstAidKit,
  HandHeart,
  Package,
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
import { Founder } from '@/components/site/founder'
import { site, whatsappLink } from '@/lib/site'

const proof = [
  { icon: Certificate, text: 'Training school staff since 2014' },
  { icon: Buildings, text: 'Staff trained in over 100 schools' },
  { icon: UsersThree, text: '25+ years of combined school health expertise' },
  { icon: ShieldCheck, text: 'Aligned with GES SHEP, Ghana Health Service and MoE standards' },
]

const values = [
  { name: 'Integrity', body: 'We act with honesty and uphold the highest ethical standards.' },
  { name: 'Excellence', body: 'We deliver high-quality services and keep improving them.' },
  { name: 'Collaboration', body: 'We work with educators, health professionals and families.' },
  { name: 'Empowerment', body: 'We build the capacity of schools to run their own health programmes.' },
  { name: 'Equity', body: 'Every child deserves quality health support in school.' },
]

const courseOutcomes = [
  'Recognise an ill or injured child',
  'Perform CPR on infants and children',
  'Help a child who is choking',
  'Give rescue medicine for breathing problems',
  'Respond to a severe allergic reaction',
  'Treat bleeding, bone injuries and head injuries',
  'Manage seizures, fainting and poisoning',
  'Know when to call an ambulance or seek advanced care',
]

const faqs: FaqItem[] = [
  {
    q: 'What is the SHEP minimum package?',
    a: 'It is the set of school health services the Ghana Education Service expects every basic and secondary school to have in place under the School Health Education Programme. We help you meet it with a programme coordinated by a qualified expert.',
  },
  {
    q: 'What training do you offer?',
    a: 'First aid and emergency care, child protection and safeguarding, mental health awareness, and infection control and hygiene. Sessions are for teachers, administrators, coaches and support staff, and they are hands-on, so everyone practises instead of just watching.',
  },
  {
    q: 'Is the first aid training certified?',
    a: 'Yes. Our first aid and CPR course follows the American Academy of Pediatrics programme Pediatric First Aid for Caregivers and Teachers, taught by an AAP-certified trainer. Everyone who passes the skills practice and review test receives a certificate.',
  },
  {
    q: 'Can you provide a school nurse, even temporarily?',
    a: 'Yes. We place school nurses, health officers, counsellors and physiotherapists on long-term or short-term arrangements, and our relief programme covers your staff when they are away.',
  },
  {
    q: 'Which parts of Ghana do you cover?',
    a: 'We work with private and public basic and secondary schools across Ghana, especially in the Greater Accra, Ashanti, Central and Eastern regions. Our teams are mobile and come to your school.',
  },
  {
    q: 'Do you cover sports events?',
    a: 'Yes. We provide on-site medical teams for sporting events, and we train staff and coaches in injury prevention and response.',
  },
  {
    q: 'Can you supply first aid kits and equipment?',
    a: 'Yes. We supply first aid kits and equipment, hygiene and sanitation supplies, and athletic safety gear, and we can stock them to match your health programme.',
  },
  {
    q: 'What does the School Health Check cost?',
    a: 'Nothing. It is a free first conversation, and you keep the health policy checklist whether or not you work with us.',
  },
  {
    q: 'How do we get started?',
    a: 'Send us a message on WhatsApp or fill in the form below. Tell us your school and what you need, and we will take it from there.',
  },
]

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

const courseJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Course',
  name: 'Pediatric First Aid and CPR for Teachers and Caregivers',
  description:
    'Hands-on first aid and CPR training for school staff in Ghana, following the American Academy of Pediatrics Pediatric First Aid for Caregivers and Teachers programme. Certificate for participants who pass.',
  provider: { '@type': 'Organization', name: site.name, url: site.url },
  inLanguage: 'en',
  educationalCredentialAwarded: 'Certificate of completion',
  hasCourseInstance: {
    '@type': 'CourseInstance',
    courseMode: 'Onsite',
    location: { '@type': 'Place', name: 'At your school, Ghana' },
    courseWorkload: 'PT6H',
  },
}

export default function Home() {
  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify([faqJsonLd, courseJsonLd]) }}
      />
      <Nav />
      <main>
        {/* Hero */}
        <section className='px-4 pb-16 pt-10 md:px-8 md:pb-24 md:pt-16'>
          <div className='mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16'>
            <div>
              <Reveal>
                <p className='text-xs font-medium uppercase tracking-[0.16em] text-accent-text'>
                  Trusted by 100+ schools since 2014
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
                  src='/photos/training-rescue-breaths.webp'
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

            <div className='mt-14 grid gap-4 md:grid-cols-6'>
              {/* Training, with photo */}
              <Reveal className='group relative min-h-[420px] overflow-hidden rounded-3xl md:col-span-4 md:row-span-2'>
                <Image
                  src='/photos/training-group-compressions.webp'
                  alt='School staff practising chest compressions on CPR manikins'
                  fill
                  sizes='(min-width: 768px) 66vw, 100vw'
                  className='object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent' />
                <div className='absolute inset-x-0 bottom-0 p-7 text-white md:p-10'>
                  <FirstAidKit className='size-8' aria-hidden />
                  <h3 className='mt-4 font-display text-3xl tracking-tight md:text-4xl'>Training for school staff</h3>
                  <p className='mt-3 max-w-[50ch] leading-relaxed text-white/85'>
                    First aid and emergency care, child safeguarding, mental health awareness and infection control. Hands-on, so your staff are ready to act.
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
                    <p className='mt-2 leading-relaxed'>Health programmes, compliance audits, strategic planning and staff health policies.</p>
                  </div>
                </Link>
              </Reveal>

              {/* Staffing */}
              <Reveal delay={0.12} className='flex min-h-[240px] flex-col justify-between rounded-3xl border border-line bg-surface p-7 md:col-span-2'>
                <Stethoscope className='size-8 text-accent-text' aria-hidden />
                <div>
                  <h3 className='font-display text-2xl tracking-tight'>Nurses and health staff</h3>
                  <p className='mt-2 leading-relaxed text-muted'>
                    School nurses, health officers, counsellors and physiotherapists, long or short term, plus relief cover.
                  </p>
                </div>
              </Reveal>

              {/* Child protection */}
              <Reveal className='flex min-h-[240px] flex-col justify-between gap-10 rounded-3xl bg-panel p-7 text-on-panel md:col-span-2'>
                <HandHeart className='size-8 text-accent' aria-hidden />
                <div>
                  <h3 className='font-display text-2xl tracking-tight'>Child protection</h3>
                  <p className='mt-2 leading-relaxed text-on-panel-muted'>
                    Safe-environment workshops and audits, safeguarding policies and reporting tools.
                  </p>
                </div>
              </Reveal>

              {/* Athletic safety */}
              <Reveal delay={0.06} className='flex min-h-[240px] flex-col justify-between gap-10 rounded-3xl border border-line bg-accent-soft p-7 md:col-span-2'>
                <Trophy className='size-8 text-accent-text' aria-hidden />
                <div>
                  <h3 className='font-display text-2xl tracking-tight'>Athletic safety</h3>
                  <p className='mt-2 leading-relaxed text-muted'>
                    On-site medical teams at sporting events, plus injury prevention and response training.
                  </p>
                </div>
              </Reveal>

              {/* Supplies */}
              <Reveal delay={0.12} className='flex min-h-[240px] flex-col justify-between gap-10 rounded-3xl border border-line bg-surface p-7 md:col-span-2'>
                <Package className='size-8 text-accent-text' aria-hidden />
                <div>
                  <h3 className='font-display text-2xl tracking-tight'>Health supplies</h3>
                  <p className='mt-2 leading-relaxed text-muted'>
                    First aid kits and equipment, hygiene and sanitation supplies, and athletic safety gear.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Flagship course */}
        <section id='training' className='px-4 py-20 md:px-8 md:py-28'>
          <div className='mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20'>
            <Reveal className='grid grid-cols-5 gap-4'>
              <div className='relative col-span-5 aspect-[3/2] overflow-hidden rounded-3xl sm:col-span-3 sm:aspect-[4/5]'>
                <Image
                  src='/photos/infant-cpr-training.webp'
                  alt='An ESH trainer shows teachers how to give infant CPR on baby manikins'
                  fill
                  sizes='(min-width: 1024px) 28vw, (min-width: 640px) 60vw, 100vw'
                  className='object-cover object-[30%_50%]'
                />
              </div>
              <div className='col-span-5 grid gap-4 sm:col-span-2'>
                <div className='relative aspect-[3/2] overflow-hidden rounded-3xl sm:aspect-auto'>
                  <Image
                    src='/photos/bandaging-practice.webp'
                    alt='A teacher practises bandaging during an ESH first aid session'
                    fill
                    sizes='(min-width: 1024px) 18vw, (min-width: 640px) 40vw, 100vw'
                    className='object-cover'
                  />
                </div>
                <div className='relative hidden overflow-hidden rounded-3xl sm:block'>
                  <Image
                    src='/photos/cpr-skills-practice.webp'
                    alt='Staff practising chest compressions on adult CPR manikins'
                    fill
                    sizes='(min-width: 1024px) 18vw, 40vw'
                    className='object-cover'
                  />
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.08} className='min-w-0'>
              <h2 className='font-display text-4xl leading-[1.05] tracking-tight md:text-5xl'>
                First aid training built on the American Academy of Pediatrics course.
              </h2>
              <p className='mt-6 max-w-[54ch] text-lg leading-relaxed text-muted'>
                Our core course is Pediatric First Aid for Caregivers and Teachers, taught by an AAP-certified trainer. In one day, your staff learn to:
              </p>
              <ul className='mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2'>
                {courseOutcomes.map((o) => (
                  <li key={o} className='flex gap-3 leading-snug'>
                    <Check weight='bold' className='mt-0.5 size-4 shrink-0 text-accent-text' aria-hidden />
                    {o}
                  </li>
                ))}
              </ul>
              <dl className='mt-10 grid grid-cols-3 gap-4 border-t border-line pt-6'>
                <div>
                  <dt className='text-sm text-muted'>Session</dt>
                  <dd className='mt-1 font-display text-xl tracking-tight'>5 to 6 hours</dd>
                </div>
                <div>
                  <dt className='text-sm text-muted'>Group size</dt>
                  <dd className='mt-1 font-display text-xl tracking-tight'>12 to 24 staff</dd>
                </div>
                <div>
                  <dt className='text-sm text-muted'>Outcome</dt>
                  <dd className='mt-1 font-display text-xl tracking-tight'>Certificate</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </section>

        <Founder />

        <HealthCheckOffer />

        <Process />

        {/* Mission and values */}
        <section id='about' className='px-4 py-20 md:px-8 md:py-28'>
          <div className='mx-auto max-w-7xl border-t border-line pt-16 md:pt-20'>
            <div className='grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20'>
              <Reveal className='min-w-0'>
                <h2 className='font-display text-lg tracking-tight text-accent-text'>Our mission</h2>
                <p className='mt-5 max-w-[26ch] font-display text-3xl leading-[1.15] tracking-tight md:text-[2.6rem]'>
                  To train school staff and equip schools to support students&apos; health and success, because a healthy learner is a better learner.
                </p>
              </Reveal>
              <Reveal delay={0.08} className='self-end'>
                <h2 className='font-display text-lg tracking-tight text-accent-text'>Our vision</h2>
                <p className='mt-4 text-lg leading-relaxed text-muted'>
                  To be Ghana&apos;s leading school health service provider, so that every school can protect and promote student well-being.
                </p>
              </Reveal>
            </div>

            <ul className='mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5'>
              {values.map((v, i) => (
                <Reveal as='li' key={v.name} delay={i * 0.05} className='border-t border-line pt-5'>
                  <h3 className='font-display text-xl tracking-tight'>{v.name}</h3>
                  <p className='mt-2 text-[15px] leading-relaxed text-muted'>{v.body}</p>
                </Reveal>
              ))}
            </ul>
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
