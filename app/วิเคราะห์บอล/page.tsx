import type { Metadata } from 'next'
import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import Breadcrumb from '@/components/Breadcrumb'
import FAQSection from '@/components/FAQSection'
import AuthorBio from '@/components/AuthorBio'
import InternalLinks from '@/components/InternalLinks'
import { webPageSchema, faqSchema, breadcrumbSchema } from '@/lib/schema'
import { SITE_URL, SITE_NAME, CLUSTER_PAGES, pageAlternates } from '@/lib/constants'

const { datePublished: DATE_PUBLISHED, dateModified: DATE_MODIFIED } = CLUSTER_PAGES.find((p) => p.href === '/วิเคราะห์บอล')!
const PAGE_URL = `${SITE_URL}/วิเคราะห์บอล`

export const metadata: Metadata = {
  title: 'วิเคราะห์บอล - วิธีวิเคราะห์ก่อนแทง ปัจจัยสำคัญ และเครื่องมือ 2026',
  description:
    'คู่มือวิเคราะห์บอลฉบับสมบูรณ์ ปัจจัยที่ต้องดูก่อนแทง ฟอร์มทีม H2H บาดเจ็บ แรงจูงใจ สถิติ xG และเครื่องมือวิเคราะห์ อัปเดต 2026',
  alternates: pageAlternates(PAGE_URL),
  openGraph: {
    title: `วิเคราะห์บอล - วิธีวิเคราะห์ก่อนแทง ปัจจัยสำคัญ | ${SITE_NAME}`,
    description: 'เรียนรู้วิธีวิเคราะห์บอลอย่างเป็นระบบก่อนแทง ปัจจัยที่มืออาชีพใช้และเครื่องมือที่ควรรู้',
    type: 'website',
    url: PAGE_URL,
    locale: 'th_TH',
  },
}

const faqs = [
  {
    question: 'วิเคราะห์บอลต้องดูอะไรบ้าง?',
    answer: 'ปัจจัยหลักที่ต้องดูมี 5 อย่าง: (1) ฟอร์ม 5 เกมล่าสุดของแต่ละทีม (2) ประวัติการพบกัน H2H ย้อนหลัง 5 ปี (3) รายชื่อผู้บาดเจ็บและแขวนบัตร (4) แรงจูงใจของทีม เช่น ต้องชนะหนีตกชั้น (5) สภาพสนามและสภาพอากาศ',
  },
  {
    question: 'xG (Expected Goals) คืออะไร ใช้วิเคราะห์บอลได้ไหม?',
    answer: 'xG คือตัวชี้วัดทางสถิติที่บอกว่าแต่ละทีมควรทำประตูได้กี่ลูกจากโอกาสที่สร้างได้จริง ทีมที่ xG สูงแต่ทำประตูได้น้อยมักหมายความว่า "โชคร้าย" และมีแนวโน้มจะกลับมาทำประตูได้มากขึ้นในเกมหน้า เป็นตัวชี้วัดที่มืออาชีพใช้มากขึ้นเรื่อย ๆ',
  },
  {
    question: 'การวิเคราะห์บอลต้องใช้เวลานานแค่ไหน?',
    answer: 'การวิเคราะห์อย่างละเอียดใช้เวลา 20-30 นาทีต่อคู่ แต่เมื่อชินแล้วอาจลดลงเหลือ 10-15 นาที สิ่งสำคัญคือคุณภาพของการวิเคราะห์ ไม่ใช่ปริมาณ ดีกว่าวิเคราะห์ 2-3 คู่อย่างละเอียดมากกว่าวิเคราะห์ 10 คู่แบบผิวเผิน',
  },
  {
    question: 'ควรวิเคราะห์บอลจากสถิติหรือดูเกมจริง?',
    answer: 'ทั้งสองอย่างเสริมกัน สถิติให้ข้อมูลที่วัดได้และเปรียบเทียบได้ ส่วนการดูเกมจริงช่วยเห็นรูปแบบเกมที่ตัวเลขไม่บอก เช่น สไตล์การเล่นหลังตามหลัง หรือพฤติกรรมของทีมในนาทีท้าย นักวิเคราะห์ที่ดีใช้ทั้งสองแหล่ง',
  },
  {
    question: 'Head-to-Head สำคัญแค่ไหนในการวิเคราะห์บอล?',
    answer: 'H2H มีประโยชน์มากสำหรับคู่ที่พบกันบ่อย โดยเฉพาะในลีกเดียวกัน บางคู่มีรูปแบบที่ชัดเจน เช่น ทีมหนึ่งมักชนะที่บ้านตลอด อย่างไรก็ตาม H2H ที่เก่าเกิน 3-5 ปีควรให้น้ำหนักน้อยลง เพราะผู้เล่นและโค้ชอาจเปลี่ยนไปมาก',
  },
  {
    question: 'เว็บไซต์ไหนดีสำหรับหาข้อมูลวิเคราะห์บอล?',
    answer: 'เว็บที่นิยมใช้: Sofascore (ฟอร์มและสถิติเกม), FBref.com (ข้อมูล xG และสถิติขั้นสูง), Soccerway (ตารางและผลการแข่งขัน), Transfermarkt (ราคานักเตะและข้อมูลทีม) และ WhoScored (คะแนนผู้เล่น)',
  },
  {
    question: 'ทีมเหย้าได้เปรียบทีมเยือนมากแค่ไหน?',
    answer: 'ในลีกหลักยุโรป ทีมเหย้าชนะเฉลี่ย 45-50% ของเกม เสมอ 25-28% และทีมเยือนชนะ 25-28% ข้อได้เปรียบบ้านลดลงหลังปี 2020 เนื่องจากการแข่งขันแบบไม่มีผู้ชมในช่วงโควิด แต่ยังคงเป็นปัจจัยสำคัญ',
  },
]

