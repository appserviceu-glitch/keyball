import type { Metadata } from 'next'
import Link from 'next/link'
import { Noto_Sans_Thai } from 'next/font/google'
import Nav from '@/components/Nav'
import JsonLd from '@/components/JsonLd'
import './globals.css'
import { SITE_NAME, SITE_URL, SITE_DESCRIPTION } from '@/lib/constants'

const notoSansThai = Noto_Sans_Thai({
  subsets: ['thai'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-noto-sans-thai',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  robots: { index: true, follow: true },
  twitter: {
    card: 'summary_large_image',
  },
  verification: {
    google: 'MvEjqjsIffAW5o6aG8T91jmoDeLUhLHTHK3t1nlmirA',
  },
}

const globalSchemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon`, width: 32, height: 32 },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    inLanguage: 'th',
  },
]

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={notoSansThai.variable}>
      <body>
        <JsonLd data={globalSchemas} />

        <header className="border-b border-gray-200 bg-white sticky top-0 z-10">
          <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
            <Link href="/" className="font-bold text-lg text-brand">
              {SITE_NAME}
            </Link>
            <Nav />
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 py-10">{children}</main>

        <footer className="border-t border-gray-200 mt-16 py-8 text-center text-sm text-gray-500">
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mb-3">
            <Link href="/blog" className="hover:text-brand underline">บทความ</Link>
            <Link href="/about" className="hover:text-brand underline">เกี่ยวกับเรา</Link>
            <Link href="/privacy-policy" className="hover:text-brand underline">นโยบายความเป็นส่วนตัว</Link>
          </div>
          <p>&copy; {new Date().getFullYear()} {SITE_NAME}</p>
          <p className="mt-1">ข้อมูลทั้งหมดเพื่อการศึกษาเท่านั้น การพนันมีความเสี่ยง โปรดเล่นอย่างรับผิดชอบ</p>
        </footer>
      </body>
    </html>
  )
}
