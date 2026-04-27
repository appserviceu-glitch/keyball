import type { Metadata } from 'next'
import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import Breadcrumb from '@/components/Breadcrumb'
import FAQSection from '@/components/FAQSection'
import AuthorBio from '@/components/AuthorBio'
import InternalLinks from '@/components/InternalLinks'
import { webPageSchema, faqSchema, breadcrumbSchema } from '@/lib/schema'
import { SITE_URL, SITE_NAME, CLUSTER_PAGES, pageAlternates } from '@/lib/constants'

const { datePublished: DATE_PUBLISHED, dateModified: DATE_MODIFIED } = CLUSTER_PAGES.find((p) => p.href === '/tang-ball-online')!
const PAGE_URL = `${SITE_URL}/tang-ball-online`

export const metadata: Metadata = {
  title: 'แทงบอลออนไลน์ - วิธีเล่น ขั้นตอนสมัคร และเทคนิคสำหรับมือใหม่ 2026',
  description:
    'คู่มือแทงบอลออนไลน์ฉบับสมบูรณ์ ขั้นตอนสมัครเว็บแทงบอล วิธีฝากเงิน เทคนิคการเดิมพันที่ได้ผล อัปเดต 2026',
  alternates: pageAlternates(PAGE_URL),
  openGraph: {
    title: `แทงบอลออนไลน์ - วิธีเล่น ขั้นตอน เทคนิค | ${SITE_NAME}`,
    description:
      'เรียนรู้การแทงบอลออนไลน์ตั้งแต่เริ่มต้น สมัครสมาชิก ฝากเงิน เลือกเกม และวิธีถอนเงินที่ถูกต้อง',
    type: 'website',
    url: PAGE_URL,
    locale: 'th_TH',
  },
}

const faqs = [
  {
    question: 'แทงบอลออนไลน์ต้องสมัครสมาชิกไหม?',
    answer:
      'ใช่ ทุกเว็บแทงบอลออนไลน์ต้องการการสมัครสมาชิกก่อน โดยทั่วไปใช้เวลาไม่เกิน 3-5 นาที กรอกข้อมูลพื้นฐาน เบอร์โทรศัพท์ และข้อมูลบัญชีธนาคารสำหรับฝาก-ถอน',
  },
  {
    question: 'แทงบอลออนไลน์ฝากขั้นต่ำเท่าไหร่?',
    answer:
      'ส่วนใหญ่เว็บแทงบอลออนไลน์รับฝากขั้นต่ำ 100-300 บาท แต่มีบางเว็บที่รับฝากขั้นต่ำเพียง 50 บาท และรับแทงบอลขั้นต่ำ 10 บาทต่อบิล',
  },
  {
    question: 'แทงบอลสดหรือ Live Betting คืออะไร?',
    answer:
      'แทงบอลสด คือ การเดิมพันขณะที่การแข่งขันกำลังดำเนินอยู่ ราคาและอัตราต่อรองจะเปลี่ยนแปลงตามสถานการณ์ในสนาม เป็นตัวเลือกที่น่าตื่นเต้นแต่ต้องการการตัดสินใจที่เร็วและแม่นยำ',
  },
  {
    question: 'การแทงบอลออนไลน์ปลอดภัยไหม?',
    answer:
      'ความปลอดภัยขึ้นอยู่กับเว็บที่เลือก ควรเลือกเว็บที่มีใบอนุญาต ใช้ระบบเข้ารหัส SSL และมีประวัติการจ่ายเงินที่ดี ตรวจสอบรีวิวจากผู้ใช้จริงก่อนสมัครเสมอ',
  },
  {
    question: 'แทงบอลบนมือถือได้ไหม?',
    answer:
      'ได้ เว็บแทงบอลออนไลน์ปัจจุบันรองรับทั้ง iOS และ Android ผ่านเบราว์เซอร์มือถือหรือแอปพลิเคชัน สามารถเล่นได้ทุกที่ตราบใดที่มีอินเทอร์เน็ต',
  },
  {
    question: 'โบนัสต้อนรับ Rollover คืออะไร ควรรับไหม?',
    answer:
      'Rollover คือ เงื่อนไขที่กำหนดให้ต้องหมุนเงินโบนัสกี่เท่าก่อนถอนได้ เช่น โบนัส 200 บาท Rollover 5x หมายความว่าต้องเดิมพันรวม 1,000 บาทก่อน ควรรับโบนัสที่มี Rollover ไม่เกิน 5-8 เท่า และหลีกเลี่ยงโบนัสที่ Rollover เกิน 20 เท่า',
  },
  {
    question: 'วิธีถอนเงินแทงบอลออนไลน์ทำอย่างไร?',
    answer:
      'เข้าสู่ระบบ ไปที่เมนูถอนเงิน เลือกธนาคาร กรอกจำนวนเงิน และยืนยัน เว็บที่ดีจะโอนเงินเข้าบัญชีภายใน 5-30 นาที ควรตรวจสอบว่าบัญชีธนาคารที่ลงทะเบียนตรงกับชื่อตนเองก่อนถอน',
  },
]

