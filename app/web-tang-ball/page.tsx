import type { Metadata } from 'next'
import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import Breadcrumb from '@/components/Breadcrumb'
import FAQSection from '@/components/FAQSection'
import AuthorBio from '@/components/AuthorBio'
import InternalLinks from '@/components/InternalLinks'
import { webPageSchema, faqSchema, breadcrumbSchema } from '@/lib/schema'
import { SITE_URL, SITE_NAME, CLUSTER_PAGES, pageAlternates } from '@/lib/constants'

const { datePublished: DATE_PUBLISHED, dateModified: DATE_MODIFIED } = CLUSTER_PAGES.find((p) => p.href === '/web-tang-ball')!
const PAGE_URL = `${SITE_URL}/web-tang-ball`

export const metadata: Metadata = {
  title: 'เว็บแทงบอล - เกณฑ์เลือกเว็บที่ดี น่าเชื่อถือ และจ่ายจริง 2026',
  description:
    'วิธีเลือกเว็บแทงบอลที่ดีที่สุด ตรวจสอบใบอนุญาต ระบบฝาก-ถอน และรีวิวจากผู้ใช้จริง อัปเดต 2026',
  alternates: pageAlternates(PAGE_URL),
  openGraph: {
    title: `เว็บแทงบอล - วิธีเลือกเว็บที่น่าเชื่อถือ | ${SITE_NAME}`,
    description:
      'เกณฑ์สำคัญในการเลือกเว็บแทงบอลออนไลน์ที่ปลอดภัย จ่ายจริง และคุ้มค่าที่สุด',
    type: 'website',
    url: PAGE_URL,
    locale: 'th_TH',
  },
}

const faqs = [
  {
    question: 'เว็บแทงบอลที่ดีต้องมีใบอนุญาตจากที่ไหน?',
    answer:
      'เว็บที่น่าเชื่อถือมักได้รับใบอนุญาตจากหน่วยงานกำกับดูแลที่ได้รับการยอมรับ เช่น PAGCOR (ฟิลิปปินส์), Isle of Man, Malta Gaming Authority หรือ Curaçao eGaming การมีใบอนุญาตหมายความว่าเว็บต้องปฏิบัติตามมาตรฐานที่กำหนดและสามารถตรวจสอบได้',
  },
  {
    question: 'เว็บแทงบอลถอนเงินภายในกี่ชั่วโมง?',
    answer:
      'เว็บที่ดีส่วนใหญ่ประมวลผลการถอนภายใน 5-30 นาทีสำหรับการโอนผ่านธนาคาร และไม่เกิน 24 ชั่วโมงในกรณีปกติ หากเว็บใดใช้เวลามากกว่า 3 วันโดยไม่มีเหตุผลชัดเจน ควรระวัง',
  },
  {
    question: 'เว็บแทงบอลใหม่ปลอดภัยไหม?',
    answer:
      'เว็บใหม่มีความเสี่ยงสูงกว่าเว็บเก่า ควรตรวจสอบว่ามีใบอนุญาต ใช้ SSL เข้ารหัสข้อมูล และมีรีวิวจากผู้ใช้จริง อย่างน้อย 6 เดือนหลังเปิดให้บริการก่อนจะประเมินความน่าเชื่อถือได้',
  },
  {
    question: 'ควรมีบัญชีกับหลายเว็บแทงบอลไหม?',
    answer:
      'แนะนำให้มีอย่างน้อย 2-3 เว็บ เพื่อเปรียบเทียบราคา (Line Shopping) และใช้โปรโมชันที่ดีที่สุดในแต่ละโอกาส แต่ไม่ควรมีมากเกินไปจนจัดการไม่ไหว',
  },
  {
    question: 'เว็บแทงบอลรองรับการฝากเงินผ่านช่องทางใดบ้าง?',
    answer:
      'เว็บส่วนใหญ่รองรับการโอนผ่านธนาคารไทยทุกธนาคาร พร้อมเพย์ และบางเว็บรองรับ TrueMoney Wallet เกณฑ์ที่ควรให้ความสำคัญคือระบบฝากอัตโนมัติที่ไม่ต้องรอแอดมินยืนยัน',
  },
  {
    question: 'ค่าน้ำหรือ Overround ของเว็บแทงบอลคืออะไร?',
    answer:
      'ค่าน้ำคือส่วนต่างที่เว็บหักเป็นกำไร คำนวณจาก 100 หารด้วยอัตราต่อรองของทั้งสองฝั่งรวมกัน เว็บที่ดีมีค่าน้ำรวม 102-105% หมายความว่าหักกำไรเว็บ 2-5% เว็บที่ค่าน้ำ 110%+ ถือว่าแพงมาก',
  },
  {
    question: 'ทำอย่างไรถ้าเว็บแทงบอลไม่ยอมจ่ายเงิน?',
    answer:
      'ขั้นแรกติดต่อ Live Chat อธิบายปัญหาและขอเอกสารยืนยัน หากไม่ได้รับการแก้ไขภายใน 48 ชั่วโมง โพสต์รีวิวบนเว็บอิสระและแจ้งไปยังหน่วยงานออกใบอนุญาตของเว็บนั้น เพื่อป้องกันปัญหา ควรทดสอบถอนเงินจำนวนเล็กน้อยก่อนเสมอ',
  },
]

