import type { Metadata } from 'next'
import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import Breadcrumb from '@/components/Breadcrumb'
import FAQSection from '@/components/FAQSection'
import AuthorBio from '@/components/AuthorBio'
import InternalLinks from '@/components/InternalLinks'
import { webPageSchema, faqSchema, breadcrumbSchema } from '@/lib/schema'
import { SITE_URL, SITE_NAME, BLOG_POSTS, CLUSTER_PAGES, pageAlternates } from '@/lib/constants'

const { datePublished: DATE_PUBLISHED, dateModified: DATE_MODIFIED } = CLUSTER_PAGES.find((p) => p.href === '/')!
const PAGE_URL = SITE_URL

export const metadata: Metadata = {
  title: 'แทงบอล - คู่มือฉบับสมบูรณ์ เทคนิค วิธีเล่น 2026',
  description:
    'รู้จักกับการแทงบอลออนไลน์ ประเภทการเดิมพัน Asian Handicap, Over/Under, 1X2 วิธีอ่านราคาบอล และเทคนิคสำหรับผู้เริ่มต้น อัปเดต 2026',
  alternates: pageAlternates(PAGE_URL),
  openGraph: {
    title: `แทงบอล - คู่มือฉบับสมบูรณ์ | ${SITE_NAME}`,
    description:
      'ศึกษาการแทงบอลออนไลน์อย่างครบถ้วน ตั้งแต่พื้นฐาน ประเภทการเดิมพัน ไปจนถึงเทคนิคการวิเคราะห์ราคา',
    type: 'website',
    url: PAGE_URL,
    locale: 'th_TH',
  },
}

const faqs = [
  {
    question: 'แทงบอลออนไลน์คืออะไร?',
    answer:
      'แทงบอลออนไลน์ คือ การเดิมพันผลการแข่งขันฟุตบอลผ่านเว็บไซต์หรือแอปพลิเคชันบนอินเทอร์เน็ต โดยสามารถเลือกเดิมพันได้หลายรูปแบบ เช่น ผลแพ้-ชนะ, จำนวนประตู, ต่อรองราคา และอื่น ๆ',
  },
  {
    question: 'Asian Handicap คืออะไร?',
    answer:
      'Asian Handicap หรือการแทงบอลแบบต่อรอง คือ รูปแบบการเดิมพันที่ให้ทีมอ่อนกว่าได้รับประตูต่อจากทีมเต็ง เพื่อสร้างความสมดุลในการแข่งขัน เช่น ทีม A ต่อ 0.5 หมายความว่าทีม A ต้องชนะเท่านั้นถึงจะชนะการเดิมพัน',
  },
  {
    question: 'Over/Under คืออะไร?',
    answer:
      'Over/Under คือ การเดิมพันจำนวนประตูรวมในเกม โดยผู้เดิมพันต้องทายว่าประตูรวมจะมากกว่า (Over) หรือน้อยกว่า (Under) เส้นที่เว็บกำหนด เช่น 2.5 ประตู หากผลออกมา 3 ประตู ผู้ที่เลือก Over จะชนะ',
  },
  {
    question: 'แทงบอลต้องใช้เงินขั้นต่ำเท่าไหร่?',
    answer:
      'ขั้นต่ำขึ้นอยู่กับแต่ละเว็บ บางเว็บรับแทงบอลขั้นต่ำเพียง 10 บาทต่อบิล เหมาะสำหรับผู้เริ่มต้นที่ยังไม่มั่นใจ และต้องการฝึกประสบการณ์ก่อนด้วยทุนน้อย',
  },
  {
    question: 'Parlay คืออะไร แตกต่างจากแทงบอลเดี่ยวอย่างไร?',
    answer:
      'Parlay คือ การแทงบอลหลายคู่ในบิลเดียว โดยอัตราต่อรองจะคูณกันทุกคู่ ทำให้กำไรสูงกว่าแทงบอลเดี่ยวมาก แต่ต้องถูกทุกคู่ถึงจะได้เงิน หากผิดแม้เพียงคู่เดียวก็แพ้ทั้งบิล',
  },
  {
    question: 'วิธีเลือกเว็บแทงบอลที่น่าเชื่อถือทำอย่างไร?',
    answer:
      'ตรวจสอบ 4 สิ่งหลัก: (1) ใบอนุญาตจากหน่วยงานกำกับดูแลที่ได้รับการยอมรับ (2) รีวิวจากผู้ใช้จริงในฟอรัมอิสระ (3) อายุของเว็บไซต์ (ควรเกิน 3 ปี) (4) ระบบการฝาก-ถอนเงินที่รวดเร็วและโปร่งใส',
  },
  {
    question: 'ค่าน้ำหรือ Juice คืออะไร?',
    answer:
      'ค่าน้ำ คือ ส่วนต่างที่เว็บแทงบอลหักจากการเดิมพันเพื่อเป็นกำไร เช่น ถ้าค่าน้ำ 5% หมายความว่าคุณต้องชนะ 52.4% ของบิลทั้งหมดจึงจะเสมอทุน การเลือกเว็บที่มีค่าน้ำต่ำกว่าจะช่วยเพิ่มผลตอบแทนในระยะยาว',
  },
  {
    question: 'วิธีวิเคราะห์บอลก่อนแทงควรดูอะไรบ้าง?',
    answer:
      'ดูข้อมูลหลัก 5 ด้าน: (1) ฟอร์ม 5 เกมล่าสุดของแต่ละทีม (2) ผลประจำหน้า Head-to-Head ย้อนหลัง 5 ปี (3) รายชื่อผู้บาดเจ็บและแขวนบัตร (4) แรงจูงใจ เช่น ต้องชนะเพื่อหนีตกชั้นหรือคว้าแชมป์ (5) สภาพสนามและสภาพอากาศ',
  },
]

