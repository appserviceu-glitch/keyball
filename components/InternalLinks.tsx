import Link from 'next/link'
import { CLUSTER_PAGES, BLOG_POSTS } from '@/lib/constants'

export default function InternalLinks({ currentHref = '' }: { currentHref?: string }) {
  const related = CLUSTER_PAGES.filter((p) => p.href !== currentHref).slice(0, 5)

  return (
    <aside aria-label="หน้าที่เกี่ยวข้อง" className="mt-12 space-y-6">
      <div className="p-6 bg-brand-light border border-blue-200 rounded-lg">
        <h2 className="text-lg font-bold text-gray-900 mb-4">หน้าที่เกี่ยวข้อง</h2>
        <ul className="space-y-3">
          {related.map((page) => (
            <li key={page.href}>
              <Link href={page.href} className="font-medium text-brand hover:text-brand-dark underline">
                {page.title}
              </Link>
              <p className="text-sm text-gray-600 mt-0.5">{page.description}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="p-6 bg-gray-50 border border-gray-200 rounded-lg">
        <h2 className="text-lg font-bold text-gray-900 mb-4">บทความล่าสุด</h2>
        <ul className="space-y-3">
          {BLOG_POSTS.slice(0, 3).map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="font-medium text-brand hover:text-brand-dark underline">
                {post.title}
              </Link>
              <p className="text-sm text-gray-600 mt-0.5">{post.description}</p>
            </li>
          ))}
        </ul>
        <Link href="/blog" className="inline-block mt-4 text-sm text-brand font-medium hover:underline">
          ดูบทความทั้งหมด &rarr;
        </Link>
      </div>
    </aside>
  )
}
