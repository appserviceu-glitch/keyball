import type { Metadata } from 'next'
import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import Breadcrumb from '@/components/Breadcrumb'
import FAQSection from '@/components/FAQSection'
import AuthorBio from '@/components/AuthorBio'
import InternalLinks from '@/components/InternalLinks'
import { webPageSchema, faqSchema, breadcrumbSchema } from '@/lib/schema'
import { SITE_URL, SITE_NAME, CLUSTER_PAGES, pageAlternates } from '@/lib/constants'

const { datePublished: DATE_PUBLISHED, dateModified: DATE_MODIFIED } = CLUSTER_PAGES.find((p) => p.href === '/ราคาบอล')!
const PAGE_URL = `${SITE_URL}/ราคาบอล`

export const metadata: Metadata = {
  title: 'ราคาบอล - วิธีอ่าน การเคลื่อนไหว และหา Value Bet 2026',
  description:
    'ทำความเข้าใจราคาบอลทุกด้าน วิธีกำหนดราคา การเคลื่อนไหวของราคา ค่าน้ำ และวิธีหา Value Bet ที่คุ้มค่า อัปเดต 2026',
  alternates: pageAlternates(PAGE_URL),
  openGraph: {
    title: `ราคาบอล - วิธีอ่าน การเคลื่อนไหว หา Value Bet | ${SITE_NAME}`,
    description: 'คู่มือราคาบอลฉบับสมบูรณ์ อ่านราคา ตีความการเคลื่อนไหว และวิธีหา Value Bet ที่แท้จริง',
    type: 'website',
    url: PAGE_URL,
    locale: 'th_TH',
  },
}

const faqs = [
  {
    question: 'ราคาบอลกำหนดขึ้นมาอย่างไร?',
    answer: 'เว็บแทงบอลใช้ทีมนักวิเคราะห์และ algorithm ประเมินโอกาสชนะของแต่ละทีม จากนั้นแปลงเป็นอัตราต่อรองพร้อมบวกค่าน้ำ เว็บใหญ่อย่าง Pinnacle ใช้ "wisdom of the crowd" รับเงินทั้งสองฝั่งและปรับราคาตามการเดิมพันจริง',
  },
  {
    question: 'การเคลื่อนไหวราคาบอลหมายความว่าอะไร?',
    answer: 'ราคาที่เปลี่ยนไปสะท้อนการกระจายของเงินเดิมพัน ถ้าเงินส่วนใหญ่ไหลไปที่ทีม A ราคาทีม A จะลดลง (คุ้มน้อยลง) และราคาทีม B จะสูงขึ้น การเคลื่อนไหวที่รุนแรงก่อนเกมมักหมายถึงมีข้อมูลวงในหรือนักเดิมพันมืออาชีพเข้ามา',
  },
  {
    question: 'Value Bet คืออะไร หาได้อย่างไร?',
    answer: 'Value Bet คือการเดิมพันที่ราคาสูงกว่าความน่าจะเป็นที่แท้จริง เช่น ถ้าคิดว่าทีมมีโอกาสชนะ 60% แต่ราคาตลาดสะท้อนแค่ 50% ความต่าง 10% คือ Value หาได้โดยประเมินโอกาสชนะของตัวเองและเปรียบเทียบกับราคาตลาด',
  },
  {
    question: 'ราคาบอลไทยกับยุโรปต่างกันอย่างไร?',
    answer: 'ราคาไทยมักเขียนเป็นทศนิยมเหมือนกัน แต่บางเว็บใช้รูปแบบ "ราคาน้ำ" เช่น -95 หมายถึงต้องแทง 105 บาทเพื่อได้กำไร 100 บาท ซึ่งต่างจาก Decimal Odds ที่ใช้ทั่วไปในเอเชีย เว็บแทงบอลไทยส่วนใหญ่ใช้ Decimal Odds แล้ว',
  },
  {
    question: 'ราคาต่อรองบอลเปลี่ยนเร็วแค่ไหน?',
    answer: 'ราคาสำหรับเกมที่จะมาถึงมักเปิดหลายวันก่อนและค่อย ๆ ปรับ ราคาจะเคลื่อนไหวเร็วที่สุดใน 24 ชั่วโมงก่อนเกม โดยเฉพาะหลังข่าว lineup ออก ราคา Live Betting เปลี่ยนทุก 5-30 วินาทีตามสถานการณ์ในสนาม',
  },
  {
    question: 'เว็บไหนให้ราคาบอลดีที่สุด?',
    answer: 'Pinnacle ขึ้นชื่อว่ามีค่าน้ำต่ำที่สุดในโลก (1-2%) แต่ไม่ให้บริการในบางประเทศ สำหรับผู้เดิมพันในไทย เว็บตรงต่างประเทศที่มีใบอนุญาตมักมีค่าน้ำ 3-5% ซึ่งดีกว่าเว็บเอเย่นต์ที่มักมีค่าน้ำ 8-12%',
  },
]

