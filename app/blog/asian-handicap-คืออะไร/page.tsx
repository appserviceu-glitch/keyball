import type { Metadata } from 'next'
import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import Breadcrumb from '@/components/Breadcrumb'
import FAQSection from '@/components/FAQSection'
import AuthorBio from '@/components/AuthorBio'
import InternalLinks from '@/components/InternalLinks'
import { articleSchema, faqSchema, breadcrumbSchema } from '@/lib/schema'
import { SITE_URL, SITE_NAME, BLOG_POSTS, pageAlternates } from '@/lib/constants'

const { datePublished: DATE_PUBLISHED, dateModified: DATE_MODIFIED } = BLOG_POSTS.find((p) => p.slug === 'asian-handicap-คืออะไร')!
const PAGE_URL = `${SITE_URL}/blog/asian-handicap-คืออะไร`

export const metadata: Metadata = {
  title: 'Asian Handicap คืออะไร ทำความเข้าใจการต่อรองราคาแบบเอเชียฉบับสมบูรณ์ 2026',
  description: 'อธิบาย Asian Handicap ทุกประเภท ลูกเดียว ลูกครึ่ง ครึ่งลูก พร้อมตัวอย่างการคำนวณกำไร ข้อดีเทียบ 1X2 และกลยุทธ์การใช้',
  alternates: pageAlternates(PAGE_URL),
  openGraph: {
    title: `Asian Handicap คืออะไร ทำความเข้าใจฉบับสมบูรณ์ | ${SITE_NAME}`,
    description: 'คู่มือ Asian Handicap ครบทุกประเภท พร้อมตัวอย่างจริงและวิธีคำนวณกำไร',
    type: 'article',
    url: PAGE_URL,
    locale: 'th_TH',
  },
}

const faqs = [
  {
    question: 'Asian Handicap ต่างจาก 1X2 อย่างไร?',
    answer: 'Asian Handicap ตัดตัวเลือก "เสมอ" ออก ทำให้มีแค่ 2 ผลลัพธ์ (ชนะหรือแพ้) อัตราต่อรองจึงใกล้ 2.0 เสมอ และตลาดมีประสิทธิภาพสูงกว่า 1X2 ซึ่งมี 3 ผลลัพธ์และค่าน้ำสูงกว่า',
  },
  {
    question: 'ราคา -0.25 (ลูกครึ่ง) หมายความว่าอะไร?',
    answer: 'ราคา -0.25 คือการแบ่งเดิมพันครึ่งหนึ่งไปที่ -0 (เสมอคืนทุน) และอีกครึ่งที่ -0.5 (ต้องชนะ) ดังนั้นถ้าทีมเต็งชนะ = ได้เต็ม, ถ้าเสมอ = ได้ครึ่งเสียครึ่ง, ถ้าแพ้ = เสียเต็ม',
  },
  {
    question: 'ทำไม Asian Handicap ถึงนิยมในเอเชียมากกว่ายุโรป?',
    answer: 'เพราะ Asian Handicap ลดค่าน้ำให้ต่ำกว่า 1X2 (ค่าน้ำ ~2-5% vs ~8-12%) ทำให้คุ้มค่ากว่าสำหรับนักเดิมพันระยะยาว และการตัดผล "เสมอ" ออกทำให้โอกาสถูกสูงกว่า 1X2 ในแต่ละบิล',
  },
  {
    question: 'ราคา Asian Handicap เคลื่อนไหวแปลว่าอะไร?',
    answer: 'การเคลื่อนไหวของราคา (Line Movement) บอกทิศทางของเงินในตลาด ถ้าราคาทีม A ลดลง (เช่นจาก -0.5 เป็น -1) แสดงว่ามีเงินไหลเข้าทีม A มาก ซึ่งมักเกิดจาก sharp money หรือข่าวสำคัญที่ตลาดยังไม่ได้ price in',
  },
]

const breadcrumbs = [
  { name: 'แทงบอล', url: SITE_URL },
  { name: 'บทความ', url: `${SITE_URL}/blog` },
  { name: 'Asian Handicap คืออะไร', url: PAGE_URL },
]

