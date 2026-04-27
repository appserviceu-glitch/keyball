import type { Metadata } from 'next'
import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import Breadcrumb from '@/components/Breadcrumb'
import FAQSection from '@/components/FAQSection'
import AuthorBio from '@/components/AuthorBio'
import InternalLinks from '@/components/InternalLinks'
import { articleSchema, faqSchema, breadcrumbSchema } from '@/lib/schema'
import { SITE_URL, SITE_NAME, BLOG_POSTS, pageAlternates } from '@/lib/constants'

const { datePublished: DATE_PUBLISHED, dateModified: DATE_MODIFIED } = BLOG_POSTS.find((p) => p.slug === 'วิธีเลือกเว็บแทงบอล')!
const PAGE_URL = `${SITE_URL}/blog/วิธีเลือกเว็บแทงบอล`

export const metadata: Metadata = {
  title: 'วิธีเลือกเว็บแทงบอล เกณฑ์ที่ต้องตรวจสอบก่อนสมัคร 2026',
  description: 'เกณฑ์เลือกเว็บแทงบอลที่น่าเชื่อถือ ตรวจสอบใบอนุญาต ค่าน้ำ ระบบฝากถอน ความปลอดภัย และ red flags ที่ต้องระวัง',
  alternates: pageAlternates(PAGE_URL),
  openGraph: {
    title: `วิธีเลือกเว็บแทงบอล เกณฑ์ก่อนสมัคร | ${SITE_NAME}`,
    description: 'เกณฑ์ตรวจสอบเว็บแทงบอลที่น่าเชื่อถือ ใบอนุญาต ค่าน้ำ และ red flags ที่ต้องรู้',
    type: 'article',
    url: PAGE_URL,
    locale: 'th_TH',
  },
}

const faqs = [
  {
    question: 'เว็บแทงบอลที่ดีต้องมีใบอนุญาตจากที่ไหน?',
    answer: 'หน่วยงานกำกับดูแลที่ได้รับการยอมรับสากล เช่น Malta Gaming Authority (MGA), UK Gambling Commission (UKGC), Curacao eGaming หรือ Isle of Man Gambling Supervision Commission ใบอนุญาตเหล่านี้บังคับให้เว็บแยกเงินผู้เล่นออกจากเงินดำเนินการ',
  },
  {
    question: 'ค่าน้ำที่ดีควรอยู่ที่เท่าไหร่?',
    answer: 'สำหรับ Asian Handicap ค่าน้ำที่ดีควรต่ำกว่า 5% หมายถึงอัตราต่อรองทั้งสองฝั่งรวมกันให้ implied probability ไม่เกิน 105% เว็บชั้นนำมักอยู่ที่ 2-4% เว็บเอเย่นต์ไทยทั่วไปอยู่ที่ 7-12%',
  },
  {
    question: 'ต้องทดสอบระบบถอนเงินอย่างไร?',
    answer: 'ก่อนฝากเงินจำนวนมาก ให้ทดสอบถอนเงินจำนวนน้อย (เช่น 500-1,000 บาท) ดูว่าเร็วแค่ไหน มีข้ออ้างหรือไม่ และช่องทางติดต่อตอบสนองดีไหม เว็บที่ดีถอนได้ภายใน 24 ชั่วโมง',
  },
  {
    question: 'โบนัสเว็บแทงบอลน่าเชื่อถือได้ไหม?',
    answer: 'โบนัสไม่ใช่ตัวบ่งชี้ความน่าเชื่อถือ แต่ต้องอ่านเงื่อนไขก่อน โดยเฉพาะ turnover requirement (ต้องแทงกี่เท่าก่อนถอน) โบนัสที่ต้อง turnover เกิน 10 เท่าควรระวัง',
  },
]

const breadcrumbs = [
  { name: 'แทงบอล', url: SITE_URL },
  { name: 'บทความ', url: `${SITE_URL}/blog` },
  { name: 'วิธีเลือกเว็บแทงบอล', url: PAGE_URL },
]

