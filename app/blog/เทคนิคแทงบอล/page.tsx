import type { Metadata } from 'next'
import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import Breadcrumb from '@/components/Breadcrumb'
import FAQSection from '@/components/FAQSection'
import AuthorBio from '@/components/AuthorBio'
import InternalLinks from '@/components/InternalLinks'
import { articleSchema, faqSchema, breadcrumbSchema } from '@/lib/schema'
import { SITE_URL, SITE_NAME, BLOG_POSTS, pageAlternates } from '@/lib/constants'

const { datePublished: DATE_PUBLISHED, dateModified: DATE_MODIFIED } = BLOG_POSTS.find((p) => p.slug === 'เทคนิคแทงบอล')!
const PAGE_URL = `${SITE_URL}/blog/เทคนิคแทงบอล`

export const metadata: Metadata = {
  title: 'เทคนิคแทงบอลที่ได้กำไรจริงในระยะยาว 2026',
  description: 'รวมเทคนิคแทงบอลที่ผ่านการพิสูจน์ Value Betting, Line Shopping, Flat Staking และการบันทึกผลเพื่อพัฒนาระยะยาว',
  alternates: pageAlternates(PAGE_URL),
  openGraph: {
    title: `เทคนิคแทงบอลที่ได้กำไรจริง | ${SITE_NAME}`,
    description: 'เทคนิคแทงบอลที่ผ่านการพิสูจน์จากนักเดิมพันมืออาชีพ ใช้ได้จริงในระยะยาว',
    type: 'article',
    url: PAGE_URL,
    locale: 'th_TH',
  },
}

const faqs = [
  {
    question: 'Value Betting คืออะไร ทำไมถึงสำคัญ?',
    answer: 'Value Betting คือการเดิมพันเมื่อราคาตลาดสูงกว่าโอกาสที่แท้จริง เช่น ถ้าทีมมีโอกาสชนะ 60% แต่ราคาให้ผลตอบแทนเหมือนกับ 50% ส่วนต่าง 10% คือ Value ในระยะยาว การหา Value Bet สม่ำเสมอคือทางเดียวที่จะทำกำไรได้อย่างยั่งยืน',
  },
  {
    question: 'Line Shopping คืออะไร ช่วยได้แค่ไหน?',
    answer: 'Line Shopping คือการเปรียบเทียบราคาจากหลายเว็บก่อนวางเดิมพัน ราคาต่างกัน 0.05 อาจดูน้อย แต่ถ้าแทง 500 บิลต่อปี การได้ราคาดีขึ้น 0.05 ทุกบิลหมายถึงกำไรเพิ่มขึ้นอย่างมีนัยสำคัญ ควรมีบัญชีอย่างน้อย 2-3 เว็บ',
  },
  {
    question: 'Flat Staking กับ Kelly Criterion ต่างกันอย่างไร?',
    answer: 'Flat Staking คือการแทงจำนวนเงินเท่ากันทุกบิล เหมาะสำหรับมือใหม่เพราะง่ายและควบคุมความเสี่ยงได้ดี Kelly Criterion คือการคำนวณขนาดการเดิมพันตาม Edge ที่มี เหมาะสำหรับนักเดิมพันที่ประเมินโอกาสของตัวเองได้แม่นยำ',
  },
  {
    question: 'ควรบันทึกผลการแทงบอลในรูปแบบไหน?',
    answer: 'บันทึกอย่างน้อย: วันที่ ทีม ตลาด ราคา จำนวนเงิน ผล และเหตุผลที่เลือก การวิเคราะห์ข้อมูลย้อนหลังทุกเดือนช่วยหาว่าตลาดไหน/ลีกไหน/ประเภทไหนที่ทำกำไรได้มากที่สุด',
  },
  {
    question: 'ควรแทงกี่บิลต่อสัปดาห์?',
    answer: 'ไม่มีตัวเลขตายตัว แต่คุณภาพสำคัญกว่าปริมาณ นักเดิมพันมืออาชีพหลายคนแทงเพียง 3-5 บิลต่อสัปดาห์ที่มั่นใจสูง ดีกว่าแทง 20 บิลที่วิเคราะห์ผิวเผิน',
  },
]

const breadcrumbs = [
  { name: 'แทงบอล', url: SITE_URL },
  { name: 'บทความ', url: `${SITE_URL}/blog` },
  { name: 'เทคนิคแทงบอล', url: PAGE_URL },
]

