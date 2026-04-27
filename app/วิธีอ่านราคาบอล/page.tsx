import type { Metadata } from 'next'
import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import Breadcrumb from '@/components/Breadcrumb'
import FAQSection from '@/components/FAQSection'
import AuthorBio from '@/components/AuthorBio'
import InternalLinks from '@/components/InternalLinks'
import { webPageSchema, faqSchema, breadcrumbSchema } from '@/lib/schema'
import { SITE_URL, SITE_NAME, CLUSTER_PAGES, pageAlternates } from '@/lib/constants'

const { datePublished: DATE_PUBLISHED, dateModified: DATE_MODIFIED } = CLUSTER_PAGES.find((p) => p.href === '/วิธีอ่านราคาบอล')!
const PAGE_URL = `${SITE_URL}/วิธีอ่านราคาบอล`

export const metadata: Metadata = {
  title: 'วิธีอ่านราคาบอล - Asian Handicap, Over/Under, 1X2 ฉบับสมบูรณ์ 2026',
  description:
    'คู่มือวิธีอ่านราคาบอลทุกประเภท Asian Handicap, Over/Under, 1X2 พร้อมตัวอย่างจริง วิธีคำนวณกำไร และความหมายของค่าน้ำ อัปเดต 2026',
  alternates: pageAlternates(PAGE_URL),
  openGraph: {
    title: `วิธีอ่านราคาบอล - AH, OU, 1X2 ฉบับสมบูรณ์ | ${SITE_NAME}`,
    description:
      'เรียนรู้วิธีอ่านราคาบอลทุกประเภทอย่างละเอียด พร้อมตัวอย่างจริงและวิธีคำนวณกำไร-ขาดทุน',
    type: 'website',
    url: PAGE_URL,
    locale: 'th_TH',
  },
}

const faqs = [
  {
    question: 'ราคาบอล -0.5 หมายความว่าอะไร?',
    answer:
      'ราคา -0.5 หมายความว่าทีมที่ให้ราคาต้องชนะเท่านั้นจึงจะได้เงิน ถ้าเสมอหรือแพ้จะเสียเงินทั้งหมด เป็นราคาแบบ "ลูกเดียว" ที่ไม่มีผลเสมอ ทำให้เดิมพันมีแค่ 2 ทางเท่านั้น',
  },
  {
    question: 'ค่าน้ำหรือ Juice คืออะไร แตกต่างจากอัตราต่อรองอย่างไร?',
    answer:
      'ค่าน้ำคือส่วนต่างที่เว็บหักเป็นกำไรจากการเดิมพัน เช่น ถ้าอัตราต่อรองที่ยุติธรรมควรเป็น 2.0 แต่เว็บให้ 1.90 ส่วนต่าง 0.10 คือค่าน้ำ ค่าน้ำต่ำ = ผลตอบแทนดีขึ้นสำหรับผู้เดิมพัน',
  },
  {
    question: 'Over/Under 2.5 ประตูหมายความว่าอะไร?',
    answer:
      'Over/Under 2.5 หมายความว่าต้องทายว่าประตูรวมของทั้งสองทีมจะมากกว่า (Over) หรือน้อยกว่า (Under) 2.5 ประตู ถ้าเกมจบ 1-1 (2 ประตู) ผู้ที่เลือก Under ชนะ ถ้าจบ 2-1 (3 ประตู) ผู้ที่เลือก Over ชนะ',
  },
  {
    question: 'ราคา 1X2 คืออะไร แตกต่างจาก Asian Handicap ยังไง?',
    answer:
      '1X2 คือการทายผลว่าทีมเหย้าชนะ (1) เสมอ (X) หรือทีมเยือนชนะ (2) มี 3 ทางเลือก ต่างจาก Asian Handicap ที่มีแค่ 2 ทางโดยตัดผลเสมอออก 1X2 นิยมใช้ในลีกยุโรป ขณะที่ AH นิยมในเอเชีย',
  },
  {
    question: 'ราคาบอลลูกครึ่ง (-0.25) คืออะไร?',
    answer:
      'ลูกครึ่ง (-0.25 หรือ 0/-0.5) คือการเดิมพันที่แบ่งเงินออกเป็นสองส่วน ครึ่งหนึ่งต่อราคา 0 (เสมอได้คืนทุน) อีกครึ่งต่อราคา -0.5 (เสมอเสียเงิน) ถ้าทีมที่เลือกชนะได้เต็ม ถ้าเสมอได้ครึ่งคืนครึ่ง',
  },
  {
    question: 'วิธีคำนวณกำไรจากอัตราต่อรองทำอย่างไร?',
    answer:
      'กำไร = (จำนวนเดิมพัน x อัตราต่อรอง) - จำนวนเดิมพัน ตัวอย่าง: เดิมพัน 100 บาท ที่อัตราต่อรอง 1.90 ถ้าถูก = (100 x 1.90) - 100 = กำไร 90 บาท ถ้าผิด = เสีย 100 บาท',
  },
  {
    question: 'ทีมต่อ vs ทีมรับต่อในราคาบอลหมายความว่าอะไร?',
    answer:
      'ทีมต่อ (Favorite) คือทีมที่แข็งแกร่งกว่า ต้องให้ราคา (มีเครื่องหมาย -) ทีมรับต่อ (Underdog) คือทีมที่อ่อนแอกว่า ได้รับราคาต่อ (มีเครื่องหมาย +) ตัวอย่าง ทีม A -1 ต่อ ทีม B หมายความว่า A ต้องชนะเกิน 1 ประตูจึงจะชนะการเดิมพัน',
  },
]

