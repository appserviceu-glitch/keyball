import { ImageResponse } from 'next/og'
import { loadNotoSansThai } from '@/lib/og-font'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default async function AppleIcon() {
  const font = await loadNotoSansThai()
  return new ImageResponse(
    (
      <div
        style={{
          width: 180,
          height: 180,
          borderRadius: 40,
          backgroundColor: '#1a56db',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontSize: 96,
          fontWeight: 700,
          fontFamily: 'NotoSansThai',
        }}
      >
        บ
      </div>
    ),
    { ...size, fonts: [{ name: 'NotoSansThai', data: font, style: 'normal', weight: 700 }] },
  )
}