const breadcrumbs = [
  { name: 'แทงบอล', url: SITE_URL },
  { name: 'แทงบอลออนไลน์', url: PAGE_URL },
]

export default function TangBallOnlinePage() {
  const schemas = [
    webPageSchema({
      name: 'แทงบอลออนไลน์ - วิธีเล่น ขั้นตอนสมัคร และเทคนิคสำหรับมือใหม่ 2026',
      description:
        'คู่มือแทงบอลออนไลน์ฉบับสมบูรณ์ ขั้นตอนสมัครเว็บแทงบอล วิธีฝากเงิน เทคนิคการเดิมพันที่ได้ผล',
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
        <h1>แทงบอลออนไลน์ - วิธีเล่น ขั้นตอนสมัคร และเทคนิคสำหรับมือใหม่ 2026</h1>

        <p className="text-lg text-gray-600 mt-3 mb-6">
          <strong>แทงบอลออนไลน์</strong>เปิดโอกาสให้ทุกคนสามารถเดิมพันฟุตบอลได้จากทุกที่ผ่านสมาร์ตโฟน
          บทความนี้รวบรวมขั้นตอนสมัครสมาชิก วิธีฝากเงิน และเทคนิคการเดิมพันอย่างละเอียด
        </p>

        <AuthorBio datePublished={DATE_PUBLISHED} dateModified={DATE_MODIFIED} />

        <div className="mt-10 space-y-10">
          <section>
            <h2>แทงบอลออนไลน์คืออะไร ต่างจากแบบดั้งเดิมอย่างไร</h2>
            <p className="mt-3">
              <strong>แทงบอลออนไลน์</strong> คือ การเดิมพันผลฟุตบอลผ่านแพลตฟอร์มดิจิทัล
              ซึ่งแตกต่างจากการแทงบอลแบบดั้งเดิมในหลายด้าน ทั้งความสะดวก ความหลากหลายของตลาด
              และอัตราต่อรองที่ดีกว่า กลับมาดู{' '}
              <Link href="/" className="text-brand underline font-medium">
                คู่มือแทงบอลฉบับสมบูรณ์
              </Link>{' '}
              เพื่อทำความเข้าใจประเภทการเดิมพันพื้นฐานก่อนเริ่มต้น
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3 text-sm">
              {[
                { label: 'เล่นได้ 24/7', icon: '○' },
                { label: 'ราคาดีกว่า', icon: '○' },
                { label: 'ตลาดหลากหลาย', icon: '○' },
                { label: 'ฝาก-ถอนเร็ว', icon: '○' },
                { label: 'รองรับมือถือ', icon: '○' },
                { label: 'โปรโมชันถี่', icon: '○' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <span className="text-green-600">{item.icon}</span>
                  <span className="font-medium text-gray-800">{item.label}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>ขั้นตอนการสมัคร แทงบอลออนไลน์</h2>
            <ol className="mt-4 space-y-4">
              {[
                {
                  step: 'เลือก เว็บแทงบอลออนไลน์ ที่น่าเชื่อถือ',
                  detail: 'ตรวจสอบใบอนุญาต รีวิวผู้ใช้ และความเร็วในการถอนเงิน ดูรายละเอียดเพิ่มเติมในหน้า เว็บแทงบอล ของเรา',
                },
                {
                  step: 'กรอกฟอร์มสมัครสมาชิก',
                  detail: 'ใส่ชื่อ นามสกุล เบอร์โทรศัพท์ และอีเมล โดยใช้ข้อมูลจริงเพื่อป้องกันปัญหาการถอนเงิน',
                },
                {
                  step: 'ยืนยันตัวตนผ่าน OTP',
                  detail: 'รับรหัส OTP ทาง SMS แล้วกรอกเพื่อยืนยันบัญชี ใช้เวลาไม่เกิน 1 นาที',
                },
                {
                  step: 'เพิ่มบัญชีธนาคารสำหรับฝาก-ถอน',
                  detail: 'ลงทะเบียนบัญชีธนาคารของตนเอง เว็บส่วนใหญ่ไม่อนุญาตให้ถอนเงินไปยังบัญชีที่ไม่ใช่ชื่อตนเอง',
                },
                {
                  step: 'ฝากเงินครั้งแรกและรับโบนัส',
                  detail: 'หลายเว็บมีโบนัสต้อนรับสมาชิกใหม่ 20-100% อ่านเงื่อนไข Rollover ให้ละเอียดก่อนรับโบนัส',
                },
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
            <h2>ช่องทางฝาก-ถอนเงินที่พบบ่อย</h2>
            <p className="mt-3">เว็บแทงบอลออนไลน์ส่วนใหญ่รองรับช่องทางการเงินดังนี้</p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm border-collapse border border-gray-200">
                <caption className="sr-only">ช่องทางฝาก-ถอนเงินและความเร็ว</caption>
                <thead className="bg-brand text-white">
                  <tr>
                    <th className="p-3 text-left border border-gray-300">ช่องทาง</th>
                    <th className="p-3 text-left border border-gray-300">เวลาฝาก</th>
                    <th className="p-3 text-left border border-gray-300">เวลาถอน</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { method: 'โอนธนาคารไทย (อัตโนมัติ)', deposit: '1-5 นาที', withdraw: '5-30 นาที' },
                    { method: 'พร้อมเพย์', deposit: '1-5 นาที', withdraw: '5-30 นาที' },
                    { method: 'TrueMoney Wallet', deposit: 'ทันที', withdraw: '15-60 นาที' },
                    { method: 'โอนธนาคาร (แมนวล)', deposit: '5-30 นาที', withdraw: '30 นาที - 2 ชม.' },
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="p-3 border border-gray-200 font-medium">{row.method}</td>
                      <td className="p-3 border border-gray-200 text-green-700">{row.deposit}</td>
                      <td className="p-3 border border-gray-200 text-blue-700">{row.withdraw}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2>แทงบอลสด (Live Betting) คืออะไร</h2>
            <p className="mt-3">
              <strong>แทงบอลสด</strong> หรือ In-Play Betting คือ การวางเดิมพันขณะที่เกมกำลังดำเนินอยู่
              ราคาจะอัปเดตทุก 5-30 วินาทีตามสถานการณ์ในสนาม เช่น เมื่อทีมหนึ่งทำประตูได้ ราคาของทีมนั้นจะลดลงทันที
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: 'ข้อดีของ Live Betting',
                  points: [
                    'เห็นฟอร์มทีมจริงในเกมก่อนตัดสินใจ',
                    'โอกาสพบ Value Bet เมื่อราคาเคลื่อนไหวเร็ว',
                    'สามารถ Hedge เดิมพันก่อนหน้าได้',
                  ],
                  color: 'border-green-300 bg-green-50',
                  titleColor: 'text-green-800',
                },
                {
                  title: 'ข้อควรระวัง',
                  points: [
                    'ราคาเปลี่ยนเร็ว ต้องตัดสินใจภายในไม่กี่วินาที',
                    'อาจมีการหน่วงเวลา (Delay) 5-10 วินาที',
                    'อารมณ์ชั่ววูบทำให้แทงโดยไม่วิเคราะห์',
                  ],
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
            <h2>ประเภทโบนัสที่เว็บแทงบอลมักให้</h2>
            <div className="mt-4 space-y-3">
              {[
                {
                  type: 'โบนัสต้อนรับสมาชิกใหม่',
                  desc: 'โบนัส 20-100% ของยอดฝากครั้งแรก มักมี Rollover 5-10 เท่า เหมาะสำหรับผู้ที่วางแผนเดิมพันระยะยาว',
                  tag: 'พบบ่อย',
                  tagColor: 'bg-blue-100 text-blue-700',
                },
                {
                  type: 'คืนยอดเสีย (Cashback)',
                  desc: 'คืน 5-10% ของยอดเสียรายสัปดาห์หรือรายเดือน ไม่มีเงื่อนไข Rollover หรือมีเงื่อนไขต่ำมาก เป็นโบนัสที่ดีที่สุดสำหรับนักเดิมพันจริงจัง',
                  tag: 'แนะนำ',
                  tagColor: 'bg-green-100 text-green-700',
                },
                {
                  type: 'โบนัสโปรโมชันรายสัปดาห์',
                  desc: 'โบนัสพิเศษสำหรับการแข่งขันสำคัญ เช่น UCL, World Cup มักมีเงื่อนไข Rollover ต่ำ 1-3 เท่า',
                  tag: 'ตามโอกาส',
                  tagColor: 'bg-yellow-100 text-yellow-700',
                },
              ].map((item) => (
                <div key={item.type} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-gray-900 text-sm">{item.type}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${item.tagColor}`}>{item.tag}</span>
                  </div>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>เทคนิคการแทงบอลออนไลน์ที่ได้ผล</h2>
            <p className="mt-3">
              นักเดิมพันที่ประสบความสำเร็จส่วนใหญ่มีระบบที่ชัดเจน ไม่ได้อาศัยโชคชะตา
            </p>
            <div className="mt-4 space-y-4">
              {[
                {
                  title: 'Value Betting',
                  desc: 'มองหาการเดิมพันที่ราคาตลาดสูงกว่าความน่าจะเป็นที่แท้จริง เช่น หากคุณคิดว่าทีมมีโอกาสชนะ 60% แต่ราคาให้ผลตอบแทนเหมือนกับ 50% นั้นคือ Value Bet',
                },
                {
                  title: 'Bankroll Management',
                  desc: 'ไม่เดิมพันเกิน 2-5% ของทุนทั้งหมดต่อบิล วิธีนี้ช่วยให้อยู่รอดในช่วงที่แพ้ติดกัน 10-15 บิล ซึ่งเป็นเรื่องปกติแม้แต่นักวิเคราะห์มืออาชีพ',
                },
                {
                  title: 'Line Shopping',
                  desc: 'เปรียบเทียบราคาจากหลายเว็บก่อนวางเดิมพัน ราคาต่างกัน 0.05-0.1 ดูน้อย แต่สะสมระยะยาวสร้างความแตกต่างมาก ควรมีบัญชีอย่างน้อย 2-3 เว็บ',
                },
                {
                  title: 'เดิมพันเฉพาะลีกที่รู้จักดี',
                  desc: 'ข้อมูลเชิงลึกเกี่ยวกับลีกใดลีกหนึ่งมีค่ามากกว่าการรู้จักลีกทั้งหมดแบบผิวเผิน เลือก 2-3 ลีกที่ติดตามเป็นประจำ',
                },
              ].map((item) => (
                <div key={item.title} className="p-4 border-l-4 border-brand bg-brand-light rounded-r-lg">
                  <h3 className="font-bold text-gray-900">{item.title}</h3>
                  <p className="text-sm text-gray-700 mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>แทงบอลผ่านมือถือ vs เว็บเบราว์เซอร์</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm border-collapse border border-gray-200">
                <caption className="sr-only">เปรียบเทียบการแทงบอลผ่านมือถือและเบราว์เซอร์</caption>
                <thead className="bg-brand text-white">
                  <tr>
                    <th className="p-3 text-left border border-gray-300">ด้าน</th>
                    <th className="p-3 text-left border border-gray-300">แอปมือถือ</th>
                    <th className="p-3 text-left border border-gray-300">เว็บเบราว์เซอร์</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { aspect: 'ความเร็ว', app: 'เร็วกว่า', web: 'ขึ้นกับเน็ต' },
                    { aspect: 'การแจ้งเตือน', app: 'มีแจ้งเตือน Push', web: 'ไม่มี' },
                    { aspect: 'ความปลอดภัย', app: 'ดี (Biometric)', web: 'ดี (2FA)' },
                    { aspect: 'อัปเดตราคา Live', app: 'เร็วมาก', web: 'ขึ้นกับเบราว์เซอร์' },
                    { aspect: 'พื้นที่เก็บข้อมูล', app: 'ใช้พื้นที่โทรศัพท์', web: 'ไม่ต้องติดตั้ง' },
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="p-3 border border-gray-200 font-medium">{row.aspect}</td>
                      <td className="p-3 border border-gray-200">{row.app}</td>
                      <td className="p-3 border border-gray-200">{row.web}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2>อ่านเพิ่มเติม</h2>
            <p className="mt-3">
              ก่อนเริ่มต้น ควรเลือก{' '}
              <Link href="/web-tang-ball" className="text-brand underline font-medium">
                เว็บแทงบอลที่น่าเชื่อถือ
              </Link>{' '}
              และหากทุนมีจำกัด ดูตัวเลือก{' '}
              <Link href="/tang-ball-min-10" className="text-brand underline font-medium">
                แทงบอลขั้นต่ำ 10 บาท
              </Link>{' '}
              หรือศึกษา{' '}
              <Link href="/วิธีอ่านราคาบอล" className="text-brand underline font-medium">
                วิธีอ่านราคาบอล
              </Link>{' '}
              ก่อนเริ่มเดิมพัน
            </p>
          </section>
        </div>

        <FAQSection items={faqs} />
        <InternalLinks currentHref="/tang-ball-online" />
      </article>
    </>
  )
}
