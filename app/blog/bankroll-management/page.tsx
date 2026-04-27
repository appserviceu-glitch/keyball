import type { Metadata } from 'next'
import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import Breadcrumb from '@/components/Breadcrumb'
import FAQSection from '@/components/FAQSection'
import AuthorBio from '@/components/AuthorBio'
import InternalLinks from '@/components/InternalLinks'
import { articleSchema, faqSchema, breadcrumbSchema } from '@/lib/schema'
import { SITE_URL, SITE_NAME, BLOG_POSTS, pageAlternates } from '@/lib/constants'

const { datePublished: DATE_PUBLISHED, dateModified: DATE_MODIFIED } = BLOG_POSTS.find((p) => p.slug === 'bankroll-management')!
const PAGE_URL = `${SITE_URL}/blog/bankroll-management`

export const metadata: Metadata = {
  title: 'Bankroll Management คู่มือบริหารเงินแทงบอลฉบับสมบูรณ์ 2026',
  description: 'วิธีบริหารเงินแทงบอลแบบมืออาชีพ กำหนดขนาด Unit, Kelly Criterion, Stop-loss และการแบ่งเงินทุนที่ถูกต้องเพื่อเอาชีวิตรอดระยะยาว',
  alternates: pageAlternates(PAGE_URL),
  openGraph: {
    title: `Bankroll Management คู่มือบริหารเงินแทงบอลฉบับสมบูรณ์ | ${SITE_NAME}`,
    description: 'เรียนรู้การบริหารเงินแทงบอลอย่างเป็นระบบ Unit sizing, Kelly Criterion และกฎ Stop-loss',
    type: 'article',
    url: PAGE_URL,
    locale: 'th_TH',
  },
}

const faqs = [
  {
    question: 'ควรตั้ง Unit ขนาดเท่าไหร่สำหรับมือใหม่?',
    answer: 'มือใหม่ควรเริ่มที่ 1-2% ของ bankroll ต่อ Unit เพื่อให้ผ่าน variance โดยไม่ bust ตัวอย่าง: bankroll 10,000 บาท = Unit 100-200 บาท หลังมีประวัติแทง 100+ รายการและพิสูจน์ edge ได้ จึงค่อยขยับขึ้น',
  },
  {
    question: 'Kelly Criterion คืออะไรและใช้ยังไง?',
    answer: 'Kelly Criterion คือสูตรคำนวณขนาดเดิมพันที่เหมาะสมตาม edge ที่มี: f* = (bp - q) / b โดย b = odds-1, p = โอกาสชนะที่ประเมิน, q = 1-p ส่วนใหญ่นักพนันมืออาชีพใช้ Half-Kelly (ครึ่งนึงของที่สูตรแนะนำ) เพื่อลดความเสี่ยง',
  },
  {
    question: 'ถ้าแทงแล้วขาดทุน 5 ครั้งติด ควรทำอะไร?',
    answer: 'อย่าเพิ่มขนาดเดิมพันเพื่อตาม (Martingale) เพราะนั่นทำให้ bust เร็วขึ้น ให้หยุดและทบทวนว่า: 1) การวิเคราะห์มีข้อผิดพลาดหรือไม่ 2) เป็นแค่ variance ปกติหรือ 3) ตลาดเปลี่ยนไปแล้วหรือเปล่า แนะนำตั้ง Stop-loss รายเดือนไว้ที่ 20% ของ bankroll เดือนนั้น',
  },
  {
    question: 'ควรแยก bankroll แทงบอลออกจากเงินใช้ชีวิตไหม?',
    answer: 'จำเป็นอย่างยิ่ง bankroll ต้องเป็นเงินที่คุณสามารถสูญเสียได้ทั้งหมดโดยไม่กระทบชีวิตประจำวัน การใช้เงินค่าเช่า ค่ากิน หรือเงินฉุกเฉินมาแทงจะกดดันการตัดสินใจและทำให้เล่นแย่ลง',
  },
]

const breadcrumbs = [
  { name: 'แทงบอล', url: SITE_URL },
  { name: 'บทความ', url: `${SITE_URL}/blog` },
  { name: 'Bankroll Management', url: PAGE_URL },
]

