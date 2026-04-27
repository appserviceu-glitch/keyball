import type { Metadata } from 'next'
import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import Breadcrumb from '@/components/Breadcrumb'
import { breadcrumbSchema } from '@/lib/schema'
import { SITE_URL, SITE_NAME, BLOG_POSTS, pageAlternates } from '@/lib/constants'

const PAGE_URL = `${SITE_URL}/blog`

const breadcrumbs = [
  { name: 'แทงบอล', url: SITE_URL },
  { name: 'บทความ', url: PAGE_URL },
]

export const metadata: Metadata = {
  title: 'บทความแทงบอล - เทคนิค วิธีวิเคราะห์ และกลยุทธ์ 2026',
  description: 'รวมบทความเทคนิคแทงบอล วิธีวิเคราะห์บอล การบริหารเงิน และกลยุทธ์สำหรับนักเดิมพันทุกระดับ',
  alternates: pageAlternates(PAGE_URL),
  openGraph: {
    title: `บทความแทงบอล - เทคนิคและกลยุทธ์ | ${SITE_NAME}`,
    description: 'รวมบทความเทคนิคแทงบอล วิธีวิเคราะห์บอล และการบริหารเงินสำหรับนักเดิมพัน',
    type: 'website',
    url: PAGE_URL,
    locale: 'th_TH',
  },
}

const collectionSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'บทความแทงบอล - เทคนิค วิธีวิเคราะห์ และกลยุทธ์',
  description: 'รวมบทความเทคนิคแทงบอล วิธีวิเคราะห์บอล และการบริหารเงิน',
  url: PAGE_URL,
  inLanguage: 'th',
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: BLOG_POSTS.map((post, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE_URL}/blog/${post.slug}`,
      name: post.title,
    })),
  },
}

export default function BlogIndex() {
  return (
    <div>
      <JsonLd data={[collectionSchema, breadcrumbSchema(breadcrumbs)]} />
      <Breadcrumb items={breadcrumbs} />
      <h1>บทความแทงบอล - เทคนิค วิธีวิเคราะห์ และกลยุทธ์</h1>
      <p className="text-gray-600 mt-3 mb-8">
        รวมบทความให้ความรู้เกี่ยวกับการแทงบอลออนไลน์ ตั้งแต่เทคนิคพื้นฐานไปจนถึงกลยุทธ์ขั้นสูง
      </p>

      <div className="space-y-6">
        {BLOG_POSTS.map((post) => (
          <article key={post.slug} className="p-6 border border-gray-200 rounded-lg hover:border-brand transition-colors">
            <Link href={`/blog/${post.slug}`}>
              <h2 className="text-xl font-bold text-gray-900 hover:text-brand transition-colors">
                {post.title}
              </h2>
            </Link>
            <p className="text-gray-600 mt-2 text-sm">{post.description}</p>
            <div className="flex items-center gap-4 mt-4">
              <time className="text-xs text-gray-500" dateTime={post.datePublished}>
                {new Date(post.datePublished).toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric' })}
              </time>
              <Link href={`/blog/${post.slug}`} className="text-sm text-brand font-medium hover:underline">
                อ่านต่อ &rarr;
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
