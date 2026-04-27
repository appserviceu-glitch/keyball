import { ImageResponse } from 'next/og'
import { SITE_NAME, SITE_DESCRIPTION } from '@/lib/constants'
import { loadNotoSansThai } from '@/lib/og-font'

export const alt = SITE_NAME
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OgImage() {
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
            fontSize: 80,
            fontWeight: 700,
            color: 'white',
            textAlign: 'center',
            lineHeight: 1.1,
          }}
        >
          {SITE_NAME}
        </div>
        <div
          style={{
            fontSize: 34,
            color: '#ebf5ff',
            marginTop: 28,
            textAlign: 'center',
            maxWidth: 960,
            lineHeight: 1.4,
          }}
        >
          {SITE_DESCRIPTION}
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: 'NotoSansThai', data: font, style: 'normal', weight: 700 }] },
  )
}