const breadcrumbs = [
  { name: 'แทงบอล', url: SITE_URL },
  { name: 'วิเคราะห์บอล', url: PAGE_URL },
]

export default function AnalysisPage() {
  const schemas = [
    webPageSchema({
      name: 'วิเคราะห์บอล - วิธีวิเคราะห์ก่อนแทง ปัจจัยสำคัญ และเครื่องมือ 2026',
      description: 'คู่มือวิเคราะห์บอลฉบับสมบูรณ์ ปัจจัยที่ต้องดูก่อนแทง สถิติ xG และเครื่องมือวิเคราะห์',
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
        <h1>วิเคราะห์บอล - วิธีวิเคราะห์ก่อนแทง ปัจจัยสำคัญ และเครื่องมือ 2026</h1>
        <p className="text-lg text-gray-600 mt-3 mb-6">
          การ<strong>วิเคราะห์บอล</strong>อย่างเป็นระบบคือความแตกต่างระหว่างการแทงบอลแบบเดาสุ่มและการเดิมพันที่มีฐานข้อมูล
          บทความนี้รวบรวมปัจจัยสำคัญ ขั้นตอน และเครื่องมือที่นักวิเคราะห์มืออาชีพใช้จริง
        </p>
        <AuthorBio datePublished={DATE_PUBLISHED} dateModified={DATE_MODIFIED} />

        <div className="mt-10 space-y-10">
          <section>
            <h2>ทำไมการวิเคราะห์บอลจึงสำคัญ</h2>
            <p className="mt-3">
              ตลาด<Link href="/ราคาบอล" className="text-brand underline font-medium">ราคาบอล</Link> กำหนดโดยนักวิเคราะห์มืออาชีพที่ใช้ข้อมูลมหาศาล
              การที่คุณจะชนะตลาดได้ต้องมีข้อมูลที่ดีกว่าหรือมุมมองที่แตกต่าง
              ซึ่งเป็นสิ่งที่ได้มาจากการวิเคราะห์อย่างเป็นระบบเท่านั้น
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                { stat: '45-50%', label: 'อัตราถูกเฉลี่ยของผู้เดิมพันทั่วไป' },
                { stat: '53-55%', label: 'อัตราถูกที่ต้องการเพื่อทำกำไร' },
                { stat: '58%+', label: 'อัตราถูกของนักวิเคราะห์ระดับมืออาชีพ' },
              ].map((item) => (
                <div key={item.label} className="p-4 bg-brand-light border border-blue-200 rounded-lg text-center">
                  <p className="text-2xl font-bold text-brand">{item.stat}</p>
                  <p className="text-xs text-gray-600 mt-1">{item.label}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>5 ปัจจัยหลักในการวิเคราะห์บอล</h2>
            <div className="mt-4 space-y-4">
              {[
                {
                  no: '1',
                  title: 'ฟอร์มล่าสุด 5 เกม',
                  desc: 'ดูผล W-D-L รวมถึงจำนวนประตูทำและเสียในแต่ละเกม ทีมที่ชนะ 4-5 เกมล่าสุดมีขวัญกำลังใจสูง แต่ต้องดูคุณภาพคู่แข่งด้วย ชนะทีมอ่อนมาก ๆ ต่างจากชนะทีมแข็ง',
                },
                {
                  no: '2',
                  title: 'ประวัติการพบกัน (H2H)',
                  desc: 'ผลการพบกันย้อนหลัง 5-10 ปีในสนามเดียวกัน บางคู่มี "jinx" ที่ทีมหนึ่งมักแพ้อีกทีมแม้ฟอร์มดีกว่า ให้น้ำหนัก H2H ใน 3 ปีล่าสุดมากกว่าข้อมูลเก่า',
                },
                {
                  no: '3',
                  title: 'ผู้บาดเจ็บและแขวนบัตร',
                  desc: 'ตรวจสอบว่าผู้เล่นคนสำคัญขาด เช่น กองหน้าหลัก กองกลางตัวจ่าย หรือกองหลังแกนหลัก การขาดผู้เล่นระดับ 8-10 ลงจาก 10 อาจลดโอกาสทำประตูหรือเสียประตูมากขึ้นอย่างมีนัยสำคัญ',
                },
                {
                  no: '4',
                  title: 'แรงจูงใจและบริบทของเกม',
                  desc: 'ทีมที่ต้องชนะเพื่อหนีตกชั้นจะเล่นแตกต่างจากทีมที่คว้าแชมป์แล้ว เกมนัดรองเพื่อชิงแชมป์ UCL ทีมอาจ "เก็บแรง" โดยหมุนผู้เล่น บริบทมีผลต่อ intensity ของเกมมาก',
                },
                {
                  no: '5',
                  title: 'สภาพสนามและสภาพอากาศ',
                  desc: 'สนามหญ้าเทียมเหมาะกับเกมเร็ว สนามโคลนจากฝนช่วยทีมที่เล่นฟิสิคัล อุณหภูมิสูงในเอเชียทำให้เกมช้าลงในครึ่งหลัง ซึ่งส่งผลต่อตลาด Over/Under',
                },
              ].map((item) => (
                <div key={item.no} className="flex gap-4 items-start p-4 border border-gray-200 rounded-lg">
                  <span className="w-8 h-8 rounded-full bg-brand text-white font-bold flex items-center justify-center flex-shrink-0 text-sm">
                    {item.no}
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900">{item.title}</p>
                    <p className="text-sm text-gray-600 mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>สถิติขั้นสูง: xG และ xGA</h2>
            <p className="mt-3">
              <strong>Expected Goals (xG)</strong> คือตัวชี้วัดที่บอกว่าทีมควรทำประตูได้กี่ลูกจากโอกาสที่สร้างได้จริง
              โดยคำนวณจากตำแหน่งยิง มุม และประเภทของโอกาส
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm border-collapse border border-gray-200">
                <caption className="sr-only">ตัวอย่างการตีความ xG</caption>
                <thead className="bg-brand text-white">
                  <tr>
                    <th className="p-3 text-left border border-gray-300">สถานการณ์</th>
                    <th className="p-3 text-left border border-gray-300">xG</th>
                    <th className="p-3 text-left border border-gray-300">ประตูจริง</th>
                    <th className="p-3 text-left border border-gray-300">ความหมาย</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { situation: 'ทีม A ชนะ 3-0', xg: 'xG 1.2', actual: '3 ประตู', meaning: 'โชคดี - อาจกลับมาเสมอ/แพ้ได้ในเกมหน้า' },
                    { situation: 'ทีม B แพ้ 0-1', xg: 'xG 2.5', actual: '0 ประตู', meaning: 'โชคร้าย - มีแนวโน้มทำประตูได้มากขึ้น' },
                    { situation: 'เสมอ 1-1', xg: 'xG 1.1 vs 1.0', actual: '1-1', meaning: 'ผลสมเหตุสมผล ตลาดกำหนดราคาถูกต้อง' },
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="p-3 border border-gray-200 font-medium">{row.situation}</td>
                      <td className="p-3 border border-gray-200">{row.xg}</td>
                      <td className="p-3 border border-gray-200">{row.actual}</td>
                      <td className="p-3 border border-gray-200 text-sm">{row.meaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2>ขั้นตอนวิเคราะห์บอลอย่างเป็นระบบ</h2>
            <ol className="mt-4 space-y-4">
              {[
                { step: 'กำหนดตลาดที่จะเดิมพัน', detail: 'ตัดสินใจก่อนว่าจะแทง AH, OU หรือ 1X2 เพื่อให้โฟกัสการวิเคราะห์ได้ถูกต้อง ตลาด OU ต้องดูสถิติประตูมากกว่า AH ที่ต้องดูฟอร์มรวม' },
                { step: 'ดูฟอร์มล่าสุดและ H2H', detail: 'ใช้ Sofascore หรือ Soccerway ดูผล 5 เกมล่าสุดและ H2H 5 ครั้งล่าสุด บันทึกรูปแบบที่เห็น' },
                { step: 'ตรวจสอบข่าวทีม', detail: 'อ่านข่าวบาดเจ็บ แขวนบัตร และ lineup ที่คาดการณ์ ใช้เว็บอย่าง BBC Sport หรือ Goal.com' },
                { step: 'ดูบริบทและแรงจูงใจ', detail: 'ตรวจสอบตารางคะแนน ว่าทีมไหนต้องการคะแนนมากกว่า และมีเกมสำคัญถัดไปที่อาจทำให้หมุนผู้เล่นหรือไม่' },
                { step: 'เปรียบเทียบราคากับความน่าจะเป็นที่ประเมินได้', detail: 'ถ้าคิดว่าทีมมีโอกาสชนะ 60% แต่ราคาให้ผลตอบแทนเหมือนกับ 50% นั้นคือ Value Bet ควรแทง' },
              ].map((item, i) => (
                <li key={i} className="flex gap-4 items-start p-4 border border-gray-200 rounded-lg bg-gray-50">
                  <span className="w-8 h-8 rounded-full bg-brand text-white font-bold flex items-center justify-center flex-shrink-0 text-sm">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900">{item.step}</p>
                    <p className="text-sm text-gray-600 mt-1">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2>เครื่องมือวิเคราะห์บอลที่แนะนำ</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {[
                { tool: 'Sofascore', use: 'ฟอร์มทีม สถิติผู้เล่น และ heatmap', free: true },
                { tool: 'FBref.com', use: 'xG, xGA และสถิติขั้นสูงระดับผู้เล่น', free: true },
                { tool: 'Soccerway', use: 'ตาราง ผล H2H และตารางแข่งขัน', free: true },
                { tool: 'Transfermarkt', use: 'มูลค่าผู้เล่น ข้อมูลทีม และประวัติ', free: true },
                { tool: 'WhoScored', use: 'คะแนนผู้เล่นและสถิติการแข่งขัน', free: true },
                { tool: 'Understat', use: 'xG รายเกมและรายฤดูกาลสำหรับลีกหลัก', free: true },
              ].map((item) => (
                <div key={item.tool} className="p-4 border border-gray-200 rounded-lg flex gap-3 items-start">
                  <span className="w-8 h-8 rounded-full bg-green-100 text-green-700 text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {item.free ? 'ฟรี' : 'เสีย'}
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{item.tool}</p>
                    <p className="text-xs text-gray-600 mt-0.5">{item.use}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>ข้อผิดพลาดที่พบบ่อยในการวิเคราะห์บอล</h2>
            <ul className="mt-4 space-y-3">
              {[
                'วิเคราะห์จาก "ความรู้สึก" แทนที่จะเป็นข้อมูลจริง',
                'ให้น้ำหนัก H2H เก่ากว่า 5 ปีมากเกินไป',
                'ไม่ตรวจสอบข่าวบาดเจ็บก่อนเกม lineup อาจเปลี่ยนในวันแข่ง',
                'วิเคราะห์เฉพาะทีมที่ชอบ ไม่ได้วิเคราะห์คู่แข่งอย่างเท่าเทียม',
                'สรุปจากตัวอย่างน้อยเกินไป เช่น แพ้ 2 เกมล่าสุดแล้วบอกว่าฟอร์มแย่',
                'ไม่คำนึงถึงค่าน้ำ แทงคู่ที่วิเคราะห์ถูกแต่ราคาไม่คุ้ม',
              ].map((warn, i) => (
                <li key={i} className="flex gap-3 items-start">
                  <span className="mt-1 w-5 h-5 rounded-full bg-red-100 text-red-600 text-xs font-bold flex items-center justify-center flex-shrink-0">!</span>
                  <span className="text-gray-700 text-sm">{warn}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2>อ่านเพิ่มเติม</h2>
            <p className="mt-3">
              เมื่อวิเคราะห์บอลได้แล้ว ควรเข้าใจ{' '}
              <Link href="/ราคาบอล" className="text-brand underline font-medium">ราคาบอลและการเคลื่อนไหว</Link>{' '}
              ก่อนวางเดิมพัน รวมถึงศึกษา{' '}
              <Link href="/วิธีอ่านราคาบอล" className="text-brand underline font-medium">วิธีอ่านราคาบอล</Link>{' '}
              ให้เชี่ยวชาญ
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Link href="/blog/วิเคราะห์บอลก่อนแทง" className="p-4 border border-gray-200 rounded-lg hover:border-brand transition-colors block">
                <p className="font-semibold text-gray-900 text-sm">บทความ: วิธีวิเคราะห์บอลก่อนแทง ปัจจัยที่มืออาชีพดู</p>
                <p className="text-xs text-gray-500 mt-1">ขั้นตอนการวิเคราะห์ทีละขั้น พร้อมตัวอย่างจริง</p>
              </Link>
              <Link href="/blog/bankroll-management" className="p-4 border border-gray-200 rounded-lg hover:border-brand transition-colors block">
                <p className="font-semibold text-gray-900 text-sm">บทความ: Bankroll Management คู่มือบริหารเงิน</p>
                <p className="text-xs text-gray-500 mt-1">จัดการทุนให้อยู่รอดระยะยาวหลังวิเคราะห์แล้ว</p>
              </Link>
            </div>
          </section>
        </div>

        <FAQSection items={faqs} />
        <InternalLinks currentHref="/วิเคราะห์บอล" />
      </article>
    </>
  )
}
