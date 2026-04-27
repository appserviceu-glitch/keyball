import type { Metadata } from 'next'
import Breadcrumb from '@/components/Breadcrumb'
import JsonLd from '@/components/JsonLd'
import { breadcrumbSchema } from '@/lib/schema'
import { AUTHOR, SITE_NAME, SITE_URL, pageAlternates } from '@/lib/constants'

const PAGE_URL = `${SITE_URL}/about`

export const metadata: Metadata = {
  title: `เกี่ยวกับเรา | ${SITE_NAME}`,
  description: `${AUTHOR.name} - ${AUTHOR.description}`,
  alternates: pageAlternates(PAGE_URL),
  openGraph: {
    title: `เกี่ยวกับเรา | ${SITE_NAME}`,
    description: AUTHOR.description,
    type: 'website',
    url: PAGE_URL,
    locale: 'th_TH',
  },
}

const breadcrumbs = [
  { name: 'แทงบอล', url: SITE_URL },
  { name: 'เกี่ยวกับเรา', url: PAGE_URL },
]

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: AUTHOR.name,
  jobTitle: AUTHOR.jobTitle,
  url: AUTHOR.url,
  description: AUTHOR.description,
  image: `${SITE_URL}${AUTHOR.image}`,
  knowsAbout: ['Asian Handicap', 'Football Analytics', 'Sports Betting', 'Expected Goals (xG)'],
  hasCredential: AUTHOR.credentials.map((c) => ({ '@type': 'EducationalOccupationalCredential', name: c })),
  worksFor: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
}

export default function AboutPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(breadcrumbs), personSchema]} />
      <Breadcrumb items={breadcrumbs} />

      <article>
        <h1>เกี่ยวกับ {SITE_NAME}</h1>

        <div className="mt-8 space-y-6 text-gray-700">
          <section>
            <h2>ทีมบรรณาธิการ</h2>
            <div className="mt-4 flex items-start gap-4 p-5 bg-gray-50 border border-gray-200 rounded-lg">
              <div className="w-14 h-14 rounded-full bg-brand flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                {AUTHOR.name.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-lg">{AUTHOR.name}</p>
                <p className="text-sm text-brand font-medium">{AUTHOR.jobTitle}</p>
                <p className="text-sm text-gray-600 mt-2">{AUTHOR.description}</p>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                  {AUTHOR.credentials.map((c) => (
                    <li key={c} className="text-xs text-gray-500 flex items-center gap-1">
                      <span className="text-green-500">&#10003;</span> {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2>ประสบการณ์และความเชี่ยวชาญ</h2>
            <p className="mt-3">
              ทีมบรรณาธิการมีประสบการณ์ตรงในวงการวิเคราะห์กีฬาและตลาดการเดิมพันมากกว่า 10 ปี
              โดยเน้นเฉพาะตลาด Asian Handicap ซึ่งเป็นรูปแบบที่ซับซ้อนและต้องการความเข้าใจเชิงสถิติสูง
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                { area: 'สถิติและข้อมูล', detail: 'วิเคราะห์ข้อมูลการแข่งขันกว่า 50,000 นัดจาก 15 ลีกหลัก ด้วยเครื่องมือวิเคราะห์ xG, xGA และ Closing Line Value' },
                { area: 'ตลาดการเดิมพัน', detail: 'ติดตามพฤติกรรมตลาด Asian Handicap และ Over/Under ในเอเชียตะวันออกเฉียงใต้ตั้งแต่ปี 2558' },
                { area: 'การบริหารความเสี่ยง', detail: 'ศึกษาและทดสอบระบบ Bankroll Management หลายระบบ ตั้งแต่ Flat Staking จนถึง Kelly Criterion' },
                { area: 'การวิจัยเชิงวิชาการ', detail: 'อ้างอิงงานวิจัยจาก Journal of Prediction Markets, Sports Economics และสถาบันวิจัยชั้นนำด้านกีฬา' },
              ].map((item) => (
                <div key={item.area} className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                  <p className="font-semibold text-gray-900 text-sm">{item.area}</p>
                  <p className="text-sm text-gray-600 mt-1">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>วิธีการและแหล่งข้อมูล</h2>
            <p className="mt-3">เนื้อหาทุกชิ้นผ่านกระบวนการตรวจสอบ 3 ขั้นตอน:</p>
            <ol className="mt-3 space-y-2">
              {[
                'รวบรวมข้อมูลจากแหล่งปฐมภูมิ เช่น ข้อมูลสถิติจาก FBref, Understat, Sofascore และรายงานการแข่งขันอย่างเป็นทางการ',
                'วิเคราะห์และตีความโดยผู้เชี่ยวชาญที่มีประสบการณ์ตรง พร้อมตรวจสอบความถูกต้องกับแหล่งอ้างอิงทางวิชาการ',
                'ทบทวนและอัปเดตทุกไตรมาส หรือทันทีเมื่อมีการเปลี่ยนแปลงสำคัญในกฎ ตลาด หรือข้อมูลใหม่',
              ].map((step, i) => (
                <li key={i} className="flex gap-3 items-start text-sm">
                  <span className="w-6 h-6 rounded-full bg-brand text-white font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                  <span className="text-gray-700">{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2>วัตถุประสงค์ของเว็บไซต์</h2>
            <p className="mt-3">
              {SITE_NAME} จัดทำขึ้นเพื่อให้ข้อมูลความรู้เกี่ยวกับการแทงบอลออนไลน์อย่างครบถ้วน
              ตั้งแต่พื้นฐาน ประเภทการเดิมพัน วิธีอ่านราคา ไปจนถึงเทคนิคการบริหารทุน
              เนื้อหาทั้งหมดมีวัตถุประสงค์เพื่อการศึกษาเท่านั้น ไม่มีการรับค่าโฆษณาหรือค่าคอมมิชชันจากเว็บแทงบอลใด ๆ
            </p>
          </section>

          <section>
            <h2>นโยบายการแก้ไขเนื้อหา</h2>
            <p className="mt-3">
              ทีมบรรณาธิการทบทวนและอัปเดตเนื้อหาเป็นประจำเพื่อให้ข้อมูลถูกต้องและทันสมัย
              หากพบข้อผิดพลาดหรือมีข้อเสนอแนะ สามารถติดต่อได้ทาง{' '}
              <a href={`mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? 'contact@yourdomain.com'}`} className="text-brand underline">
                {process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? 'contact@yourdomain.com'}
              </a>
            </p>
          </section>

          <section>
            <h2>ข้อจำกัดความรับผิดชอบ</h2>
            <p className="mt-3">
              การพนันมีความเสี่ยง เนื้อหาในเว็บไซต์นี้เป็นข้อมูลเชิงความรู้เท่านั้น
              ผู้ใช้มีหน้าที่ตรวจสอบกฎหมายในประเทศของตนก่อนเข้าร่วมการเดิมพันใด ๆ
            </p>
            <p className="mt-2 font-medium text-gray-900">
              หากคุณหรือคนที่คุณรู้จักมีปัญหาการพนัน กรุณาติดต่อสายด่วนกรมสุขภาพจิต 1323
            </p>
          </section>
        </div>
      </article>
    </>
  )
}