const breadcrumbs = [
  { name: 'แทงบอล', url: SITE_URL },
  { name: 'ราคาบอล', url: PAGE_URL },
]

export default function OddsPage() {
  const schemas = [
    webPageSchema({
      name: 'ราคาบอล - วิธีอ่าน การเคลื่อนไหว และหา Value Bet 2026',
      description: 'ทำความเข้าใจราคาบอลทุกด้าน วิธีกำหนดราคา การเคลื่อนไหว ค่าน้ำ และวิธีหา Value Bet',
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
        <h1>ราคาบอล - วิธีอ่าน การเคลื่อนไหว และหา Value Bet 2026</h1>
        <p className="text-lg text-gray-600 mt-3 mb-6">
          <strong>ราคาบอล</strong>ไม่ใช่แค่ตัวเลข แต่คือข้อมูลที่บรรจุความคาดหวังของตลาดทั้งหมดไว้
          การเข้าใจราคาอย่างลึกซึ้งช่วยให้หา Value Bet และตัดสินใจแทงได้ดีขึ้น
        </p>
        <AuthorBio datePublished={DATE_PUBLISHED} dateModified={DATE_MODIFIED} />

        <div className="mt-10 space-y-10">
          <section>
            <h2>ราคาบอลกำหนดขึ้นมาอย่างไร</h2>
            <p className="mt-3">
              เว็บแทงบอลใช้กระบวนการหลายขั้นตอนในการกำหนดราคา ซึ่งเริ่มจากการประเมินความน่าจะเป็นโดยนักวิเคราะห์
              และปรับตามการไหลของเงินเดิมพัน
            </p>
            <ol className="mt-4 space-y-3">
              {[
                'นักวิเคราะห์ประเมินโอกาสชนะของแต่ละทีมจากข้อมูลสถิติ ฟอร์ม และปัจจัยอื่น ๆ',
                'แปลงโอกาส (%) เป็นอัตราต่อรอง (Decimal Odds) และบวกค่าน้ำ',
                'เปิดรับเดิมพันและติดตามการไหลของเงินจากทั้งสองฝั่ง',
                'ปรับราคาเพื่อสมดุลความเสี่ยง ถ้าเงินไหลไปฝั่งหนึ่งมาก ราคาฝั่งนั้นจะลดลง',
                'ราคาสุดท้ายก่อนเกมสะท้อน "ฉันทามติ" ของตลาดทั้งหมด',
              ].map((step, i) => (
                <li key={i} className="flex gap-3 items-start text-sm">
                  <span className="mt-0.5 w-6 h-6 rounded-full bg-brand text-white text-xs font-bold flex items-center justify-center flex-shrink-0">{i + 1}</span>
                  <span className="text-gray-700">{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2>ประเภทราคาบอลที่ต้องรู้</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {[
                { type: 'Decimal Odds', example: '1.85, 2.00, 3.50', desc: 'รูปแบบที่ใช้ในเอเชียและยุโรป คูณด้วยเงินเดิมพันได้ผลตอบแทนทั้งหมดรวมต้นทุน' },
                { type: 'Fractional Odds', example: '17/20, 1/1, 5/2', desc: 'รูปแบบที่ใช้ในอังกฤษ ตัวเลขบน/ตัวเลขล่าง = กำไร/เงินเดิมพัน' },
                { type: 'American Odds', example: '-115, +100, +250', desc: 'รูปแบบที่ใช้ในอเมริกา ลบ = ต้องแทงเท่าไหร่เพื่อกำไร 100 บวก = กำไรเท่าไหร่ถ้าแทง 100' },
              ].map((item) => (
                <div key={item.type} className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                  <h3 className="font-bold text-brand text-sm">{item.type}</h3>
                  <p className="text-xs font-mono text-gray-700 mt-1 bg-gray-100 px-2 py-1 rounded">{item.example}</p>
                  <p className="text-xs text-gray-600 mt-2">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>การเคลื่อนไหวของราคาบอล (Line Movement)</h2>
            <p className="mt-3">
              การเปลี่ยนแปลงของราคาก่อนเกมบอกข้อมูลสำคัญ ถ้ารู้วิธีอ่านจะช่วยในการตัดสินใจได้มาก
            </p>
            <div className="mt-4 space-y-3">
              {[
                {
                  signal: 'ราคาทีม A ลดลงเร็วมากหลัง lineup ออก',
                  meaning: 'นักเดิมพันมืออาชีพหรือ "sharp money" เข้าซื้อทีม A หลังเห็น lineup ที่แข็งแกร่ง',
                  action: 'พิจารณาแทงทีม A ก่อนราคาลดลงต่อไป',
                },
                {
                  signal: 'ราคาทีมเต็งสูงขึ้นจากเมื่อคืน',
                  meaning: 'เงินสาธารณะ (public money) ไหลเข้าทีมรับต่อมาก ทำให้เว็บปรับราคาทีมเต็งให้น่าดึงดูดขึ้น',
                  action: 'อาจมี Value ที่ทีมเต็งหากวิเคราะห์แล้วน่าเชื่อถือ',
                },
                {
                  signal: 'ราคา OU เปลี่ยนจาก 2.5 เป็น 3.0',
                  meaning: 'เงินส่วนใหญ่ไหลเข้า Over ทำให้เว็บขยับเส้นให้สูงขึ้น',
                  action: 'Under อาจมี Value มากขึ้นหลังเส้นขยับ',
                },
              ].map((item, i) => (
                <div key={i} className="p-4 border border-gray-200 rounded-lg">
                  <p className="font-semibold text-gray-900 text-sm">สัญญาณ: {item.signal}</p>
                  <p className="text-sm text-gray-600 mt-1">ความหมาย: {item.meaning}</p>
                  <p className="text-sm text-green-700 mt-1">แนวทาง: {item.action}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>วิธีหา Value Bet</h2>
            <p className="mt-3">
              Value Bet คือการเดิมพันที่ราคาสูงกว่าที่ควรเป็นจริง ๆ
              ต้องมีทั้งการวิเคราะห์บอลที่แม่นยำและการเปรียบเทียบกับตลาด
            </p>
            <div className="mt-4 p-5 bg-brand-light border border-blue-200 rounded-lg">
              <p className="font-bold text-gray-900 mb-3">สูตรคำนวณ Value</p>
              <div className="space-y-2 text-sm text-gray-700">
                <p>Value = (โอกาสที่คุณประเมิน x อัตราต่อรอง) - 1</p>
                <p className="mt-2 font-medium">ตัวอย่าง:</p>
                <p>ประเมินทีม A ชนะ 60% → ราคาตลาด = 1.75</p>
                <p>Value = (0.60 x 1.75) - 1 = 1.05 - 1 = <strong className="text-green-700">+0.05 (มี Value 5%)</strong></p>
                <p className="mt-2">ถ้า Value &gt; 0 = ควรแทง | ถ้า Value &lt; 0 = ไม่ควรแทง</p>
              </div>
            </div>
            <div className="mt-4 space-y-3">
              {[
                { title: 'เปรียบเทียบหลายเว็บ (Line Shopping)', desc: 'ราคาต่างกัน 0.05-0.10 ระหว่างเว็บเป็นเรื่องปกติ การมีบัญชีหลายเว็บช่วยให้แทงได้ราคาดีที่สุดเสมอ' },
                { title: 'โฟกัสลีกที่รู้จักดี', desc: 'ตลาดในลีกเล็กมักมีข้อมูลน้อยกว่า ทำให้มีโอกาส mispricing สูงกว่า Premier League หรือ La Liga' },
                { title: 'เฝ้าดูการเคลื่อนไหวราคา', desc: 'ราคาที่เปลี่ยนทวนกระแสเงินสาธารณะอาจบ่งชี้ว่า sharp money เข้าและตลาดกำลัง correct ราคา' },
              ].map((item) => (
                <div key={item.title} className="p-4 border-l-4 border-brand bg-brand-light rounded-r-lg">
                  <h3 className="font-bold text-gray-900 text-sm">{item.title}</h3>
                  <p className="text-sm text-gray-700 mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>เปรียบเทียบค่าน้ำระหว่างเว็บ</h2>
            <p className="mt-3">ค่าน้ำส่งผลโดยตรงต่อผลตอบแทนระยะยาว ยิ่งค่าน้ำต่ำยิ่งดี</p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm border-collapse border border-gray-200">
                <caption className="sr-only">เปรียบเทียบค่าน้ำและผลตอบแทนระยะยาว</caption>
                <thead className="bg-brand text-white">
                  <tr>
                    <th className="p-3 text-left border border-gray-300">ค่าน้ำ</th>
                    <th className="p-3 text-left border border-gray-300">อัตราถูกที่ต้องการเพื่อเสมอทุน</th>
                    <th className="p-3 text-left border border-gray-300">ตัวอย่างราคา AH</th>
                    <th className="p-3 text-left border border-gray-300">ประเภทเว็บ</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { juice: '2%', breakeven: '51%', odds: '1.96 / 1.96', type: 'เว็บมาตรฐานสูง' },
                    { juice: '5%', breakeven: '52.6%', odds: '1.90 / 1.90', type: 'เว็บตรงทั่วไป' },
                    { juice: '8%', breakeven: '54.1%', odds: '1.85 / 1.85', type: 'เว็บเอเย่นต์' },
                    { juice: '12%', breakeven: '56.3%', odds: '1.78 / 1.78', type: 'เว็บค่าน้ำสูง' },
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="p-3 border border-gray-200 font-medium">{row.juice}</td>
                      <td className="p-3 border border-gray-200">{row.breakeven}</td>
                      <td className="p-3 border border-gray-200 font-mono">{row.odds}</td>
                      <td className="p-3 border border-gray-200 text-gray-600">{row.type}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2>อ่านเพิ่มเติม</h2>
            <p className="mt-3">
              ควรเรียนรู้{' '}
              <Link href="/วิธีอ่านราคาบอล" className="text-brand underline font-medium">วิธีอ่านราคาบอลทุกประเภท</Link>{' '}
              ควบคู่กับ{' '}
              <Link href="/วิเคราะห์บอล" className="text-brand underline font-medium">การวิเคราะห์บอล</Link>{' '}
              เพื่อให้การตัดสินใจแทงบอลมีฐานข้อมูลที่แข็งแกร่ง
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Link href="/blog/เทคนิคแทงบอล" className="p-4 border border-gray-200 rounded-lg hover:border-brand transition-colors block">
                <p className="font-semibold text-gray-900 text-sm">บทความ: เทคนิคแทงบอลที่ได้กำไรจริงในระยะยาว</p>
                <p className="text-xs text-gray-500 mt-1">Value Betting, Line Shopping และการบันทึกผล</p>
              </Link>
              <Link href="/blog/bankroll-management" className="p-4 border border-gray-200 rounded-lg hover:border-brand transition-colors block">
                <p className="font-semibold text-gray-900 text-sm">บทความ: Bankroll Management คู่มือบริหารเงิน</p>
                <p className="text-xs text-gray-500 mt-1">Unit sizing, Kelly Criterion และกฎ Stop-loss</p>
              </Link>
            </div>
          </section>
        </div>

        <FAQSection items={faqs} />
        <InternalLinks currentHref="/ราคาบอล" />
      </article>
    </>
  )
}
