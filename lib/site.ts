export const site = {
  name: 'Everything School Health',
  shortName: 'ESH',
  url: 'https://everythingschoolhealth.com',
  description:
    'School health consultancy in Ghana since 2014. Staff training, school nurses, safeguarding and SHEP compliance, trusted by over 100 schools.',
  foundingYear: 2014,
  email: 'info@everythingschoolhealth.com',
  phoneDisplay: '+233 54 309 4511',
  phoneHref: 'tel:+233543094511',
  whatsappNumber: '233543094511',
  // ESH Office saves every contact form enquiry and emails it to the ESH inbox.
  enquiryEndpoint: 'https://office.everythingschoolhealth.com/api/enquiry',
}

export const founder = {
  name: 'Mercy Vanderpuije',
  role: 'Founder and Lead Nurse Consultant',
  postnominals: 'RN, RM, MSc, BA',
  linkedin: 'https://www.linkedin.com/in/mercy-agyemang-vanderpuije-b1463769/',
  // 157px LinkedIn thumbnail for now; swap for a larger headshot when we have one. Initials show if unset.
  photo: '/photos/mercy-vanderpuije.jpg' as string | undefined,
}

export const defaultWhatsappMessage =
  "Hello ESH, I'd like to book a free School Health Check for my school."

export function whatsappLink(message: string = defaultWhatsappMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const navLinks = [
  { href: '/#services', label: 'Services' },
  { href: '/consulting', label: 'Consulting' },
  { href: '/#founder', label: 'About' },
  { href: '/#process', label: 'How we work' },
  { href: '/#faq', label: 'FAQ' },
]
