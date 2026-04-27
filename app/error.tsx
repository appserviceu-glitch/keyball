'use client'

import Link from 'next/link'

export default function Error({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="text-center py-20">
      <p className="text-8xl font-bold text-brand">500</p>
      <h1 className="text-2xl font-bold text-gray-900 mt-6">เกิดข้อผิดพลาด</h1>
      <p className="text-gray-500 mt-3">ขออภัย เกิดข้อผิดพลาดในการโหลดหน้านี้</p>
      <div className="flex gap-4 justify-center mt-8">
        <button
          onClick={reset}
          className="px-6 py-3 bg-brand text-white rounded-lg font-medium hover:bg-brand-dark transition-colors"
        >
          ลองอีกครั้ง
        </button>
        <Link
          href="/"
          className="px-6 py-3 border border-brand text-brand rounded-lg font-medium hover:bg-brand-light transition-colors"
        >
          กลับหน้าหลัก
        </Link>
      </div>
    </div>
  )
}
