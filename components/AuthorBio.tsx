import Image from 'next/image'
import Link from 'next/link'
import { AUTHOR } from '@/lib/constants'

export default function AuthorBio({
  datePublished,
  dateModified,
}: {
  datePublished: string
  dateModified: string
}) {
  const fmt = (d: string) =>
    new Date(d).toLocaleDateString('th-TH', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })

  return (
    <div className="p-5 bg-gray-50 border border-gray-200 rounded-lg mt-6">
      <div className="flex items-start gap-4">
        <Image
          src={AUTHOR.image}
          alt={`รูปผู้เขียน ${AUTHOR.name}`}
          width={64}
          height={64}
          unoptimized
          className="rounded-full flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <Link href={AUTHOR.url} className="font-bold text-gray-900 hover:text-brand">
              {AUTHOR.name}
            </Link>
            <span className="text-xs bg-brand text-white px-2 py-0.5 rounded-full">ผู้เชี่ยวชาญ</span>
          </div>
          <p className="text-sm text-brand font-medium mt-0.5">{AUTHOR.jobTitle}</p>
          <p className="text-sm text-gray-600 mt-1">{AUTHOR.description}</p>
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
            {AUTHOR.credentials.map((c) => (
              <li key={c} className="text-xs text-gray-500 flex items-center gap-1">
                <span className="text-green-500">&#10003;</span> {c}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-4 mt-3 text-xs text-gray-500 border-t border-gray-200 pt-2">
            <span>เผยแพร่: {fmt(datePublished)}</span>
            <span>อัปเดตล่าสุด: {fmt(dateModified)}</span>
            <Link href={AUTHOR.url} className="text-brand underline hover:text-brand-dark">
              ดูประวัติผู้เขียน
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
