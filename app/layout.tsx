import type React from 'react'
import './globals.css'
import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Geist } from 'next/font/google'
import { site } from '@/lib/site'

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
    images: [{ url: '/eshfront3.jpg', width: 1080, height: 720 }],
  },
  twitter: { card: 'summary_large_image' },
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
  image: `${site.url}/eshfront3.jpg`,
  description: site.description,
  email: site.email,
  telephone: site.phoneDisplay,
  areaServed: { '@type': 'Country', name: 'Ghana' },
  knowsAbout: [
    'School health',
    'CPR training',
    'First aid training',
    'School nursing',
    'School Health Education Programme (SHEP)',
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
