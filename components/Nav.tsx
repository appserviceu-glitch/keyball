'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { CLUSTER_PAGES } from '@/lib/constants'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  const linkClass = (href: string) =>
    pathname === href
      ? 'text-brand font-semibold'
      : 'text-gray-600 hover:text-brand transition-colors'

  const mobileLinkClass = (href: string) =>
    pathname === href
      ? 'block py-2 px-1 text-sm font-semibold text-brand'
      : 'block py-2 px-1 text-sm font-medium text-gray-700 hover:text-brand'

  const isBlogActive = pathname === '/blog' || pathname.startsWith('/blog/')

  return (
    <nav aria-label="Main navigation">
      <ul className="hidden sm:flex gap-4 text-sm font-medium">
        {CLUSTER_PAGES.filter((p) => p.href !== '/').map((p) => (
          <li key={p.href}>
            <Link
              href={p.href}
              className={linkClass(p.href)}
              aria-current={pathname === p.href ? 'page' : undefined}
            >
              {p.title}
            </Link>
          </li>
        ))}
        <li>
          <Link
            href="/blog"
            className={isBlogActive ? 'text-brand font-semibold' : 'text-gray-600 hover:text-brand transition-colors'}
            aria-current={isBlogActive ? 'page' : undefined}
          >
            บทความ
          </Link>
        </li>
      </ul>

      <button
        className="sm:hidden p-2 text-gray-600"
        onClick={() => setOpen(!open)}
        aria-label="เปิด/ปิดเมนู"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-haspopup="true"
      >
        <span className="block w-5 h-0.5 bg-current mb-1.5" />
        <span className="block w-5 h-0.5 bg-current mb-1.5" />
        <span className="block w-5 h-0.5 bg-current" />
      </button>

      {open && (
        <div id="mobile-menu" className="sm:hidden absolute top-14 left-0 right-0 bg-white border-b border-gray-200 px-4 py-3 z-20 shadow-sm">
          <ul className="space-y-1">
            {CLUSTER_PAGES.filter((p) => p.href !== '/').map((p) => (
              <li key={p.href}>
                <Link
                  href={p.href}
                  className={mobileLinkClass(p.href)}
                  aria-current={pathname === p.href ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {p.title}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/blog"
                className={isBlogActive ? 'block py-2 px-1 text-sm font-semibold text-brand' : 'block py-2 px-1 text-sm font-medium text-gray-700 hover:text-brand'}
                aria-current={isBlogActive ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                บทความ
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  )
}
