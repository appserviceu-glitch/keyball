import { ImageResponse } from 'next/og'
import { SITE_NAME, AUTHOR } from '@/lib/constants'
import { loadNotoSansThai } from '@/lib/og-font'

export const alt = `เกี่ยวกับเรา | ${SITE_NAME}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  const font = await loadNotoSansThai()
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#1a56db',
          padding: '60px',
          fontFamily: 'NotoSansThai',
        }}
      >
        <div
          style={{
            fontSize: 52,
            fontWeight: 700,
            color: 'white',
            textAlign: 'center',
            lineHeight: 1.3,
            maxWidth: 1000,
          }}
        >
          {AUTHOR.name}
        </div>
        <div style={{ fontSize: 30, color: '#ebf5ff', marginTop: 16, textAlign: 'center' }}>
          {AUTHOR.jobTitle}
        </div>
        <div style={{ fontSize: 24, color: '#bfdbfe', marginTop: 20, textAlign: 'center' }}>
          {SITE_NAME}
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: 'NotoSansThai', data: font, style: 'normal', weight: 700 }] },
  )
}