export default function BankrollPost() {
  const schemas = [
    articleSchema({
      headline: 'Bankroll Management คู่มือบริหารเงินแทงบอลฉบับสมบูรณ์ 2026',
      description: 'วิธีบริหารเงินแทงบอลแบบมืออาชีพ Unit sizing, Kelly Criterion และ Stop-loss',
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
        <h1>Bankroll Management คู่มือบริหารเงินแทงบอลฉบับสมบูรณ์ 2026</h1>
        <p className="text-lg text-gray-600 mt-3 mb-6">
          <strong>Bankroll Management</strong> คือทักษะที่แยกนักพนันที่รอดในระยะยาวออกจากคนที่ bust
          ไม่ว่าจะมีระบบวิเคราะห์ดีแค่ไหน ถ้าบริหารเงินผิดก็จบเหมือนกัน
        </p>
        <AuthorBio datePublished={DATE_PUBLISHED} dateModified={DATE_MODIFIED} />

        <div className="mt-10 space-y-10">
          <section>
            <h2>Bankroll Management คืออะไร?</h2>
            <p className="mt-3">
              Bankroll Management คือระบบการกำหนดขนาดเดิมพันในแต่ละครั้งให้สัมพันธ์กับเงินทุนรวม (bankroll)
              เป้าหมายคือการรอดพ้น variance ในระยะสั้น ในขณะที่ให้ edge ระยะยาวทำงาน
            </p>
            <p className="mt-3">
              นักพนันส่วนใหญ่แพ้ไม่ใช่เพราะวิเคราะห์ผิด แต่เพราะเดิมพันหนักเกินไปในช่วงที่
              variance เป็นลบ แล้วหมด bankroll ก่อนที่ผลระยะยาวจะออกมา
            </p>
          </section>

          <section>
            <h2>หลักการพื้นฐาน: Unit Sizing</h2>
            <p className="mt-3">
              Unit คือหน่วยพื้นฐานของการเดิมพัน กำหนดเป็น % ของ bankroll รวม
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-brand text-white">
                    <th className="p-3 text-left">ระดับความเสี่ยง</th>
                    <th className="p-3 text-left">ขนาด Unit</th>
                    <th className="p-3 text-left">เหมาะสำหรับ</th>
                    <th className="p-3 text-left">Bust ที่</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { risk: 'อนุรักษ์นิยม', unit: '1%', for: 'มือใหม่, bankroll หลัก', bust: '~100 Units ติดลบ' },
                    { risk: 'ปานกลาง', unit: '2%', for: 'มีประสบการณ์ 6+ เดือน', bust: '~50 Units ติดลบ' },
                    { risk: 'เชิงรุก', unit: '3-5%', for: 'พิสูจน์ edge ได้แล้ว', bust: '~20-33 Units ติดลบ' },
                    { risk: 'อันตราย', unit: '10%+', for: 'ไม่แนะนำ', bust: '~10 Units ติดลบ' },
                  ].map((row) => (
                    <tr key={row.risk} className="border-b border-gray-200 even:bg-gray-50">
                      <td className="p-3 font-medium">{row.risk}</td>
                      <td className="p-3 text-brand font-bold">{row.unit}</td>
                      <td className="p-3 text-gray-600">{row.for}</td>
                      <td className="p-3 text-gray-600">{row.bust}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-gray-600">
              ตัวอย่าง: bankroll 10,000 บาท ใช้ Unit 2% = เดิมพัน 200 บาทต่อครั้ง ไม่ว่าจะมั่นใจแค่ไหน
            </p>
          </section>

          <section>
            <h2>Kelly Criterion: สูตรขนาดเดิมพันที่เหมาะสม</h2>
            <p className="mt-3">
              Kelly Criterion คือสูตรทางคณิตศาสตร์ที่ช่วยคำนวณว่าควรเดิมพันกี่ % ของ bankroll
              เพื่อเติบโตสูงสุดในระยะยาว
            </p>
            <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="font-bold text-gray-900">สูตร Kelly:</p>
              <p className="mt-2 font-mono text-blue-800 text-lg">f* = (bp - q) / b</p>
              <ul className="mt-3 space-y-1 text-sm text-gray-700">
                <li>b = decimal odds - 1 (กำไรสุทธิต่อ 1 หน่วย)</li>
                <li>p = โอกาสชนะที่คุณประเมิน (0.0 - 1.0)</li>
                <li>q = 1 - p (โอกาสแพ้)</li>
              </ul>
            </div>
            <div className="mt-4 p-4 bg-gray-50 border border-gray-200 rounded-lg">
              <p className="font-bold text-gray-900">ตัวอย่างการคำนวณ:</p>
              <p className="mt-2 text-sm text-gray-700">
                Odds 1.90 (b = 0.90), ประเมินโอกาสชนะ 55% (p = 0.55), q = 0.45
              </p>
              <p className="mt-1 font-mono text-sm text-blue-800">
                f* = (0.90 × 0.55 - 0.45) / 0.90 = (0.495 - 0.45) / 0.90 = 5%
              </p>
              <p className="mt-2 text-sm text-gray-600">
                Kelly แนะนำให้เดิมพัน 5% ของ bankroll แต่ในทางปฏิบัติใช้ Half-Kelly = 2.5% เพื่อความปลอดภัย
              </p>
            </div>
            <p className="mt-3 text-sm text-gray-600">
              สำคัญ: Kelly ทำงานได้ดีก็ต่อเมื่อประเมิน edge ได้แม่นยำ ถ้า p ผิดมาก สูตรจะแนะนำขนาดที่สูงเกินไปจนเป็นอันตราย
            </p>
          </section>

          <section>
            <h2>กฎ Stop-Loss: ป้องกัน Tilt และ Bust</h2>
            <p className="mt-3">
              Stop-loss คือขีดจำกัดการขาดทุนที่ตั้งไว้ล่วงหน้า เมื่อถึงจุดนี้ต้องหยุดทันทีไม่ว่าจะรู้สึกอย่างไร
            </p>
            <div className="mt-4 space-y-3">
              {[
                { level: 'รายวัน', limit: '5% ของ bankroll', action: 'หยุดแทงวันนั้น รอวันพรุ่งนี้' },
                { level: 'รายสัปดาห์', limit: '10% ของ bankroll', action: 'หยุด 2-3 วัน ทบทวนระบบ' },
                { level: 'รายเดือน', limit: '20% ของ bankroll', action: 'หยุดทั้งเดือน วิเคราะห์ root cause' },
                { level: 'รวม (Bust guard)', limit: '50% ของ bankroll', action: 'หยุดถาวรและประเมินใหม่ทั้งหมด' },
              ].map((row) => (
                <div key={row.level} className="flex gap-3 items-start p-3 border border-gray-200 rounded-lg">
                  <span className="font-bold text-brand text-sm flex-shrink-0 w-24">{row.level}</span>
                  <span className="font-semibold text-gray-900 text-sm flex-shrink-0 w-40">{row.limit}</span>
                  <span className="text-sm text-gray-600">{row.action}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>ข้อผิดพลาดที่พบบ่อยที่สุด</h2>
            <ul className="mt-4 space-y-3 text-sm text-gray-700">
              {[
                'Martingale: เพิ่ม bet เป็น 2 เท่าหลังแพ้ - ดูดีในทฤษฎีแต่ต้องการ bankroll ไม่จำกัดและชนะ odds สูงมาก',
                'Flat betting แบบ % คงที่โดยไม่ปรับ edge: เดิมพัน 5% ทุกครั้งไม่ว่าจะมั่นใจ 55% หรือ 60%',
                'Chase loss: เพิ่มขนาดหลังขาดทุนเพื่อ "เอาคืน" - นี่คือสัญญาณของ tilt ที่อันตรายที่สุด',
                'ไม่แยก bankroll: ใช้เงินค่าใช้จ่ายมาแทง ทำให้ตัดสินใจภายใต้ความกดดัน',
                'ปรับ Unit ตามอารมณ์: มั่นใจมากก็เพิ่ม bet ทำลายความสม่ำเสมอของระบบ',
              ].map((point, i) => (
                <li key={i} className="flex gap-2 items-start">
                  <span className="text-red-500 mt-0.5 flex-shrink-0">-</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2>ระบบติดตาม: บันทึกทุกรายการ</h2>
            <p className="mt-3">
              การบันทึกข้อมูลทุกรายการเดิมพันเป็นสิ่งจำเป็น เพราะช่วยให้เห็น edge ที่แท้จริงและปรับปรุงระบบได้
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                { label: 'สิ่งที่ต้องบันทึก', items: ['วันที่, ทีม, ตลาด', 'Odds ที่ได้', 'ขนาด bet (บาท/Unit)', 'ผลชนะ/แพ้ และกำไร/ขาดทุน'] },
                { label: 'สถิติที่ต้องติดตาม', items: ['Win rate โดยรวมและแยกตามตลาด', 'ROI (กำไร/รวม stake × 100)', 'Average odds ที่แทง', 'Yield และ CLV (Closing Line Value)'] },
              ].map((col) => (
                <div key={col.label} className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                  <h3 className="font-bold text-gray-900 text-sm mb-2">{col.label}</h3>
                  <ul className="space-y-1">
                    {col.items.map((item, i) => (
                      <li key={i} className="text-xs text-gray-600 flex gap-1">
                        <span className="text-brand">-</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>การเติบโตของ Bankroll อย่างยั่งยืน</h2>
            <p className="mt-3">
              เป้าหมายที่สมจริงสำหรับนักพนันที่มี edge คือ ROI 5-10% ต่อเดือน
              ซึ่งเมื่อ compound แล้วจะเติบโตอย่างมีนัยสำคัญในระยะยาว
            </p>
            <p className="mt-3">
              เมื่อ bankroll เติบโต ให้ปรับขนาด Unit ตามสัดส่วน เช่น bankroll เพิ่มจาก 10,000 เป็น 15,000
              บาท Unit 2% ก็เพิ่มจาก 200 เป็น 300 บาทตามไปด้วย นี่คือ geometric growth ที่ช่วยเร่งการเติบโต
            </p>
            <p className="mt-3">
              อ่านเพิ่มเติมเกี่ยวกับ{' '}
              <Link href="/blog/เทคนิคแทงบอล" className="text-brand underline font-medium">เทคนิคแทงบอล</Link>{' '}
              และ{' '}
              <Link href="/blog/วิเคราะห์บอลก่อนแทง" className="text-brand underline font-medium">วิธีวิเคราะห์บอลก่อนแทง</Link>{' '}
              เพื่อเพิ่ม edge ก่อนนำระบบบริหารเงินมาใช้
            </p>
          </section>
        </div>

        <FAQSection items={faqs} />
        <InternalLinks />
      </article>
    </>
  )
}