const breadcrumbs = [
  { name: 'แทงบอล', url: SITE_URL },
  { name: 'วิธีอ่านราคาบอล', url: PAGE_URL },
]

export default function ReadOddsPage() {
  const schemas = [
    webPageSchema({
      name: 'วิธีอ่านราคาบอล - Asian Handicap, Over/Under, 1X2 ฉบับสมบูรณ์ 2026',
      description:
        'คู่มือวิธีอ่านราคาบอลทุกประเภท พร้อมตัวอย่างจริง วิธีคำนวณกำไร และความหมายของค่าน้ำ',
      url: PAGE_URL,
      datePublished: DATE_PUBLISHED,
      dateModified: DATE_MODIFIED,
    }),
    faqSchema(faqs),
    breadcrumbSchema(breadcrumbs),
  ]

  return (
    <>
      <JsonLd data={schemas} />
      <Breadcrumb items={breadcrumbs} />

      <article>
        <h1>วิธีอ่านราคาบอล - Asian Handicap, Over/Under, 1X2 ฉบับสมบูรณ์ 2026</h1>

        <p className="text-lg text-gray-600 mt-3 mb-6">
          การ<strong>อ่านราคาบอล</strong>เป็นทักษะพื้นฐานที่นักเดิมพันทุกคนต้องมี
          บทความนี้อธิบายวิธีอ่านราคาทุกประเภท พร้อมตัวอย่างจริงและวิธีคำนวณกำไร-ขาดทุน
        </p>

        <AuthorBio datePublished={DATE_PUBLISHED} dateModified={DATE_MODIFIED} />

        <div className="mt-10 space-y-10">
          <section>
            <h2>ราคาบอลคืออะไร</h2>
            <p className="mt-3">
              ราคาบอล (Odds) คือตัวเลขที่เว็บแทงบอลกำหนดขึ้นเพื่อสะท้อนโอกาสชนะของแต่ละทีม
              และกำหนดผลตอบแทนของผู้เดิมพัน มีหลายรูปแบบขึ้นอยู่กับประเภทตลาด
              เรียนรู้พื้นฐานการ<Link href="/" className="text-brand underline font-medium">แทงบอล</Link> ก่อนอ่านราคาจะช่วยให้เข้าใจได้ดีขึ้น
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {[
                { type: 'Asian Handicap', short: 'AH', desc: 'ต่อรองแบบเอเชีย ไม่มีผลเสมอ' },
                { type: 'Over/Under', short: 'OU', desc: 'ทายจำนวนประตูรวม' },
                { type: '1X2', short: '1X2', desc: 'ทายผล เหย้า/เสมอ/เยือน' },
              ].map((item) => (
                <div key={item.type} className="p-4 border border-gray-200 rounded-lg bg-gray-50 text-center">
                  <span className="text-2xl font-bold text-brand">{item.short}</span>
                  <p className="font-semibold text-gray-900 mt-1 text-sm">{item.type}</p>
                  <p className="text-xs text-gray-600 mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>วิธีอ่านราคา Asian Handicap (AH)</h2>
            <p className="mt-3">
              Asian Handicap เป็นรูปแบบที่นิยมที่สุดในเอเชีย มีการให้ประตูต่อระหว่างทีมเพื่อสร้างความสมดุล
              ตัวเลขหน้าทีมแสดงว่าทีมนั้น "ต่อ" กี่ประตู
            </p>

            <h3 className="mt-6 font-bold text-gray-900">ราคาแบบลูกเดียว (Whole Ball)</h3>
            <p className="mt-2 text-sm text-gray-700">ราคาเต็มเลข เช่น -0.5, -1, -1.5 ผลมีแค่ ชนะ หรือ แพ้ ไม่มีเสมอ</p>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-sm border-collapse border border-gray-200">
                <caption className="sr-only">ราคา Asian Handicap แบบลูกเดียว</caption>
                <thead className="bg-brand text-white">
                  <tr>
                    <th className="p-3 text-left border border-gray-300">ราคา</th>
                    <th className="p-3 text-left border border-gray-300">ทีมต่อชนะ</th>
                    <th className="p-3 text-left border border-gray-300">เสมอ</th>
                    <th className="p-3 text-left border border-gray-300">ทีมรับต่อชนะ</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { price: 'ต่อ 0.5 (ลูกเดียว)', favWin: 'ได้เงิน', draw: 'เสียเงิน', underWin: 'เสียเงิน' },
                    { price: 'ต่อ 1 (หนึ่งลูก)', favWin: 'ได้เงิน (ต้องชนะ 2+)', draw: 'คืนทุน', underWin: 'เสียเงิน' },
                    { price: 'ต่อ 1.5', favWin: 'ได้เงิน (ต้องชนะ 2+)', draw: 'เสียเงิน', underWin: 'เสียเงิน' },
                    { price: 'ต่อ 2 (สองลูก)', favWin: 'ได้เงิน (ต้องชนะ 3+)', draw: 'คืนทุน', underWin: 'เสียเงิน' },
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="p-3 border border-gray-200 font-medium">{row.price}</td>
                      <td className="p-3 border border-gray-200 text-green-700">{row.favWin}</td>
                      <td className="p-3 border border-gray-200 text-yellow-700">{row.draw}</td>
                      <td className="p-3 border border-gray-200 text-red-700">{row.underWin}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="mt-6 font-bold text-gray-900">ราคาแบบลูกครึ่ง (Quarter Ball)</h3>
            <p className="mt-2 text-sm text-gray-700">ราคาที่มีทศนิยม .25 หรือ .75 เช่น -0.25, -0.75 เงินแบ่งเป็นสองส่วนเดิมพัน 2 ราคา</p>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-sm border-collapse border border-gray-200">
                <caption className="sr-only">ราคา Asian Handicap แบบลูกครึ่ง</caption>
                <thead className="bg-brand text-white">
                  <tr>
                    <th className="p-3 text-left border border-gray-300">ราคา</th>
                    <th className="p-3 text-left border border-gray-300">ชนะ</th>
                    <th className="p-3 text-left border border-gray-300">เสมอ</th>
                    <th className="p-3 text-left border border-gray-300">แพ้</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { price: '-0.25 (ต่อ 0/0.5)', win: 'ได้เต็ม', draw: 'ได้ครึ่ง เสียครึ่ง', lose: 'เสียเต็ม' },
                    { price: '-0.75 (ต่อ 0.5/1)', win: 'ได้เต็ม', draw: 'เสียครึ่ง', lose: 'เสียเต็ม' },
                    { price: '-1.25 (ต่อ 1/1.5)', win: 'ได้เต็ม (ต้องชนะ 2+)', draw: 'เสียเต็ม', lose: 'เสียเต็ม' },
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="p-3 border border-gray-200 font-medium">{row.price}</td>
                      <td className="p-3 border border-gray-200 text-green-700">{row.win}</td>
                      <td className="p-3 border border-gray-200 text-yellow-700">{row.draw}</td>
                      <td className="p-3 border border-gray-200 text-red-700">{row.lose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2>วิธีอ่านราคา Over/Under (OU)</h2>
            <p className="mt-3">
              Over/Under หรือสูง/ต่ำ คือการทายจำนวนประตูรวมของสองทีม เส้นยอดนิยมคือ 2.5, 3.0 และ 3.5
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm border-collapse border border-gray-200">
                <caption className="sr-only">ตัวอย่างผล Over/Under แต่ละเส้น</caption>
                <thead className="bg-brand text-white">
                  <tr>
                    <th className="p-3 text-left border border-gray-300">เส้น</th>
                    <th className="p-3 text-left border border-gray-300">Over ชนะเมื่อ</th>
                    <th className="p-3 text-left border border-gray-300">คืนทุน</th>
                    <th className="p-3 text-left border border-gray-300">Under ชนะเมื่อ</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { line: '2.5', overWin: '3+ ประตู', refund: '-', underWin: '0-2 ประตู' },
                    { line: '3.0', overWin: '4+ ประตู', refund: '3 ประตูพอดี', underWin: '0-2 ประตู' },
                    { line: '3.5', overWin: '4+ ประตู', refund: '-', underWin: '0-3 ประตู' },
                    { line: '2.75 (2.5/3)', overWin: '4+ ได้เต็ม, 3 ได้ครึ่ง', refund: '-', underWin: '2- ได้เต็ม, 3 ได้ครึ่ง' },
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="p-3 border border-gray-200 font-medium">{row.line}</td>
                      <td className="p-3 border border-gray-200 text-green-700">{row.overWin}</td>
                      <td className="p-3 border border-gray-200 text-yellow-700">{row.refund}</td>
                      <td className="p-3 border border-gray-200 text-blue-700">{row.underWin}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2>วิธีอ่านราคา 1X2</h2>
            <p className="mt-3">
              1X2 เป็นรูปแบบที่เข้าใจง่ายที่สุด มี 3 ทางเลือก และอัตราต่อรองสะท้อนโอกาสของแต่ละผล
            </p>
            <div className="mt-4 p-4 border border-gray-200 rounded-lg bg-gray-50">
              <p className="font-semibold text-gray-900 mb-3">ตัวอย่าง: แมนซิตี้ vs เชลซี</p>
              <div className="grid grid-cols-3 gap-3 text-center">
                {[
                  { label: '1 (แมนซิตี้ชนะ)', odds: '1.65', prob: '60%' },
                  { label: 'X (เสมอ)', odds: '3.80', prob: '26%' },
                  { label: '2 (เชลซีชนะ)', odds: '5.50', prob: '18%' },
                ].map((item) => (
                  <div key={item.label} className="p-3 bg-white border border-gray-200 rounded">
                    <p className="text-xs text-gray-600">{item.label}</p>
                    <p className="text-xl font-bold text-brand">{item.odds}</p>
                    <p className="text-xs text-gray-500">โอกาส ~{item.prob}</p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-3">
                เดิมพัน 100 บาท ที่ 1 ถ้าถูกได้ 165 บาท (กำไร 65 บาท) ถ้าผิดเสีย 100 บาท
              </p>
            </div>
          </section>

          <section>
            <h2>ค่าน้ำ (Juice/Vig) คืออะไรและส่งผลอย่างไร</h2>
            <p className="mt-3">
              ค่าน้ำคือกำไรของเว็บแทงบอล คำนวณจากผลรวมของโอกาสทั้งสองฝั่งที่เว็บกำหนด
            </p>
            <div className="mt-4 p-4 bg-brand-light border border-blue-200 rounded-lg">
              <p className="font-semibold text-gray-900 mb-2">วิธีคำนวณค่าน้ำ</p>
              <p className="text-sm text-gray-700">
                สมมติราคา AH: ทีม A = 1.90 และทีม B = 1.90
              </p>
              <p className="text-sm text-gray-700 mt-1">
                ค่าน้ำรวม = (1/1.90 + 1/1.90) x 100 = (52.6% + 52.6%) = 105.2%
              </p>
              <p className="text-sm text-gray-700 mt-1">
                ค่าน้ำ = 105.2% - 100% = <strong>5.2%</strong> (เว็บได้กำไร 5.2%)
              </p>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                { range: 'ค่าน้ำ 1-3%', rating: 'ดีมาก', color: 'bg-green-100 text-green-800 border-green-300' },
                { range: 'ค่าน้ำ 4-6%', rating: 'ปกติ', color: 'bg-yellow-100 text-yellow-800 border-yellow-300' },
                { range: 'ค่าน้ำ 7%+', rating: 'แพงเกินไป', color: 'bg-red-100 text-red-800 border-red-300' },
              ].map((item) => (
                <div key={item.range} className={`p-3 border rounded-lg text-center ${item.color}`}>
                  <p className="font-bold text-sm">{item.range}</p>
                  <p className="text-sm">{item.rating}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>วิธีคำนวณกำไร-ขาดทุนจากราคาบอล</h2>
            <p className="mt-3">สูตรพื้นฐานที่ต้องรู้</p>
            <div className="mt-4 space-y-4">
              {[
                {
                  title: 'ถ้าถูก: กำไรสุทธิ = เงินเดิมพัน x (อัตราต่อรอง - 1)',
                  example: 'เดิมพัน 200 บาท ที่ราคา 1.85 → กำไร = 200 x (1.85 - 1) = 170 บาท',
                },
                {
                  title: 'ถ้าผิด: ขาดทุน = จำนวนเงินเดิมพันทั้งหมด',
                  example: 'เดิมพัน 200 บาท → ขาดทุน 200 บาท เต็มจำนวน',
                },
                {
                  title: 'อัตราถูกที่ต้องการเพื่อเสมอทุน = 1 / อัตราต่อรอง',
                  example: 'ราคา 1.90 → ต้องถูก 1/1.90 = 52.6% จึงจะเสมอทุน',
                },
              ].map((item) => (
                <div key={item.title} className="p-4 border border-gray-200 rounded-lg">
                  <p className="font-semibold text-gray-900 text-sm">{item.title}</p>
                  <p className="text-sm text-brand mt-1">{item.example}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>เรียนรู้เพิ่มเติม</h2>
            <p className="mt-3">
              เมื่ออ่านราคาบอลได้แล้ว ขั้นตอนต่อไปคือ{' '}
              <Link href="/tang-ball-online" className="text-brand underline font-medium">
                เรียนรู้วิธีแทงบอลออนไลน์
              </Link>{' '}
              และทำความเข้าใจ{' '}
              <Link href="/parlay-คืออะไร" className="text-brand underline font-medium">
                Parlay คืออะไร
              </Link>{' '}
              ซึ่งเป็นการนำราคาหลายคู่มารวมกัน
            </p>
          </section>
        </div>

        <FAQSection items={faqs} />
        <InternalLinks currentHref="/วิธีอ่านราคาบอล" />
      </article>
    </>
  )
}
