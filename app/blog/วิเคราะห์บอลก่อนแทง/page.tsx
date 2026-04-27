import type { Metadata } from 'next'
import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import Breadcrumb from '@/components/Breadcrumb'
import FAQSection from '@/components/FAQSection'
import AuthorBio from '@/components/AuthorBio'
import InternalLinks from '@/components/InternalLinks'
import { articleSchema, faqSchema, breadcrumbSchema } from '@/lib/schema'
import { SITE_URL, SITE_NAME, BLOG_POSTS, pageAlternates } from '@/lib/constants'

const { datePublished: DATE_PUBLISHED, dateModified: DATE_MODIFIED } = BLOG_POSTS.find((p) => p.slug === 'วิเคราะห์บอลก่อนแทง')!
const PAGE_URL = `${SITE_URL}/blog/วิเคราะห์บอลก่อนแทง`

export const metadata: Metadata = {
  title: 'วิธีวิเคราะห์บอลก่อนแทง ปัจจัยที่มืออาชีพดู 2026',
  description: 'ขั้นตอนการวิเคราะห์บอลแบบมืออาชีพ ดูฟอร์มทีม Head-to-Head ผู้บาดเจ็บ แรงจูงใจ และตัวชี้วัด xG ก่อนตัดสินใจแทง',
  alternates: pageAlternates(PAGE_URL),
  openGraph: {
    title: `วิธีวิเคราะห์บอลก่อนแทง ปัจจัยที่มืออาชีพดู | ${SITE_NAME}`,
    description: 'เรียนรู้ขั้นตอนวิเคราะห์บอลก่อนแทงอย่างละเอียด ทุกปัจจัยที่ส่งผลต่อผลการแข่งขัน',
    type: 'article',
    url: PAGE_URL,
    locale: 'th_TH',
  },
}

const faqs = [
  {
    question: 'ควรวิเคราะห์บอลกี่ชั่วโมงก่อนเกม?',
    answer: 'ควรวิเคราะห์เบื้องต้น 1-2 วันก่อนเกม เพื่อให้มีเวลาหาข้อมูล H2H และฟอร์ม แต่ต้องรอยืนยัน lineup จริงในวันแข่ง (มักประกาศ 1-2 ชั่วโมงก่อนเตะ) ก่อนตัดสินใจสุดท้าย',
  },
  {
    question: 'ถ้าทีมอยู่ในฟอร์มดีแต่ H2H แย่ ควรเชื่ออะไร?',
    answer: 'ให้น้ำหนักฟอร์มปัจจุบันมากกว่า H2H เก่ากว่า 2 ปี เพราะ roster และโค้ชอาจเปลี่ยนไปมาก อย่างไรก็ตาม H2H ที่เกิดซ้ำแม้ทีมเปลี่ยนนักเตะ อาจบ่งชี้ถึงปัจจัยทางจิตวิทยาหรือสไตล์เกมที่ match กัน',
  },
  {
    question: 'ควรดูผลอย่างเดียวหรือดูสถิติในเกมด้วย?',
    answer: 'ดูทั้งสองอย่าง ผลชนะ-แพ้อาจไม่สะท้อนคุณภาพจริง เช่น ชนะ 1-0 จาก 1 โอกาสสุดท้าย แต่สถิติ xG แพ้ 0.3 vs 2.1 แสดงว่าจริง ๆ เล่นได้ด้อยกว่า การดูสถิติ shots, possession, xG ให้ภาพที่ถูกต้องกว่า',
  },
  {
    question: 'บาดเจ็บของผู้เล่นคนไหนที่ส่งผลมากที่สุด?',
    answer: 'โดยทั่วไป: กองหน้าหลัก (ผลต่อประตูทำ), กองกลางตัวจ่าย (ผลต่อโอกาสสร้าง), ผู้รักษาประตู (ผลต่อความมั่นคงแถวหลัง) และกองหลังแกนหลักที่ขาดมักส่งผลมากที่สุดต่อเส้น Over/Under',
  },
]

const breadcrumbs = [
  { name: 'แทงบอล', url: SITE_URL },
  { name: 'บทความ', url: `${SITE_URL}/blog` },
  { name: 'วิเคราะห์บอลก่อนแทง', url: PAGE_URL },
]

