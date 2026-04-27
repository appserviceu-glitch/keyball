import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'ไม่พบหน้าที่ต้องการ',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <div className="text-center py-20">
      <p className="text-8xl font-bold text-brand">404</p>
      <h1 className="text-2xl font-bold text-gray-900 mt-6">ไม่พบหน้าที่ต้องการ</h1>
      <p className="text-gray-500 mt-3">หน้านี้อาจถูกลบหรือ URL ไม่ถูกต้อง</p>
      <Link
        href="/"
        className="mt-8 inline-block px-6 py-3 bg-brand text-white rounded-lg font-medium hover:bg-brand-dark transition-colors"
      >
        กลับหน้าหลัก
      </Link>
    </div>
  )
}
