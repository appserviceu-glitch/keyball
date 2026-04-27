import type { Metadata } from 'next'
import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import Breadcrumb from '@/components/Breadcrumb'
import FAQSection from '@/components/FAQSection'
import AuthorBio from '@/components/AuthorBio'
import InternalLinks from '@/components/InternalLinks'
import { webPageSchema, faqSchema, breadcrumbSchema } from '@/lib/schema'
import { SITE_URL, SITE_NAME, CLUSTER_PAGES, pageAlternates } from '@/lib/constants'

const { datePublished: DATE_PUBLISHED, dateModified: DATE_MODIFIED } = CLUSTER_PAGES.find((p) => p.href === '/parlay-คืออะไร')!
const PAGE_URL = `${SITE_URL}/parlay-คืออะไร`

export const metadata: Metadata = {
  title: 'Parlay คืออะไร - วิธีเล่นสเต็ป คำนวณราคา กลยุทธ์ 2026',
  description:
    'Parlay หรือสเต็ปคืออะไร วิธีคำนวณอัตราต่อรอง กลยุทธ์ Parlay ที่ได้ผล ข้อดีข้อเสีย และเมื่อไหร่ควรเล่น อัปเดต 2026',
  alternates: pageAlternates(PAGE_URL),
  openGraph: {
    title: `Parlay คืออะไร - วิธีเล่น คำนวณ กลยุทธ์ | ${SITE_NAME}`,
    description:
      'ทำความเข้าใจ Parlay หรือสเต็ปอย่างครบถ้วน วิธีคำนวณ กลยุทธ์ และข้อผิดพลาดที่ควรหลีกเลี่ยง',
    type: 'website',
    url: PAGE_URL,
    locale: 'th_TH',
  },
}

const faqs = [
  {
    question: 'Parlay คืออะไร ต่างจากแทงบอลเดี่ยวยังไง?',
    answer:
      'Parlay คือการรวมหลายบิลเข้าด้วยกัน โดยอัตราต่อรองของทุกคู่จะถูกคูณกัน ทำให้ผลตอบแทนสูงกว่าแทงบอลเดี่ยวมาก แต่ต้องถูกทุกคู่จึงจะได้เงิน หากผิดแม้แต่คู่เดียวจะเสียทั้งบิล ต่างจากแทงบอลเดี่ยวที่ถูกบางคู่ยังได้เงินบางส่วน',
  },
  {
    question: 'Parlay กี่คู่ดีที่สุด?',
    answer:
      'Parlay 2-3 คู่มีความสมดุลระหว่างความเสี่ยงและผลตอบแทนที่ดีที่สุดสำหรับมือใหม่ Parlay 4+ คู่ให้ผลตอบแทนสูงมากแต่โอกาสถูกน้อยมาก สำหรับนักเดิมพันมืออาชีพส่วนใหญ่แนะนำ 2-4 คู่เท่านั้น',
  },
  {
    question: 'วิธีคำนวณ Parlay 3 คู่ทำอย่างไร?',
    answer:
      'คูณอัตราต่อรองของทุกคู่เข้าด้วยกัน แล้วคูณด้วยจำนวนเงินเดิมพัน ตัวอย่าง: คู่ 1 = 1.85, คู่ 2 = 1.90, คู่ 3 = 2.00 อัตราต่อรอง Parlay = 1.85 x 1.90 x 2.00 = 7.03 เดิมพัน 100 บาท ถ้าถูกทั้งหมดได้ 703 บาท (กำไร 603 บาท)',
  },
  {
    question: 'Parlay มีโอกาสถูกเท่าไหร่?',
    answer:
      'โอกาสถูก Parlay = โอกาสถูกคู่ที่ 1 x โอกาสถูกคู่ที่ 2 x ... ตัวอย่าง: แต่ละคู่โอกาสถูก 55% ดังนั้น Parlay 3 คู่ = 55% x 55% x 55% = 16.6% เท่านั้น ยิ่งคู่มาก โอกาสถูกยิ่งน้อยลงมาก',
  },
  {
    question: 'Parlay กับ Accumulator ต่างกันไหม?',
    answer:
      'เป็นสิ่งเดียวกัน Parlay เป็นคำที่ใช้ในเอเชียและอเมริกา ส่วน Accumulator (Acca) เป็นคำที่ใช้ในยุโรป ทั้งสองหมายถึงการรวมหลายบิลที่ต้องถูกทั้งหมดจึงจะได้เงิน',
  },
  {
    question: 'ควรเล่น Parlay หรือแทงบอลเดี่ยว?',
    answer:
      'สำหรับมือใหม่แนะนำแทงบอลเดี่ยวก่อนอย่างน้อย 3-6 เดือน จนมีอัตราถูกที่สม่ำเสมอ Parlay เหมาะกับการใช้เงินเล็กน้อยเพื่อโอกาสได้กำไรสูง ไม่ควรใช้ Parlay เป็นกลยุทธ์หลัก',
  },
  {
    question: 'Parlay Rolling คืออะไร?',
    answer:
      'Parlay Rolling หรือ Round Robin คือการสร้าง Parlay หลายชุดจากทีมที่เลือก เช่น มี 4 ทีม สร้าง Parlay 2 คู่ทุกชุด (6 ชุด) ทำให้ยังได้กำไรแม้คู่ใดคู่หนึ่งผิด เหมาะสำหรับนักเดิมพันขั้นกลางขึ้นไป',
  },
]