export default function AnalysisPost() {
  const schemas = [
    articleSchema({
      headline: 'วิธีวิเคราะห์บอลก่อนแทง ปัจจัยที่มืออาชีพดู 2026',
      description: 'ขั้นตอนการวิเคราะห์บอลแบบมืออาชีพ ฟอร์มทีม H2H บาดเจ็บ แรงจูงใจ และ xG',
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
        <h1>วิธีวิเคราะห์บอลก่อนแทง ปัจจัยที่มืออาชีพดู 2026</h1>
        <p className="text-lg text-gray-600 mt-3 mb-6">
          การ<strong>วิเคราะห์บอล</strong>อย่างเป็นระบบก่อนแทงทุกครั้งคือความแตกต่างระหว่างการพนันและการลงทุน
          บทความนี้แสดงขั้นตอนที่นักวิเคราะห์มืออาชีพใช้จริง
        </p>
        <AuthorBio datePublished={DATE_PUBLISHED} dateModified={DATE_MODIFIED} />

        <div className="mt-10 space-y-10">
          <section>
            <h2>ขั้นตอน 1: กำหนดตลาดก่อนวิเคราะห์</h2>
            <p className="mt-3">
              ก่อนเริ่มวิเคราะห์ ให้ตัดสินใจว่าจะแทงตลาดอะไร เพราะแต่ละตลาดต้องการข้อมูลที่แตกต่างกัน
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                { market: 'Asian Handicap', focus: 'ฟอร์มรวม ความแข็งแกร่งทั้งสองทีม บาดเจ็บตัวหลัก' },
                { market: 'Over/Under', focus: 'สถิติประตู xG ของแต่ละทีม สไตล์การเล่น' },
                { market: '1X2', focus: 'ฟอร์มเหย้า/เยือน H2H แรงจูงใจ' },
              ].map((item) => (
                <div key={item.market} className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                  <h3 className="font-bold text-brand text-sm">{item.market}</h3>
                  <p className="text-xs text-gray-600 mt-1">โฟกัส: {item.focus}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>ขั้นตอน 2: วิเคราะห์ฟอร์มล่าสุด</h2>
            <p className="mt-3">ดูผลล่าสุด 5 เกมของแต่ละทีม รวมถึงสถิติเชิงลึก</p>
            <div className="mt-4 space-y-3">
              {[
                { label: 'ผล W-D-L', detail: 'จำนวนชนะ เสมอ แพ้ใน 5 เกมล่าสุด และรูปแบบ เช่น W-W-D-L-W' },
                { label: 'ประตูทำและเสีย', detail: 'ค่าเฉลี่ยประตูทำ/เกม และเสีย/เกม สำหรับตลาด Over/Under' },
                { label: 'Clean Sheet', detail: 'จำนวนเกมที่ไม่เสียประตู บ่งชี้ความแข็งแกร่งของแถวหลัง' },
                { label: 'xG ล่าสุด', detail: 'Expected Goals ใน 5 เกมล่าสุด ทีมที่ xG สูงแต่ทำได้น้อยอาจกำลังจะระเบิด' },
              ].map((item) => (
                <div key={item.label} className="flex gap-3 items-start p-3 border border-gray-200 rounded-lg">
                  <span className="text-brand font-bold text-sm flex-shrink-0">{item.label}:</span>
                  <span className="text-sm text-gray-600">{item.detail}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>ขั้นตอน 3: ตรวจสอบ Head-to-Head</h2>
            <p className="mt-3">
              H2H ให้ข้อมูลเกี่ยวกับรูปแบบที่อาจซ้ำ แต่ต้องดูบริบทด้วย
            </p>
            <ul className="mt-4 space-y-2 text-sm text-gray-700">
              {[
                'ดูผล H2H ย้อนหลัง 5-10 ครั้ง โดยเฉพาะในสนามเดียวกัน',
                'ดูจำนวนประตูเฉลี่ยใน H2H เพื่อประกอบการตัดสิน Over/Under',
                'H2H เก่ากว่า 5 ปีให้น้ำหนักน้อยลง เนื่องจาก roster และโค้ชเปลี่ยน',
                'หาก H2H มีผลต่างชัดเจนเสมอ (เช่น ทีม A ชนะ 7/10 ครั้ง) นั้นมีนัยสำคัญ',
              ].map((point, i) => (
                <li key={i} className="flex gap-2 items-start">
                  <span className="text-brand mt-1">-</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2>ขั้นตอน 4: ตรวจข่าวและ Lineup</h2>
            <p className="mt-3">ข่าวสดในช่วง 24-48 ชั่วโมงก่อนเกมอาจเปลี่ยนการวิเคราะห์ทั้งหมด</p>
            <div className="mt-4 space-y-3">
              {[
                { item: 'รายชื่อผู้บาดเจ็บ', source: 'เว็บอย่าง BBC Sport, Goal.com, Transfermarkt' },
                { item: 'ผู้เล่นแขวนบัตร', source: 'ตรวจสอบใบเหลืองสะสมจากตารางการแข่งขัน' },
                { item: 'Lineup ที่คาดการณ์', source: 'บัญชีโซเชียลของสโมสรและนักข่าวคลับ' },
                { item: 'แถลงการณ์โค้ช', source: 'Press conference ก่อนเกม 1 วัน' },
              ].map((item) => (
                <div key={item.item} className="flex gap-3 items-start p-3 border border-gray-200 rounded-lg bg-gray-50">
                  <span className="font-semibold text-gray-900 text-sm flex-shrink-0">{item.item}:</span>
                  <span className="text-sm text-gray-600">{item.source}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>ขั้นตอน 5: ประเมินและเปรียบเทียบกับราคา</h2>
            <p className="mt-3">
              หลังวิเคราะห์แล้ว ประเมินโอกาสชนะของแต่ละฝั่งแล้วเปรียบเทียบกับ
              <Link href="/ราคาบอล" className="text-brand underline font-medium">ราคาบอล</Link> ในตลาด
              ถ้าราคาให้ผลตอบแทนมากกว่าที่ควรจะเป็น นั้นคือ Value Bet
            </p>
          </section>
        </div>

        <FAQSection items={faqs} />
        <InternalLinks />
      </article>
    </>
  )
}