const breadcrumbs = [
  { name: 'แทงบอล', url: SITE_URL },
  { name: 'เว็บแทงบอล', url: PAGE_URL },
]

export default function WebTangBallPage() {
  const schemas = [
    webPageSchema({
      name: 'เว็บแทงบอล - เกณฑ์เลือกเว็บที่ดี น่าเชื่อถือ และจ่ายจริง 2026',
      description:
        'วิธีเลือกเว็บแทงบอลที่ดีที่สุด ตรวจสอบใบอนุญาต ระบบฝาก-ถอน และรีวิวจากผู้ใช้จริง',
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
        <h1>เว็บแทงบอล - เกณฑ์เลือกเว็บที่ดี น่าเชื่อถือ และจ่ายจริง 2026</h1>

        <p className="text-lg text-gray-600 mt-3 mb-6">
          การเลือก<strong>เว็บแทงบอล</strong>ที่ถูกต้องเป็นก้าวแรกที่สำคัญที่สุด
          คู่มือนี้รวมเกณฑ์ที่ต้องตรวจสอบก่อนสมัคร ตั้งแต่ใบอนุญาตไปจนถึงระบบการเงิน
        </p>

        <AuthorBio datePublished={DATE_PUBLISHED} dateModified={DATE_MODIFIED} />

        <div className="mt-10 space-y-10">
          <section>
            <h2>เกณฑ์หลักในการเลือกเว็บแทงบอล</h2>
            <p className="mt-3">
              ก่อนสมัครเว็บใด ควรตรวจสอบ 5 ข้อนี้เสมอ ซึ่งสอดคล้องกับเทคนิคที่กล่าวถึงใน{' '}
              <Link href="/" className="text-brand underline font-medium">
                คู่มือแทงบอลฉบับสมบูรณ์
              </Link>
            </p>
            <div className="mt-5 space-y-4">
              {[
                {
                  no: '1',
                  title: 'ใบอนุญาตและหน่วยงานกำกับดูแล',
                  desc: 'ตรวจสอบว่าเว็บได้รับใบอนุญาตจากหน่วยงานที่น่าเชื่อถือ มักแสดงอยู่ที่ footer ของเว็บไซต์ คลิกลิงก์ใบอนุญาตเพื่อยืนยันความถูกต้อง ใบอนุญาตที่น่าเชื่อถือ ได้แก่ PAGCOR, Malta Gaming Authority, Isle of Man',
                },
                {
                  no: '2',
                  title: 'อายุและประวัติของเว็บ',
                  desc: 'เว็บที่เปิดให้บริการมากกว่า 3 ปีและมีประวัติการจ่ายเงินที่ดี มีความน่าเชื่อถือสูงกว่าเว็บใหม่อย่างมีนัยสำคัญ ตรวจสอบ Domain Age ด้วยเครื่องมือ Whois',
                },
                {
                  no: '3',
                  title: 'ระบบฝาก-ถอนอัตโนมัติ',
                  desc: 'เว็บที่ดีมีระบบฝากเงินอัตโนมัติที่เครดิตเข้าบัญชีภายใน 1-5 นาที และถอนเงินภายใน 30 นาทีในช่วงเวลาปกติ ระบบอัตโนมัติลดความเสี่ยงจากการโกงโดยเจ้าหน้าที่',
                },
                {
                  no: '4',
                  title: 'อัตราต่อรองและค่าน้ำ',
                  desc: 'เปรียบเทียบ odds กับเว็บมาตรฐาน ค่าน้ำรวมที่ดีไม่ควรเกิน 105% ต่อตลาด ค่าน้ำที่ต่างกัน 0.1-0.2% ดูเล็กน้อย แต่ส่งผลอย่างมากในระยะยาวสำหรับผู้เดิมพันประจำ',
                },
                {
                  no: '5',
                  title: 'ระบบ Live Chat และซัพพอร์ต',
                  desc: 'ทดสอบ Live Chat ก่อนสมัคร ถ้าตอบไวและแก้ปัญหาได้จริง แสดงว่าทีมงานพร้อมช่วยเหลือเมื่อมีปัญหาจริง เว็บที่ดีมีซัพพอร์ตตลอด 24 ชั่วโมง',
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
            <h2>วิธีเปรียบเทียบอัตราต่อรองระหว่างเว็บ</h2>
            <p className="mt-3">
              การมีบัญชีหลายเว็บช่วยให้เปรียบเทียบราคาได้ก่อนวางเดิมพันทุกครั้ง ตัวอย่างผลประโยชน์จริง
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm border-collapse border border-gray-200">
                <caption className="sr-only">ตัวอย่างเปรียบเทียบอัตราต่อรองระหว่างเว็บแทงบอล</caption>
                <thead className="bg-brand text-white">
                  <tr>
                    <th className="p-3 text-left border border-gray-300">เว็บ</th>
                    <th className="p-3 text-left border border-gray-300">ทีม A (-0.5)</th>
                    <th className="p-3 text-left border border-gray-300">ทีม B (+0.5)</th>
                    <th className="p-3 text-left border border-gray-300">ค่าน้ำรวม</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { site: 'เว็บ A', odds1: '1.88', odds2: '2.05', juice: '103.8%' },
                    { site: 'เว็บ B', odds1: '1.92', odds2: '2.00', juice: '102.1%' },
                    { site: 'เว็บ C (ดีที่สุด)', odds1: '1.95', odds2: '1.98', juice: '101.5%' },
                  ].map((row, i) => (
                    <tr key={i} className={i === 2 ? 'bg-green-50' : i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="p-3 border border-gray-200 font-medium">{row.site}</td>
                      <td className="p-3 border border-gray-200">{row.odds1}</td>
                      <td className="p-3 border border-gray-200">{row.odds2}</td>
                      <td className="p-3 border border-gray-200">{row.juice}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-gray-500">ค่าน้ำยิ่งต่ำยิ่งดีสำหรับผู้เดิมพัน ต่างกันเพียง 2% สะสมในระยะยาวสร้างความต่างกันมาก</p>
          </section>

          <section>
            <h2>ทำความเข้าใจเงื่อนไขโบนัส Rollover</h2>
            <p className="mt-3">
              Rollover หรือ Wagering Requirement คือจำนวนครั้งที่ต้องเดิมพันโบนัสก่อนถอนได้
              ตัวอย่าง: โบนัส 300 บาท Rollover 5x = ต้องเดิมพันรวม 1,500 บาทก่อนถอน
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {[
                { level: 'Rollover 1-5x', verdict: 'ดี - รับได้', color: 'border-green-300 bg-green-50 text-green-800' },
                { level: 'Rollover 6-10x', verdict: 'ปานกลาง - ควรอ่านเงื่อนไข', color: 'border-yellow-300 bg-yellow-50 text-yellow-800' },
                { level: 'Rollover 11x+', verdict: 'ระวัง - อาจไม่คุ้ม', color: 'border-red-300 bg-red-50 text-red-800' },
              ].map((item) => (
                <div key={item.level} className={`p-4 border rounded-lg ${item.color}`}>
                  <p className="font-bold text-sm">{item.level}</p>
                  <p className="text-sm mt-1">{item.verdict}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>สัญญาณเตือนที่ควรหลีกเลี่ยง</h2>
            <p className="mt-3">เว็บแทงบอลที่ไม่น่าเชื่อถือมักมีพฤติกรรมเหล่านี้</p>
            <ul className="mt-4 space-y-3">
              {[
                'ไม่มีใบอนุญาตหรือแสดงเพียงภาพใบอนุญาตที่ตรวจสอบไม่ได้',
                'โบนัสสูงเกินจริง เช่น 200-500% โดยมีเงื่อนไข Rollover สูง 30x ขึ้นไป',
                'ถอนเงินช้าเกิน 3 วันโดยไม่มีเหตุผล หรือตั้งข้อกล่าวหาโกงเมื่อถึงยอดถอนใหญ่',
                'ไม่มีเลขบัญชีธนาคารชัดเจน หรือให้โอนเงินส่วนตัว',
                'รีวิวที่พบทางออนไลน์ล้วนเป็นรีวิวดีทั้งหมด ไม่มีรีวิวเชิงลบเลย',
                'เว็บถูก Block บ่อยครั้งและต้องเปลี่ยน URL ใหม่เรื่อย ๆ',
                'ไม่มีระบบ 2FA หรือระบบความปลอดภัยที่ชัดเจน',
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
            <h2>ประเภทเว็บแทงบอลที่มีในตลาด</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: 'เว็บตรงต่างประเทศ',
                  desc: 'ได้รับใบอนุญาตจากต่างประเทศ อัตราต่อรองดี ตลาดหลากหลาย เหมาะกับนักเดิมพันที่ต้องการมาตรฐานสูงสุด มักมีค่าน้ำต่ำที่สุด',
                  badge: 'แนะนำ',
                  badgeColor: 'bg-green-100 text-green-700',
                },
                {
                  title: 'เว็บเอเย่นต์ไทย',
                  desc: 'ใช้ระบบยูสเซอร์ที่สมัครผ่านเอเย่นต์ ฝาก-ถอนสะดวก แต่ความโปร่งใสต่ำกว่าเว็บตรง ควรตรวจสอบประวัติเอเย่นต์ให้ดีก่อน',
                  badge: 'ระวัง',
                  badgeColor: 'bg-yellow-100 text-yellow-700',
                },
                {
                  title: 'เว็บคาสิโนออนไลน์ที่มีสปอร์ตบุ๊ค',
                  desc: 'แพลตฟอร์มขนาดใหญ่ที่รวมคาสิโนและกีฬา ตลาดกีฬาอาจน้อยกว่าเว็บเฉพาะทาง แต่มีโปรโมชันหลากหลายและระบบที่เสถียรกว่า',
                  badge: 'ทั่วไป',
                  badgeColor: 'bg-blue-100 text-blue-700',
                },
                {
                  title: 'เว็บแทงบอลมือถือ',
                  desc: 'ออกแบบเพื่อมือถือโดยเฉพาะ ประสบการณ์ใช้งานดี เหมาะกับผู้ที่เล่นผ่านสมาร์ตโฟนเป็นหลัก มักมีแอปให้ดาวน์โหลด',
                  badge: 'สะดวก',
                  badgeColor: 'bg-purple-100 text-purple-700',
                },
              ].map((item) => (
                <div key={item.title} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold text-gray-900">{item.title}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${item.badgeColor}`}>
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>ขั้นตอนตรวจสอบเว็บแทงบอลก่อนสมัคร</h2>
            <ol className="mt-4 space-y-3">
              {[
                'ค้นหารีวิวใน Google ด้วยชื่อเว็บ + "รีวิว" หรือ "โกง" เพื่อดูประสบการณ์จริงจากผู้ใช้',
                'ตรวจสอบ Domain Age ด้วยเครื่องมือเช่น whois.domaintools.com ควรเปิดมากกว่า 2 ปี',
                'คลิกลิงก์ใบอนุญาตที่แสดงใน footer และยืนยันว่าเชื่อมไปยังเว็บหน่วยงานจริง',
                'ทดสอบ Live Chat โดยถามคำถามเกี่ยวกับขั้นตอนถอนเงินและเงื่อนไขโบนัส',
                'ฝากเงินขั้นต่ำก่อน และทดสอบถอนเงินจำนวนเล็กน้อยก่อนฝากจำนวนมาก',
                'ตรวจสอบว่าเว็บใช้ SSL (https://) และมีระบบยืนยัน 2 ขั้นตอน',
              ].map((step, i) => (
                <li key={i} className="flex gap-3 items-start text-sm">
                  <span className="mt-0.5 w-6 h-6 rounded-full bg-brand text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-gray-700">{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2>เริ่มต้นแทงบอลออนไลน์อย่างปลอดภัย</h2>
            <p className="mt-3">
              เมื่อเลือกเว็บได้แล้ว ศึกษาขั้นตอนสมัครและเทคนิคการเดิมพันเพิ่มเติมได้ที่{' '}
              <Link href="/tang-ball-online" className="text-brand underline font-medium">
                แทงบอลออนไลน์ - วิธีเล่นและขั้นตอนสมัคร
              </Link>{' '}
              หากมีทุนจำกัด ดูตัวเลือก{' '}
              <Link href="/tang-ball-min-10" className="text-brand underline font-medium">
                แทงบอลขั้นต่ำ 10 บาท
              </Link>{' '}
              และศึกษา{' '}
              <Link href="/วิธีอ่านราคาบอล" className="text-brand underline font-medium">
                วิธีอ่านราคาบอล
              </Link>{' '}
              ก่อนเริ่มเดิมพันครั้งแรก
            </p>
          </section>
        </div>

        <FAQSection items={faqs} />
        <InternalLinks currentHref="/web-tang-ball" />
      </article>
    </>
  )
}