export default function TechniquePost() {
  const schemas = [
    articleSchema({
      headline: 'เทคนิคแทงบอลที่ได้กำไรจริงในระยะยาว 2026',
      description: 'รวมเทคนิคแทงบอลที่ผ่านการพิสูจน์ Value Betting, Line Shopping, Flat Staking และการบันทึกผล',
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
        <h1>เทคนิคแทงบอลที่ได้กำไรจริงในระยะยาว 2026</h1>
        <p className="text-lg text-gray-600 mt-3 mb-6">
          เทคนิคแทงบอลที่ดีไม่ใช่การค้นหา "สูตรสำเร็จ" แต่คือการสร้างระบบที่มีฐานข้อมูล
          มีวินัย และทำซ้ำได้สม่ำเสมอ บทความนี้รวบรวมเทคนิคที่ผ่านการพิสูจน์จากนักเดิมพันมืออาชีพจริง
        </p>
        <AuthorBio datePublished={DATE_PUBLISHED} dateModified={DATE_MODIFIED} />

        <div className="mt-10 space-y-10">
          <section>
            <h2>1. Value Betting - หลักการพื้นฐานของกำไรระยะยาว</h2>
            <p className="mt-3">
              Value Betting คือการเดิมพันเมื่อราคาตลาดให้ผลตอบแทนมากกว่าความน่าจะเป็นที่แท้จริง
              นี่คือหลักการเดียวที่ทำให้นักเดิมพันทำกำไรได้ในระยะยาว
            </p>
            <div className="mt-4 p-5 bg-brand-light border border-blue-200 rounded-lg">
              <p className="font-bold text-gray-900 mb-2">ตัวอย่างการหา Value Bet</p>
              <div className="space-y-1 text-sm text-gray-700">
                <p>สมมติ: แมนซิตี้ vs อาร์เซนอล</p>
                <p>ราคาตลาด: แมนซิตี้ -0.5 ที่ราคา 1.85</p>
                <p>โอกาสที่คุณประเมิน: แมนซิตี้ชนะ 65%</p>
                <p>ราคาที่ยุติธรรม = 1 / 0.65 = <strong>1.54</strong></p>
                <p className="text-green-700 font-medium mt-2">ราคาตลาด 1.85 &gt; ราคายุติธรรม 1.54 = มี Value ควรแทง</p>
              </div>
            </div>
          </section>

          <section>
            <h2>2. Line Shopping - เพิ่มกำไรโดยไม่ต้องแทงมากขึ้น</h2>
            <p className="mt-3">
              การมีบัญชีหลายเว็บและเปรียบเทียบราคาก่อนแทงทุกครั้ง
              เป็นเทคนิคที่ง่ายที่สุดแต่นักเดิมพันส่วนใหญ่ข้ามไป
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm border-collapse border border-gray-200">
                <caption className="sr-only">ตัวอย่างผลประโยชน์จาก Line Shopping ใน 100 บิล</caption>
                <thead className="bg-brand text-white">
                  <tr>
                    <th className="p-3 text-left border border-gray-300">สถานการณ์</th>
                    <th className="p-3 text-left border border-gray-300">ราคาเฉลี่ย</th>
                    <th className="p-3 text-left border border-gray-300">กำไรสุทธิ (100 บิล, บิลละ 100 บาท)</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { scenario: 'แทงเว็บเดียว (ไม่ Shopping)', avg: '1.88', profit: 'X บาท' },
                    { scenario: 'Shopping ระหว่าง 3 เว็บ', avg: '1.93', profit: 'X + 500 บาท' },
                    { scenario: 'Shopping ระหว่าง 5 เว็บ', avg: '1.96', profit: 'X + 800 บาท' },
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="p-3 border border-gray-200">{row.scenario}</td>
                      <td className="p-3 border border-gray-200 font-mono">{row.avg}</td>
                      <td className="p-3 border border-gray-200 text-green-700">{row.profit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2>3. Flat Staking - ระบบการบริหารเงินที่ดีที่สุดสำหรับมือใหม่</h2>
            <p className="mt-3">
              Flat Staking คือการแทงเงินจำนวนเท่ากันทุกบิล ไม่ว่าจะมั่นใจมากหรือน้อย
              ดูเหมือนง่าย แต่ฝ่าฝืนได้ยากมากในช่วงแพ้ติดต่อกัน
            </p>
            <ul className="mt-4 space-y-3">
              {[
                'กำหนดขนาดบิลเป็น % ของทุน เช่น 2% ต่อบิล และยึดมั่นอย่างเคร่งครัด',
                'ไม่เพิ่มขนาดบิลหลังชนะ และไม่ลดขนาดบิลหลังแพ้',
                'ปรับขนาดบิลใหม่ทุกเดือน ตามทุนที่มีอยู่จริง ไม่ใช่ทุนเริ่มต้น',
                'บันทึกทุกบิล ดูว่า 50-100 บิลแรกมีกำไรหรือไม่ ก่อนเพิ่มขนาด',
              ].map((tip, i) => (
                <li key={i} className="flex gap-3 items-start">
                  <span className="mt-0.5 w-6 h-6 rounded-full bg-brand text-white text-sm font-bold flex items-center justify-center flex-shrink-0">{i + 1}</span>
                  <span className="text-gray-700 text-sm">{tip}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2>4. Specialization - โฟกัสลีกที่รู้จักดีที่สุด</h2>
            <p className="mt-3">
              ตลาดฟุตบอลมีหลายร้อยลีกให้เดิมพัน แต่การรู้จักทุกลีกแบบผิวเผิน
              ด้อยกว่าการรู้จักลีกเดียวอย่างลึกซึ้งมาก
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {[
                { title: 'ข้อดีของการ Specialize', points: ['ข้อมูลเชิงลึกที่ตลาดยังไม่ได้ price in', 'รู้จักรูปแบบเกมของแต่ละทีม', 'ตามข่าวบาดเจ็บและ lineup ได้ทันที'] },
                { title: 'ลีกที่เริ่มต้นได้ดี', points: ['ไทยพรีเมียร์ลีก (ข้อมูลในประเทศ)', 'J1 League หรือ K League (ข้อมูลดี)', 'ลีกเล็กยุโรปที่ติดตามได้สม่ำเสมอ'] },
              ].map((item) => (
                <div key={item.title} className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                  <h3 className="font-bold text-sm text-gray-900">{item.title}</h3>
                  <ul className="mt-2 space-y-1">
                    {item.points.map((p) => (
                      <li key={p} className="text-sm text-gray-600 flex gap-2">
                        <span className="text-brand">-</span>{p}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>5. บันทึกผลและวิเคราะห์ข้อมูลของตัวเอง</h2>
            <p className="mt-3">
              นักเดิมพันส่วนใหญ่จำไม่ได้ว่าตัวเองได้กำไรหรือขาดทุนจริง ๆ การบันทึกข้อมูลทำให้มองเห็นจุดอ่อนที่แท้จริง
            </p>
            <div className="mt-4 p-4 border border-gray-200 rounded-lg bg-gray-50">
              <p className="font-semibold text-gray-900 text-sm mb-3">ข้อมูลที่ควรบันทึกทุกบิล</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {['วันที่', 'ลีก/ทัวร์นาเมนต์', 'ทีมที่แทง', 'ตลาด (AH/OU/1X2)', 'ราคาที่แทง', 'จำนวนเงิน', 'ผล (ถูก/ผิด)', 'กำไร/ขาดทุน', 'เหตุผลที่เลือก'].map((field) => (
                  <span key={field} className="text-xs bg-brand-light text-brand px-2 py-1 rounded">{field}</span>
                ))}
              </div>
            </div>
            <p className="mt-3 text-sm text-gray-600">
              วิเคราะห์ข้อมูลทุกเดือน: ลีกไหน/ตลาดไหน/ประเภทไหนที่ทำกำไรได้มากที่สุด แล้วโฟกัสที่นั่น
            </p>
          </section>

          <section>
            <h2>อ่านเพิ่มเติม</h2>
            <p className="mt-3">
              ก่อนนำเทคนิคเหล่านี้ไปใช้ ควรเข้าใจ{' '}
              <Link href="/วิเคราะห์บอล" className="text-brand underline font-medium">วิธีวิเคราะห์บอล</Link>{' '}
              และ{' '}
              <Link href="/ราคาบอล" className="text-brand underline font-medium">การอ่านราคาบอล</Link>{' '}
              ให้ถ่องแท้ก่อน
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Link href="/blog/bankroll-management" className="p-4 border border-gray-200 rounded-lg hover:border-brand transition-colors block">
                <p className="font-semibold text-gray-900 text-sm">บทความ: Bankroll Management คู่มือบริหารเงิน</p>
                <p className="text-xs text-gray-500 mt-1">ต่อยอดเทคนิคด้วยการบริหารขนาด Unit และ Stop-loss</p>
              </Link>
              <Link href="/blog/วิเคราะห์บอลก่อนแทง" className="p-4 border border-gray-200 rounded-lg hover:border-brand transition-colors block">
                <p className="font-semibold text-gray-900 text-sm">บทความ: วิธีวิเคราะห์บอลก่อนแทง</p>
                <p className="text-xs text-gray-500 mt-1">ขั้นตอนการวิเคราะห์บอลทีละขั้น พร้อมปัจจัยที่มืออาชีพดู</p>
              </Link>
            </div>
          </section>
        </div>

        <FAQSection items={faqs} />
        <InternalLinks />
      </article>
    </>
  )
}