export default function AsianHandicapPost() {
  const schemas = [
    articleSchema({
      headline: 'Asian Handicap คืออะไร ทำความเข้าใจการต่อรองราคาแบบเอเชียฉบับสมบูรณ์ 2026',
      description: 'อธิบาย Asian Handicap ทุกประเภท พร้อมตัวอย่างการคำนวณและกลยุทธ์',
      url: PAGE_URL,
      datePublished: DATE_PUBLISHED,
      dateModified: DATE_MODIFIED,
      image: `${PAGE_URL}/opengraph-image`,
    }),
    faqSchema(faqs),
    breadcrumbSchema(breadcrumbs),
  ]

  return (
    <>
      <JsonLd data={schemas} />
      <Breadcrumb items={breadcrumbs} />
      <article>
        <h1>Asian Handicap คืออะไร ทำความเข้าใจการต่อรองราคาแบบเอเชียฉบับสมบูรณ์ 2026</h1>
        <p className="text-lg text-gray-600 mt-3 mb-6">
          <strong>Asian Handicap</strong> หรือที่คนไทยเรียกว่า "การต่อรองราคาแบบเอเชีย" คือรูปแบบการเดิมพันฟุตบอลที่ได้รับความนิยมสูงสุดในภูมิภาค
          เหตุผลหลักคือค่าน้ำต่ำกว่าและมีประสิทธิภาพสูงกว่า 1X2
        </p>
        <AuthorBio datePublished={DATE_PUBLISHED} dateModified={DATE_MODIFIED} />

        <div className="mt-10 space-y-10">
          <section>
            <h2>หลักการพื้นฐาน: ทำไมต้องมี Handicap?</h2>
            <p className="mt-3">
              เมื่อทีมสองทีมมีความสามารถต่างกันมาก เว็บแทงบอลจะ "ให้ต่อ" (handicap) กับทีมอ่อนกว่า
              เพื่อสร้างความสมดุลของโอกาสในแต่ละฝั่ง ทำให้ตลาดมีประสิทธิภาพและอัตราต่อรองใกล้ 2.0
            </p>
            <div className="mt-4 p-4 bg-brand-light border border-blue-200 rounded-lg text-sm text-gray-700">
              <p className="font-bold text-gray-900 mb-2">ตัวอย่าง: แมนซิตี้ (-1) vs วัตฟอร์ด</p>
              <p>แมนซิตี้ต้องชนะด้วยผลต่าง 2 ประตูขึ้นไป ถึงจะชนะการเดิมพันฝั่ง -1</p>
              <p className="mt-1">ถ้าชนะ 1-0 = แพ้ Handicap | ชนะ 2-0 = คืนทุน | ชนะ 3-0 = ชนะ Handicap</p>
            </div>
          </section>

          <section>
            <h2>ประเภท Asian Handicap ทั้งหมด</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm border-collapse border border-gray-200">
                <caption className="sr-only">ผลลัพธ์ Asian Handicap แต่ละประเภทเมื่อชนะ เสมอ หรือแพ้</caption>
                <thead className="bg-brand text-white">
                  <tr>
                    <th className="p-3 text-left border border-gray-300">ราคา</th>
                    <th className="p-3 text-left border border-gray-300">ชื่อ</th>
                    <th className="p-3 text-left border border-gray-300">ชนะ</th>
                    <th className="p-3 text-left border border-gray-300">เสมอ</th>
                    <th className="p-3 text-left border border-gray-300">แพ้</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { price: '0 (Level)', name: 'เสมอคืนทุน', win: 'ได้เต็ม', draw: 'คืนทุน', lose: 'เสียเต็ม' },
                    { price: '-0.25', name: 'ลูกครึ่ง (ต่อ)', win: 'ได้เต็ม', draw: 'ได้ครึ่ง', lose: 'เสียเต็ม' },
                    { price: '-0.5', name: 'ลูกเดียว', win: 'ได้เต็ม', draw: 'เสียเต็ม', lose: 'เสียเต็ม' },
                    { price: '-0.75', name: 'ลูกครึ่ง-ลูก', win: 'ได้เต็ม', draw: 'เสียเต็ม', lose: 'เสียเต็ม' },
                    { price: '-1', name: 'หนึ่งลูก', win: 'ได้เต็ม', draw: 'คืนทุน', lose: 'เสียเต็ม' },
                    { price: '-1.25', name: 'หนึ่งลูกครึ่ง', win: 'ได้เต็ม', draw: 'คืนทุน*', lose: 'เสียเต็ม' },
                    { price: '-1.5', name: 'หนึ่งลูกครึ่ง', win: 'ได้เต็ม', draw: 'เสียเต็ม', lose: 'เสียเต็ม' },
                    { price: '-2', name: 'สองลูก', win: 'ได้เต็ม', draw: 'คืนทุน', lose: 'เสียเต็ม' },
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="p-3 border border-gray-200 font-mono font-medium">{row.price}</td>
                      <td className="p-3 border border-gray-200">{row.name}</td>
                      <td className="p-3 border border-gray-200 text-green-700">{row.win}</td>
                      <td className="p-3 border border-gray-200 text-yellow-700">{row.draw}</td>
                      <td className="p-3 border border-gray-200 text-red-700">{row.lose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-2 text-xs text-gray-500">* -1.25 เสมอ: ครึ่งหนึ่งของเดิมพันคืนทุน อีกครึ่งแพ้</p>
            </div>
          </section>

          <section>
            <h2>วิธีคำนวณกำไร Asian Handicap</h2>
            <p className="mt-3">การคำนวณตรงไปตรงมา: กำไร = เงินเดิมพัน × (ราคา - 1)</p>
            <div className="mt-4 space-y-3">
              {[
                { case: 'แทง 1,000 บาท ราคา 1.90 และชนะ', calc: '1,000 × (1.90 - 1) = 900 บาท (รับรวม 1,900 บาท)', result: 'กำไร +900' },
                { case: 'แทง 1,000 บาท ราคา -0.25 เสมอ', calc: 'เดิมพันถูกแบ่ง 500 บาทที่ -0 (คืนทุน) + 500 บาทที่ -0.5 (แพ้)', result: 'ขาดทุน -250' },
                { case: 'แทง 1,000 บาท ราคา -1 และชนะ 1-0', calc: 'ชนะด้วย margin = 1 = เสมอ AH → คืนทุน 1,000 บาท', result: 'คืนทุน ±0' },
              ].map((item, i) => (
                <div key={i} className="p-4 border border-gray-200 rounded-lg">
                  <p className="font-semibold text-gray-900 text-sm">{item.case}</p>
                  <p className="text-sm text-gray-600 mt-1">{item.calc}</p>
                  <p className={`text-sm font-bold mt-1 ${item.result.startsWith('กำไร') ? 'text-green-700' : item.result.startsWith('คืน') ? 'text-yellow-700' : 'text-red-700'}`}>
                    {item.result}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>Asian Handicap vs 1X2 เลือกอะไรดีกว่า?</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm border-collapse border border-gray-200">
                <thead className="bg-brand text-white">
                  <tr>
                    <th className="p-3 text-left border border-gray-300">ปัจจัย</th>
                    <th className="p-3 text-left border border-gray-300">Asian Handicap</th>
                    <th className="p-3 text-left border border-gray-300">1X2</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { factor: 'ค่าน้ำ', ah: '2-5%', ftx: '8-15%' },
                    { factor: 'จำนวนผลลัพธ์', ah: '2 (บางครั้งคืนทุน)', ftx: '3' },
                    { factor: 'ความซับซ้อน', ah: 'ปานกลาง', ftx: 'ต่ำ' },
                    { factor: 'เหมาะกับ', ah: 'นักเดิมพันที่ต้องการ edge ระยะยาว', ftx: 'มือใหม่ที่เพิ่งเริ่ม' },
                    { factor: 'อัตราต่อรองทั่วไป', ah: '~1.85-1.95', ftx: 'แปรผันตามโอกาส' },
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="p-3 border border-gray-200 font-medium">{row.factor}</td>
                      <td className="p-3 border border-gray-200 text-green-700">{row.ah}</td>
                      <td className="p-3 border border-gray-200 text-gray-600">{row.ftx}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2>กลยุทธ์การใช้ Asian Handicap ให้ได้ผล</h2>
            <ul className="mt-4 space-y-3">
              {[
                'เลือกราคาที่ตลาดมี "ข้อผิดพลาด" - เช่น ทีมที่มี xG สูงแต่ตลาดยังให้ราคาเท่าเดิม',
                'ระวัง Half-ball (-0.25, -0.75) ในเกมที่มีแนวโน้มเสมอสูง เพราะผลเสมอทำให้ได้แค่ครึ่ง',
                'ดู Line Movement ก่อนตัดสินใจ ราคาที่เคลื่อนไหวตรงข้ามเงินสาธารณะมักมี Value',
                'ใช้ Level Ball (0) เมื่อทีมมีความสามารถใกล้เคียงกัน เพื่อป้องกัน variance จากผลเสมอ',
              ].map((tip, i) => (
                <li key={i} className="flex gap-3 items-start">
                  <span className="mt-0.5 w-6 h-6 rounded-full bg-brand text-white text-xs font-bold flex items-center justify-center flex-shrink-0">{i + 1}</span>
                  <span className="text-gray-700 text-sm">{tip}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-gray-600">
              อ่านเพิ่มเติม:{' '}
              <Link href="/วิธีอ่านราคาบอล" className="text-brand underline font-medium">วิธีอ่านราคาบอลทุกประเภท</Link>{' '}
              และ{' '}
              <Link href="/blog/เทคนิคแทงบอล" className="text-brand underline font-medium">เทคนิคแทงบอลที่ได้กำไรจริง</Link>
            </p>
          </section>
        </div>

        <FAQSection items={faqs} />
        <InternalLinks />
      </article>
    </>
  )
}
