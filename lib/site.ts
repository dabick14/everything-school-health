export const site = {
  name: 'Everything School Health',
  shortName: 'ESH',
  url: 'https://everythingschoolhealth.com',
  description:
    'School health programmes for Ghanaian schools. CPR and first aid training, school nurses and health staff, and consulting aligned with the GES SHEP minimum package.',
  email: 'info@everythingschoolhealth.com',
  phoneDisplay: '+233 54 309 4511',
  phoneHref: 'tel:+233543094511',
  whatsappNumber: '233543094511',
}

export const defaultWhatsappMessage =
  "Hello ESH, I'd like to book a free School Health Check for my school."

export function whatsappLink(message: string = defaultWhatsappMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const navLinks = [
  { href: '/#services', label: 'Services' },
  { href: '/consulting', label: 'Consulting' },
  { href: '/#process', label: 'How we work' },
  { href: '/#faq', label: 'FAQ' },
]