export default function ChooseSitePost() {
  const schemas = [
    articleSchema({
      headline: 'วิธีเลือกเว็บแทงบอล เกณฑ์ที่ต้องตรวจสอบก่อนสมัคร 2026',
      description: 'เกณฑ์เลือกเว็บแทงบอลที่น่าเชื่อถือ ใบอนุญาต ค่าน้ำ ระบบฝากถอน และ red flags',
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
        <h1>วิธีเลือกเว็บแทงบอล เกณฑ์ที่ต้องตรวจสอบก่อนสมัคร 2026</h1>
        <p className="text-lg text-gray-600 mt-3 mb-6">
          การเลือก<strong>เว็บแทงบอล</strong>ที่ผิดอาจทำให้เสียเงินได้โดยไม่เกี่ยวกับการวิเคราะห์บอลเลย
          บทความนี้รวบรวมเกณฑ์ที่ใช้ตรวจสอบจริงก่อนฝากเงินทุกครั้ง
        </p>
        <AuthorBio datePublished={DATE_PUBLISHED} dateModified={DATE_MODIFIED} />

        <div className="mt-10 space-y-10">
          <section>
            <h2>เกณฑ์ที่ 1: ใบอนุญาตและการกำกับดูแล</h2>
            <p className="mt-3">
              ใบอนุญาตจากหน่วยงานที่ได้รับการยอมรับคือสิ่งแรกที่ต้องตรวจสอบ
              เว็บที่ได้รับอนุญาตถูกบังคับให้แยกเงินผู้เล่น มีระบบตรวจสอบ และต้องปฏิบัติตามมาตรฐาน
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                { org: 'Malta Gaming Authority (MGA)', level: 'สูงมาก', note: 'มาตรฐานสูงสุด ตรวจสอบได้จากเว็บ MGA' },
                { org: 'UK Gambling Commission (UKGC)', level: 'สูงมาก', note: 'เข้มงวดที่สุด ใช้ได้เฉพาะผู้เล่น UK' },
                { org: 'Curacao eGaming', level: 'ปานกลาง', note: 'พบบ่อยในเอเชีย ตรวจสอบเลขใบอนุญาต' },
                { org: 'Isle of Man GSC', level: 'สูง', note: 'น่าเชื่อถือ พบในเว็บใหญ่ระดับโลก' },
              ].map((item) => (
                <div key={item.org} className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                  <p className="font-semibold text-gray-900 text-sm">{item.org}</p>
                  <p className="text-xs text-brand mt-0.5">ระดับ: {item.level}</p>
                  <p className="text-xs text-gray-600 mt-1">{item.note}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>เกณฑ์ที่ 2: ค่าน้ำ (Juice/Vig)</h2>
            <p className="mt-3">
              ค่าน้ำส่งผลโดยตรงต่อกำไรระยะยาว เว็บที่ค่าน้ำสูงแม้แต่ 3% ต่างกัน
              หมายถึงคุณต้องแทงถูกมากขึ้นอีก 1-2% ทุกบิลเพื่อเสมอทุน
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm border-collapse border border-gray-200">
                <thead className="bg-brand text-white">
                  <tr>
                    <th className="p-3 text-left border border-gray-300">ประเภทเว็บ</th>
                    <th className="p-3 text-left border border-gray-300">ค่าน้ำ AH ทั่วไป</th>
                    <th className="p-3 text-left border border-gray-300">Win rate ที่ต้องการเพื่อเสมอทุน</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { type: 'เว็บตรงระดับโลก', juice: '2-3%', rate: '51-51.5%' },
                    { type: 'เว็บตรงมาตรฐาน', juice: '4-5%', rate: '52-52.5%' },
                    { type: 'เว็บเอเย่นต์ไทย', juice: '7-10%', rate: '53.5-55%' },
                    { type: 'เว็บค่าน้ำสูง', juice: '12%+', rate: '56%+' },
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="p-3 border border-gray-200 font-medium">{row.type}</td>
                      <td className="p-3 border border-gray-200">{row.juice}</td>
                      <td className="p-3 border border-gray-200">{row.rate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2>เกณฑ์ที่ 3: ระบบฝากและถอนเงิน</h2>
            <p className="mt-3">ระบบฝากถอนคือสิ่งที่สะท้อนความจริงของเว็บได้ดีที่สุด</p>
            <div className="mt-4 space-y-3">
              {[
                { check: 'เวลาถอน', good: 'ภายใน 24 ชั่วโมง', bad: 'มีข้ออ้างล่าช้าหรือต้องแทงเพิ่มก่อนถอน' },
                { check: 'ช่องทางฝาก', good: 'โอนธนาคาร, PromptPay, Crypto', bad: 'รับแค่ช่องทางเดียวโดยไม่มีทางเลือก' },
                { check: 'ขั้นต่ำถอน', good: 'ต่ำกว่า 500 บาท', bad: 'ขั้นต่ำถอนสูงกว่า 2,000 บาท' },
                { check: 'ประวัติการจ่าย', good: 'รีวิวจริงในฟอรัม Pantip, Reddit', bad: 'ไม่มีรีวิวหรือมีแต่รีวิวบวกล้วน' },
              ].map((item) => (
                <div key={item.check} className="p-4 border border-gray-200 rounded-lg">
                  <p className="font-semibold text-gray-900 text-sm mb-2">{item.check}</p>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="bg-green-50 p-2 rounded"><span className="text-green-700 font-medium">ดี:</span> {item.good}</div>
                    <div className="bg-red-50 p-2 rounded"><span className="text-red-700 font-medium">ระวัง:</span> {item.bad}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>Red Flags ที่ต้องระวัง</h2>
            <ul className="mt-4 space-y-3">
              {[
                'ไม่มีใบอนุญาตหรือแสดงใบอนุญาตปลอม - เว็บประเภทนี้ไม่มีภาระผูกพันทางกฎหมายใด ๆ',
                'โบนัส "เกินจริง" เช่น โบนัส 200% ไม่มีเงื่อนไข - มักเป็นกับดักล็อกเงิน',
                'ไม่มีช่องทางติดต่อที่ชัดเจน หรือ support ตอบช้าเกิน 24 ชั่วโมง',
                'บังคับให้ส่งเอกสาร KYC หลังจากชนะเงินมาก แต่ไม่เคยขอก่อนหน้า',
                'เว็บอายุน้อยกว่า 2 ปี ไม่มีประวัติการจ่ายที่ยาวนานพอ',
                'Odds แตกต่างจากตลาดมากเกินไป อาจเป็นการล่อให้เดิมพัน',
              ].map((flag, i) => (
                <li key={i} className="flex gap-3 items-start">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-red-100 text-red-600 text-xs font-bold flex items-center justify-center flex-shrink-0">!</span>
                  <span className="text-gray-700 text-sm">{flag}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2>วิธีทดสอบเว็บก่อนฝากเงินจริง</h2>
            <ol className="mt-4 space-y-3">
              {[
                'ค้นหาชื่อเว็บ + "รีวิว" หรือ "scam" ใน Google, Pantip, Reddit r/sportsbook',
                'ทดสอบฝากเงินขั้นต่ำ (300-500 บาท) แทง 1-2 บิล แล้วถอนทันที',
                'ตรวจสอบว่าเว็บสามารถถอนได้จริงก่อนฝากเพิ่ม',
                'อ่านเงื่อนไขโบนัสและ turnover requirement ให้ครบก่อนรับ',
              ].map((step, i) => (
                <li key={i} className="flex gap-3 items-start">
                  <span className="w-7 h-7 rounded-full bg-brand text-white font-bold text-sm flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                  <span className="text-gray-700 text-sm mt-1">{step}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-gray-600">
              อ่านเพิ่มเติม:{' '}
              <Link href="/web-tang-ball" className="text-brand underline font-medium">เว็บแทงบอลที่ดี เกณฑ์การเลือก</Link>{' '}
              และ{' '}
              <Link href="/tang-ball-min-10" className="text-brand underline font-medium">เว็บแทงบอลขั้นต่ำ 10 บาท</Link>
            </p>
          </section>
        </div>

        <FAQSection items={faqs} />
        <InternalLinks />
      </article>
    </>
  )
}