const breadcrumbs = [
  { name: 'หน้าหลัก', url: SITE_URL },
  { name: 'แทงบอล', url: PAGE_URL },
]

export default function PillarPage() {
  const schemas = [
    webPageSchema({
      name: 'แทงบอล - คู่มือฉบับสมบูรณ์ เทคนิค วิธีเล่น 2026',
      description:
        'รู้จักกับการแทงบอลออนไลน์ ประเภทการเดิมพัน Asian Handicap, Over/Under, 1X2 วิธีอ่านราคาบอล และเทคนิคสำหรับผู้เริ่มต้น',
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
        <h1>แทงบอล - คู่มือฉบับสมบูรณ์ เทคนิค วิธีเล่น 2026</h1>

        <p className="text-lg text-gray-600 mt-3 mb-6">
          การ<strong>แทงบอล</strong>เป็นหนึ่งในรูปแบบการเดิมพันกีฬาที่ได้รับความนิยมสูงสุดในเอเชียตะวันออกเฉียงใต้
          คู่มือนี้รวบรวมข้อมูลพื้นฐาน ประเภทการเดิมพัน วิธีอ่านราคา และเทคนิคที่ควรรู้สำหรับผู้เริ่มต้น
        </p>

        <AuthorBio datePublished={DATE_PUBLISHED} dateModified={DATE_MODIFIED} />

        <div className="mt-10 space-y-10">
          <section>
            <h2>แทงบอลคืออะไร</h2>
            <p className="mt-3">
              <strong>แทงบอล</strong> คือ การเดิมพันผลการแข่งขันฟุตบอล ผู้เดิมพันจะวิเคราะห์ทีม
              ฟอร์ม และปัจจัยต่าง ๆ เพื่อทำนายผลและเดิมพันเงินตามความเชื่อมั่นของตน
              ปัจจุบันสามารถทำได้ผ่าน{' '}
              <Link href="/tang-ball-online" className="text-brand underline font-medium">
                แทงบอลออนไลน์
              </Link>{' '}
              บน<Link href="/web-tang-ball" className="text-brand underline font-medium">เว็บแทงบอล</Link>ได้ตลอด 24 ชั่วโมง
            </p>
            <p className="mt-3 text-gray-700">
              ตลาดแทงบอลออนไลน์ในเอเชียมีมูลค่าหลายแสนล้านบาทต่อปี โดยการแข่งขันยอดนิยมที่มีตลาดการเดิมพันสูงสุด ได้แก่ UEFA Champions League, Premier League, La Liga และลีกไทย
              ผู้เดิมพันที่ประสบความสำเร็จในระยะยาวมักพึ่งพาการวิเคราะห์ข้อมูลมากกว่าการเดาสุ่ม
            </p>
          </section>

          <section>
            <h2>ประเภทการแทงบอลที่ควรรู้</h2>
            <p className="mt-3">มีรูปแบบการเดิมพันหลักที่นิยมใช้กัน ดังนี้</p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: 'Asian Handicap (AH)',
                  desc: 'การต่อรองราคาแบบเอเชีย ทีมเต็งให้ประตูกับทีมรอง ลดโอกาสผลเสมอ เป็นรูปแบบยอดนิยมในเอเชีย อัตราต่อรองจ่ายใกล้ 2.0 เสมอ',
                },
                {
                  title: 'Over/Under (OU)',
                  desc: 'เดิมพันจำนวนประตูรวม ง่ายต่อการวิเคราะห์จากสถิติการทำประตู เหมาะสำหรับผู้เริ่มต้น เส้นยอดนิยมคือ 2.5 และ 3.5 ประตู',
                },
                {
                  title: '1X2 (Full Time Result)',
                  desc: 'เดิมพันผลแพ้ ชนะ หรือเสมอ รูปแบบที่เข้าใจง่ายที่สุด มักใช้ในลีกยุโรป มี 3 ทางเลือก อัตราต่อรองสะท้อนโอกาสของแต่ละผล',
                },
                {
                  title: 'Parlay (สเต็ป)',
                  desc: 'รวมหลายคู่ในบิลเดียว อัตราต่อรองคูณกัน โอกาสกำไรสูงแต่ความเสี่ยงก็สูงกว่า ต้องถูกทุกคู่จึงจะได้เงิน',
                },
                {
                  title: 'Correct Score',
                  desc: 'ทายสกอร์แน่นอนของเกม อัตราต่อรองสูงมาก เช่น 1-0, 2-1 แต่ยากที่สุด เหมาะกับผู้ที่วิเคราะห์รูปแบบเกมได้ลึก',
                },
                {
                  title: 'Half Time / Full Time',
                  desc: 'ทายผลครึ่งแรกและครึ่งหลังแยกกัน หรือทายผลครึ่งเวลา เป็นตลาดที่มีอัตราต่อรองดีสำหรับนักวิเคราะห์ที่เชี่ยวชาญ',
                },
              ].map((item) => (
                <div key={item.title} className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                  <h3 className="text-base font-semibold text-brand mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-700">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>วิธีอ่านราคาบอล Asian Handicap</h2>
            <p className="mt-3">
              ราคา Handicap แสดงเป็นตัวเลขหน้าทีมเต็ง เช่น <code className="bg-gray-100 px-1 rounded">-0.5</code>{' '}
              หมายถึงทีมนั้นต้องชนะเท่านั้น ส่วน <code className="bg-gray-100 px-1 rounded">-0.25</code>{' '}
              หรือ <code className="bg-gray-100 px-1 rounded">-1/4</code> คือ ลูกครึ่ง ถ้าชนะได้เต็ม ถ้าเสมอได้ครึ่ง ถ้าแพ้เสียเต็ม
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm border-collapse border border-gray-200">
                <caption className="sr-only">ผลของ Asian Handicap แต่ละราคา เมื่อชนะ เสมอ หรือแพ้</caption>
                <thead className="bg-brand text-white">
                  <tr>
                    <th className="p-3 text-left border border-gray-300">ราคา</th>
                    <th className="p-3 text-left border border-gray-300">ชนะ</th>
                    <th className="p-3 text-left border border-gray-300">เสมอ</th>
                    <th className="p-3 text-left border border-gray-300">แพ้</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { price: '-0.5 (ลูกเดียว)', win: 'ได้เต็ม', draw: 'เสียเต็ม', lose: 'เสียเต็ม' },
                    { price: '-0.25 (ลูกครึ่ง)', win: 'ได้เต็ม', draw: 'ได้ครึ่ง', lose: 'เสียเต็ม' },
                    { price: '-1 (หนึ่งลูก)', win: 'ได้เต็ม', draw: 'คืนทุน', lose: 'เสียเต็ม' },
                    { price: '-1.5 (ลูกครึ่ง)', win: 'ได้เต็ม', draw: 'เสียเต็ม', lose: 'เสียเต็ม' },
                    { price: '-2 (สองลูก)', win: 'ได้เต็ม', draw: 'คืนทุน', lose: 'เสียเต็ม' },
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="p-3 border border-gray-200 font-medium">{row.price}</td>
                      <td className="p-3 border border-gray-200 text-green-700">{row.win}</td>
                      <td className="p-3 border border-gray-200 text-yellow-700">{row.draw}</td>
                      <td className="p-3 border border-gray-200 text-red-700">{row.lose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-gray-600">
              ดูคู่มือการอ่านราคาฉบับสมบูรณ์ได้ที่{' '}
              <Link href="/วิธีอ่านราคาบอล" className="text-brand underline font-medium">
                วิธีอ่านราคาบอล
              </Link>{' '}
              ซึ่งครอบคลุม Over/Under และ 1X2 ด้วย
            </p>
          </section>

          <section>
            <h2>วิธีวิเคราะห์บอลก่อนแทง</h2>
            <p className="mt-3">
              การวิเคราะห์ที่ดีคือรากฐานของการแทงบอลที่ประสบความสำเร็จ ควรพิจารณาปัจจัยต่อไปนี้ทุกครั้งก่อนวางเดิมพัน
            </p>
            <div className="mt-4 space-y-3">
              {[
                {
                  title: 'ฟอร์มล่าสุด 5 นัด',
                  desc: 'ดูผล W-D-L ของแต่ละทีมใน 5 เกมล่าสุด รวมถึงจำนวนประตูทำและเสีย ทีมที่ชนะต่อเนื่อง 4-5 เกมมักมีขวัญกำลังใจสูง',
                },
                {
                  title: 'ประวัติการพบกัน (H2H)',
                  desc: 'ผล Head-to-Head ย้อนหลัง 5-10 ปี โดยเฉพาะในสนามเดียวกัน บางคู่มีรูปแบบที่ซ้ำกันชัดเจน เช่น ทีม A มักชนะ B ในสนามตัวเอง',
                },
                {
                  title: 'รายชื่อผู้บาดเจ็บ',
                  desc: 'ตรวจสอบผู้เล่นคนสำคัญที่ขาด เช่น กองหน้าหลักหรือกองกลางตัวจ่ายบอล การขาดผู้เล่นระดับดาวอาจลดโอกาสทำประตูลง 20-30%',
                },
                {
                  title: 'แรงจูงใจของทีม',
                  desc: 'ทีมที่ต้องการคะแนนเพื่อหนีตกชั้นหรือผ่านเข้ารอบมักเล่นแบบรุกมากขึ้น ส่วนทีมที่คว้าแชมป์แล้วอาจหมุนเวียนผู้เล่น',
                },
                {
                  title: 'ตารางการแข่งขัน',
                  desc: 'ทีมที่มีเกมถี่ (เช่น 3 เกมใน 7 วัน) มักเหนื่อยล้าและมีอัตราบาดเจ็บสูงขึ้น โดยเฉพาะในช่วงท้ายฤดูกาล',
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
            <h2>เทคนิคการแทงบอลสำหรับผู้เริ่มต้น</h2>
            <ul className="mt-3 space-y-3">
              {[
                'ตั้งงบประมาณล่วงหน้าและไม่เดิมพันเกินกว่าที่ตั้งไว้ในแต่ละวัน',
                'เริ่มจากแทงบอลคู่เดียวก่อน อย่าเพิ่งรีบเล่น Parlay หลายคู่',
                'วิเคราะห์ฟอร์มทีม 5 เกมล่าสุด บาดเจ็บ และสภาพสนาม',
                'หลีกเลี่ยงการแทงตามอารมณ์หรือดูถ่ายทอดสด เพราะทำให้ตัดสินใจพลาด',
                'บันทึกทุกบิลที่เดิมพัน เพื่อวิเคราะห์จุดอ่อนและปรับปรุงในระยะยาว',
                'อย่าแทงทีมโปรดเพราะอาจมีอคติที่บิดเบือนการวิเคราะห์',
                'เปรียบเทียบราคาจากหลายเว็บก่อนวางเดิมพัน ราคาต่าง 0.05 สะสมแล้วต่างกันมาก',
              ].map((tip, i) => (
                <li key={i} className="flex gap-3 items-start">
                  <span className="mt-0.5 w-6 h-6 rounded-full bg-brand text-white text-sm font-bold flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-gray-700">{tip}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2>การบริหารเงิน (Bankroll Management)</h2>
            <p className="mt-3">
              การบริหารเงินเป็นทักษะที่แยกนักเดิมพันระยะยาวออกจากนักพนันทั่วไป
              ไม่ว่าอัตราถูกของคุณจะสูงแค่ไหน หากบริหารเงินผิด ก็ยังขาดทุนได้
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm border-collapse border border-gray-200">
                <caption className="sr-only">ระดับความเสี่ยงและขนาดการเดิมพันที่แนะนำ</caption>
                <thead className="bg-brand text-white">
                  <tr>
                    <th className="p-3 text-left border border-gray-300">ระดับ</th>
                    <th className="p-3 text-left border border-gray-300">% ต่อบิล</th>
                    <th className="p-3 text-left border border-gray-300">ตัวอย่าง (ทุน 1,000 บาท)</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { level: 'อนุรักษ์นิยม', pct: '1-2%', ex: '10-20 บาท' },
                    { level: 'ปานกลาง (แนะนำ)', pct: '2-5%', ex: '20-50 บาท' },
                    { level: 'เชิงรุก', pct: '5-10%', ex: '50-100 บาท' },
                    { level: 'เสี่ยงสูง', pct: '>10%', ex: '>100 บาท' },
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="p-3 border border-gray-200 font-medium">{row.level}</td>
                      <td className="p-3 border border-gray-200">{row.pct}</td>
                      <td className="p-3 border border-gray-200">{row.ex}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2>ข้อผิดพลาดที่มือใหม่มักทำ</h2>
            <div className="mt-4 space-y-3">
              {[
                {
                  mistake: 'แทงตามเซียนหรือทิปส์ออนไลน์โดยไม่วิเคราะห์เอง',
                  fix: 'ใช้ทิปส์เป็นเพียงจุดเริ่มต้นในการค้นหาข้อมูล ไม่ใช่เหตุผลเดียวในการแทง',
                },
                {
                  mistake: 'เพิ่มขนาดการเดิมพันเพื่อตามแก้ตัวหลังแพ้ (Chasing Losses)',
                  fix: 'กำหนดขนาดบิลคงที่และปฏิบัติตามอย่างเคร่งครัด ไม่ว่าจะชนะหรือแพ้',
                },
                {
                  mistake: 'เล่น Parlay หลายคู่ตั้งแต่เริ่มต้น',
                  fix: 'เริ่มจากบอลเดี่ยวก่อนอย่างน้อย 3 เดือน จนมีอัตราถูกที่สม่ำเสมอ',
                },
                {
                  mistake: 'แทงทุกแมตช์ที่มีการถ่ายทอดสด',
                  fix: 'เลือกเฉพาะเกมที่มีข้อมูลเพียงพอและมั่นใจในการวิเคราะห์',
                },
              ].map((item, i) => (
                <div key={i} className="p-4 border border-gray-200 rounded-lg">
                  <p className="text-sm font-semibold text-red-600">ข้อผิดพลาด: {item.mistake}</p>
                  <p className="text-sm text-green-700 mt-1">วิธีแก้: {item.fix}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>เริ่มต้นแทงบอลออนไลน์ได้ที่ไหน</h2>
            <p className="mt-3">
              หากต้องการเริ่มต้น ควรศึกษาข้อมูลเพิ่มเติมใน 5 หัวข้อสำคัญนี้ก่อน:
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { href: '/tang-ball-online', title: 'แทงบอลออนไลน์', desc: 'วิธีเล่น ขั้นตอน และเทคนิคสำหรับมือใหม่' },
                { href: '/web-tang-ball', title: 'เว็บแทงบอล', desc: 'เกณฑ์เลือกเว็บที่ดีและน่าเชื่อถือ' },
                { href: '/tang-ball-min-10', title: 'แทงบอลขั้นต่ำ 10 บาท', desc: 'เว็บที่รับทุนน้อย เหมาะสำหรับมือใหม่' },
                { href: '/วิธีอ่านราคาบอล', title: 'วิธีอ่านราคาบอล', desc: 'อ่านราคา AH, OU, 1X2 อย่างละเอียด' },
                { href: '/parlay-คืออะไร', title: 'Parlay คืออะไร', desc: 'วิธีคำนวณ กลยุทธ์ และข้อควรระวัง' },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block p-4 border-2 border-brand rounded-lg hover:bg-brand-light transition-colors"
                >
                  <h3 className="font-bold text-brand">{item.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{item.desc}</p>
                </Link>
              ))}
            </div>
          </section>
        </div>

          <section>
            <h2>บทความที่ควรอ่าน</h2>
            <p className="mt-3 text-sm text-gray-600">ความรู้เชิงลึกที่ช่วยให้การวิเคราะห์และบริหารทุนแม่นยำขึ้น</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {BLOG_POSTS.slice(0, 3).map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="block p-4 border border-gray-200 rounded-lg hover:border-brand transition-colors"
                >
                  <h3 className="font-semibold text-gray-900 text-sm leading-snug">{post.title}</h3>
                  <p className="text-xs text-gray-500 mt-2">{post.description}</p>
                </Link>
              ))}
            </div>
            <div className="mt-4 text-right">
              <Link href="/blog" className="text-sm text-brand font-medium hover:underline">ดูบทความทั้งหมด &rarr;</Link>
            </div>
          </section>

        <FAQSection items={faqs} />
        <InternalLinks currentHref="/" />
      </article>
    </>
  )
}