const breadcrumbs = [
  { name: 'แทงบอล', url: SITE_URL },
  { name: 'Parlay คืออะไร', url: PAGE_URL },
]

export default function ParlayPage() {
  const schemas = [
    webPageSchema({
      name: 'Parlay คืออะไร - วิธีเล่นสเต็ป คำนวณราคา กลยุทธ์ 2026',
      description:
        'Parlay หรือสเต็ปคืออะไร วิธีคำนวณอัตราต่อรอง กลยุทธ์ที่ได้ผล ข้อดีข้อเสีย และเมื่อไหร่ควรเล่น',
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
        <h1>Parlay คืออะไร - วิธีเล่นสเต็ป คำนวณราคา กลยุทธ์ 2026</h1>

        <p className="text-lg text-gray-600 mt-3 mb-6">
          <strong>Parlay</strong> หรือที่รู้จักในชื่อ "สเต็ป" คือรูปแบบการแทงบอลที่ให้ผลตอบแทนสูงที่สุด
          บทความนี้อธิบายวิธีเล่น การคำนวณ กลยุทธ์ที่ได้ผล และข้อผิดพลาดที่ควรหลีกเลี่ยง
        </p>

        <AuthorBio datePublished={DATE_PUBLISHED} dateModified={DATE_MODIFIED} />

        <div className="mt-10 space-y-10">
          <section>
            <h2>Parlay คืออะไร</h2>
            <p className="mt-3">
              <strong>Parlay</strong> คือการรวมการเดิมพันหลายคู่เข้าไว้ในบิลเดียว โดยอัตราต่อรองของทุกคู่จะถูกคูณกัน
              ทำให้ผลตอบแทนสูงกว่าการแทงบอลเดี่ยวมาก แต่มีเงื่อนไขว่าต้องถูกทุกคู่เท่านั้นถึงจะได้เงิน
              ดูพื้นฐาน<Link href="/" className="text-brand underline font-medium">การแทงบอล</Link> ก่อนเริ่ม Parlay จะช่วยให้เข้าใจมากขึ้น
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: 'ข้อดีของ Parlay',
                  points: ['ผลตอบแทนสูงกว่าแทงเดี่ยวมาก', 'ใช้เงินน้อยแต่โอกาสได้มาก', 'ตื่นเต้นกว่าเพราะต้องลุ้นหลายคู่'],
                  color: 'border-green-300 bg-green-50',
                  titleColor: 'text-green-800',
                },
                {
                  title: 'ข้อเสียของ Parlay',
                  points: ['ต้องถูกทุกคู่จึงได้เงิน', 'โอกาสถูกลดลงทุกคู่ที่เพิ่ม', 'ค่าน้ำสะสมสูงกว่าแทงเดี่ยว'],
                  color: 'border-red-300 bg-red-50',
                  titleColor: 'text-red-800',
                },
              ].map((item) => (
                <div key={item.title} className={`p-4 border rounded-lg ${item.color}`}>
                  <h3 className={`font-bold text-sm ${item.titleColor}`}>{item.title}</h3>
                  <ul className="mt-2 space-y-1">
                    {item.points.map((p) => (
                      <li key={p} className="text-sm text-gray-700 flex gap-2 items-start">
                        <span className="mt-1 flex-shrink-0">-</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>วิธีคำนวณ Parlay</h2>
            <p className="mt-3">
              การคำนวณ Parlay ทำได้ง่าย เพียงคูณอัตราต่อรองทุกคู่เข้าด้วยกัน
            </p>
            <div className="mt-4 p-5 bg-brand-light border border-blue-200 rounded-lg">
              <p className="font-bold text-gray-900 mb-3">ตัวอย่าง Parlay 3 คู่ เดิมพัน 100 บาท</p>
              <div className="space-y-2 text-sm">
                {[
                  { match: 'คู่ 1: แมนซิตี้ vs อาร์เซนอล', pick: 'แมนซิตี้ -0.5', odds: '1.85' },
                  { match: 'คู่ 2: เรอัล มาดริด vs บาร์เซโลนา', pick: 'Over 2.5', odds: '1.90' },
                  { match: 'คู่ 3: ลิเวอร์พูล vs เชลซี', pick: 'ลิเวอร์พูล 1X2', odds: '2.10' },
                ].map((item) => (
                  <div key={item.match} className="flex justify-between items-center p-2 bg-white rounded border border-gray-200">
                    <div>
                      <p className="font-medium text-gray-900">{item.match}</p>
                      <p className="text-gray-600">{item.pick}</p>
                    </div>
                    <span className="font-bold text-brand text-lg">{item.odds}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-3 bg-brand text-white rounded-lg">
                <p className="text-sm">อัตราต่อรอง Parlay = 1.85 x 1.90 x 2.10 = <strong>7.38</strong></p>
                <p className="text-sm mt-1">ถ้าถูกทั้งหมด: 100 x 7.38 = <strong>738 บาท</strong> (กำไร 638 บาท)</p>
                <p className="text-sm mt-1">ถ้าผิดแม้คู่เดียว: เสีย <strong>100 บาท</strong></p>
              </div>
            </div>
          </section>

          <section>
            <h2>โอกาสถูก Parlay กี่คู่</h2>
            <p className="mt-3">
              ยิ่งคู่มากยิ่งยาก สมมติว่าแต่ละคู่มีโอกาสถูก 55% (นักเดิมพันที่เก่งพอสมควร)
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm border-collapse border border-gray-200">
                <caption className="sr-only">โอกาสถูก Parlay กี่คู่ที่อัตราถูกเดี่ยว 55%</caption>
                <thead className="bg-brand text-white">
                  <tr>
                    <th className="p-3 text-left border border-gray-300">จำนวนคู่</th>
                    <th className="p-3 text-left border border-gray-300">โอกาสถูก (55% ต่อคู่)</th>
                    <th className="p-3 text-left border border-gray-300">อัตราต่อรองตัวอย่าง</th>
                    <th className="p-3 text-left border border-gray-300">ผลตอบแทน (เดิมพัน 100 บาท)</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { legs: '2 คู่', prob: '30.3%', odds: '~3.50', payout: '350 บาท' },
                    { legs: '3 คู่', prob: '16.6%', odds: '~6.50', payout: '650 บาท' },
                    { legs: '4 คู่', prob: '9.2%', odds: '~12.00', payout: '1,200 บาท' },
                    { legs: '5 คู่', prob: '5.0%', odds: '~22.00', payout: '2,200 บาท' },
                    { legs: '6+ คู่', prob: '<3%', odds: '>40.00', payout: '>4,000 บาท' },
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="p-3 border border-gray-200 font-medium">{row.legs}</td>
                      <td className="p-3 border border-gray-200">{row.prob}</td>
                      <td className="p-3 border border-gray-200">{row.odds}</td>
                      <td className="p-3 border border-gray-200 text-green-700">{row.payout}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2>กลยุทธ์ Parlay ที่ได้ผล</h2>
            <div className="mt-4 space-y-4">
              {[
                {
                  title: 'เล่น Parlay ด้วยเงินน้อย (<5% ของทุน)',
                  desc: 'ใช้ Parlay เป็น "ลอตเตอรี่ฟุตบอล" ด้วยเงินน้อย ๆ แต่ยังรักษาทุนหลักไว้แทงบอลเดี่ยว ไม่ใช่กลยุทธ์หลัก',
                },
                {
                  title: 'เลือกคู่ที่มั่นใจเท่านั้น',
                  desc: 'อย่าเพิ่มคู่เข้า Parlay เพื่อให้ราคาสูงขึ้นหากไม่มั่นใจจริง ๆ ทุกคู่ที่ไม่มั่นใจลดโอกาสถูกลงทันที',
                },
                {
                  title: '2-3 คู่ดีกว่า 6+ คู่เสมอ',
                  desc: 'Parlay 2-3 คู่มีความสมดุลระหว่างผลตอบแทนและโอกาสถูกที่สมเหตุสมผลกว่า Parlay 6+ คู่มักเป็นแค่การ "หวังโชค"',
                },
                {
                  title: 'หลีกเลี่ยงการผสม AH กับ 1X2 ในบิลเดียว',
                  desc: 'AH และ 1X2 มีความเสี่ยงต่างกัน การผสมทำให้วิเคราะห์ยากขึ้น ควรเลือกประเภทเดียวกันใน Parlay เดียวกัน',
                },
              ].map((item) => (
                <div key={item.title} className="p-4 border-l-4 border-brand bg-brand-light rounded-r-lg">
                  <h3 className="font-bold text-gray-900 text-sm">{item.title}</h3>
                  <p className="text-sm text-gray-700 mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>ข้อผิดพลาดที่ควรหลีกเลี่ยงเมื่อเล่น Parlay</h2>
            <ul className="mt-4 space-y-3">
              {[
                'เล่น Parlay เป็นกลยุทธ์หลัก ทำให้ขาดทุนระยะยาวแม้อัตราถูกสูง',
                'เพิ่มคู่เข้า Parlay เพื่อ "ครอบ" บิลที่แพ้ก่อนหน้า (Chasing)',
                'เล่น Parlay 6+ คู่ประจำโดยไม่ได้คำนวณ EV (Expected Value)',
                'ใช้เงินทุนทั้งหมดแทง Parlay เดียว แทนที่จะกระจายความเสี่ยง',
                'แทง Parlay คู่เดิมทุกสัปดาห์โดยไม่วิเคราะห์ใหม่',
              ].map((warn, i) => (
                <li key={i} className="flex gap-3 items-start">
                  <span className="mt-1 w-5 h-5 rounded-full bg-red-100 text-red-600 text-xs font-bold flex items-center justify-center flex-shrink-0">
                    !
                  </span>
                  <span className="text-gray-700 text-sm">{warn}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2>Parlay เหมาะกับใคร</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: 'เหมาะกับ',
                  points: ['ผู้ที่มีทุนน้อยแต่อยากโอกาสกำไรสูง', 'การเพิ่มความตื่นเต้นในการชมฟุตบอล', 'ผู้ที่มีอัตราถูกบอลเดี่ยวสม่ำเสมอแล้ว'],
                  color: 'border-green-300 bg-green-50 text-green-800',
                },
                {
                  title: 'ไม่เหมาะกับ',
                  points: ['มือใหม่ที่ยังไม่มีอัตราถูกที่สม่ำเสมอ', 'การใช้เป็นรายได้หลัก', 'ผู้ที่ต้องการผลตอบแทนสม่ำเสมอ'],
                  color: 'border-red-300 bg-red-50 text-red-800',
                },
              ].map((item) => (
                <div key={item.title} className={`p-4 border rounded-lg ${item.color}`}>
                  <h3 className="font-bold text-sm">{item.title}</h3>
                  <ul className="mt-2 space-y-1">
                    {item.points.map((p) => (
                      <li key={p} className="text-sm flex gap-2 items-start">
                        <span className="mt-1 flex-shrink-0">-</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>อ่านเพิ่มเติม</h2>
            <p className="mt-3">
              ก่อนเล่น Parlay ควรเข้าใจ{' '}
              <Link href="/วิธีอ่านราคาบอล" className="text-brand underline font-medium">
                วิธีอ่านราคาบอล
              </Link>{' '}
              ให้ดีก่อน และเลือก{' '}
              <Link href="/web-tang-ball" className="text-brand underline font-medium">
                เว็บแทงบอล
              </Link>{' '}
              ที่รองรับ Parlay ขั้นต่ำต่ำ โดยเฉพาะถ้าเป็นมือใหม่ที่เพิ่งเริ่มต้นด้วย{' '}
              <Link href="/tang-ball-min-10" className="text-brand underline font-medium">
                ทุน 10 บาท
              </Link>
            </p>
          </section>
        </div>

        <FAQSection items={faqs} />
        <InternalLinks currentHref="/parlay-คืออะไร" />
      </article>
    </>
  )
}
