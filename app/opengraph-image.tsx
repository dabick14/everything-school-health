import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const alt = 'Everything School Health: school health programmes for Ghanaian schools'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Branded link preview for WhatsApp, LinkedIn and search results.
export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), 'public/esh-logo.svg'), 'utf8')
  const logoSrc = `data:image/svg+xml;base64,${Buffer.from(logo).toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#161616',
          color: '#f3f2ef',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          <img src={logoSrc} width={160} height={100} alt='' />
          <div style={{ fontSize: 34, fontWeight: 600, letterSpacing: -0.5 }}>Everything School Health</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2.5, maxWidth: 980 }}>
            Your school&apos;s health programme, handled.
          </div>
          <div style={{ fontSize: 32, color: '#b3b2ad' }}>
            Training, school nurses and SHEP compliance for Ghanaian schools
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 28 }}>
          <div style={{ color: '#f26a0c', fontWeight: 600 }}>Trusted by 100+ schools since 2014</div>
          <div style={{ color: '#b3b2ad' }}>everythingschoolhealth.com</div>
        </div>
      </div>
    ),
    size,
  )
}
