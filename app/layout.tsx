import type React from 'react'
import './globals.css'
import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Geist } from 'next/font/google'
import { founder, site } from '@/lib/site'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | School Health Programmes in Ghana`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: 'website',
    siteName: site.name,
    title: `${site.name} | School Health Programmes in Ghana`,
    description: site.description,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Everything School Health' }],
  },
  twitter: { card: 'summary_large_image', images: ['/og-image.png'] },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f6f4' },
    { media: '(prefers-color-scheme: dark)', color: '#121211' },
  ],
}

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: site.name,
  alternateName: site.shortName,
  url: site.url,
  logo: `${site.url}/esh-logo.svg`,
  image: `${site.url}/og-image.png`,
  description: site.description,
  email: site.email,
  telephone: site.phoneDisplay,
  foundingDate: String(site.foundingYear),
  founder: {
    '@type': 'Person',
    name: founder.name,
    jobTitle: founder.role,
    sameAs: [founder.linkedin],
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'University of Ghana' },
      { '@type': 'CollegeOrUniversity', name: 'Methodist University College Ghana' },
    ],
    memberOf: { '@type': 'Organization', name: 'National Association of School Nurses' },
    hasCredential: [
      'State Registered Nurse',
      'Certified Midwife',
      'MSc Clinical Leadership and Management',
      'BA Psychology',
      'American Academy of Pediatrics PedFACTS First Aid Instructor',
    ].map((name) => ({ '@type': 'EducationalOccupationalCredential', name })),
  },
  areaServed: [
    { '@type': 'Country', name: 'Ghana' },
    ...['Greater Accra', 'Ashanti', 'Central', 'Eastern'].map((name) => ({
      '@type': 'AdministrativeArea',
      name: `${name} Region`,
    })),
  ],
  knowsAbout: [
    'School health',
    'CPR training',
    'First aid training',
    'Pediatric first aid (American Academy of Pediatrics)',
    'School nursing',
    'School Health Education Programme (SHEP)',
    'Child protection and safeguarding',
    'School counselling and mental health programmes',
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang='en' className={`${geist.variable} ${bricolage.variable}`}>
      <body className='font-sans'>
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}
