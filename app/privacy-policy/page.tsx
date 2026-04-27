import type { Metadata } from 'next'
import Breadcrumb from '@/components/Breadcrumb'
import JsonLd from '@/components/JsonLd'
import { breadcrumbSchema } from '@/lib/schema'
import { SITE_NAME, SITE_URL, pageAlternates } from '@/lib/constants'

const PAGE_URL = `${SITE_URL}/privacy-policy`

export const metadata: Metadata = {
  title: `นโยบายความเป็นส่วนตัว | ${SITE_NAME}`,
  description: 'นโยบายความเป็นส่วนตัวของ ' + SITE_NAME + ' การเก็บข้อมูล การใช้งาน และสิทธิ์ของผู้ใช้',
  alternates: pageAlternates(PAGE_URL),
  robots: { index: false, follow: false },
}

const breadcrumbs = [
  { name: 'แทงบอล', url: SITE_URL },
  { name: 'นโยบายความเป็นส่วนตัว', url: PAGE_URL },
]

export default function PrivacyPolicy() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <Breadcrumb items={breadcrumbs} />
      <article className="prose-sm max-w-none">
        <h1>นโยบายความเป็นส่วนตัว</h1>
        <p className="text-gray-500 text-sm mt-1">อัปเดตล่าสุด: 27 เมษายน 2569</p>

        <div className="mt-8 space-y-8 text-gray-700">
          <section>
            <h2>1. ข้อมูลที่เราเก็บรวบรวม</h2>
            <p className="mt-3">
              {SITE_NAME} ไม่เก็บข้อมูลส่วนบุคคลใด ๆ โดยตรง เว็บไซต์นี้เป็นแหล่งข้อมูลเพื่อการศึกษาที่ไม่ต้องการการลงทะเบียนหรือสร้างบัญชีผู้ใช้
            </p>
            <p className="mt-2">อย่างไรก็ตาม เราอาจเก็บข้อมูลที่ไม่ระบุตัวตนผ่านบริการของบุคคลที่สาม ได้แก่:</p>
            <ul className="mt-2 space-y-1 list-disc list-inside text-sm">
              <li>Google Analytics - ข้อมูลการใช้งานเว็บไซต์เชิงสถิติ (IP address ถูก anonymize)</li>
              <li>Vercel - log การเข้าถึงเซิร์ฟเวอร์เพื่อความปลอดภัย</li>
            </ul>
          </section>

          <section>
            <h2>2. คุกกี้ (Cookies)</h2>
            <p className="mt-3">
              เว็บไซต์นี้อาจใช้คุกกี้เพื่อวัตถุประสงค์เชิงสถิติผ่าน Google Analytics
              คุกกี้เหล่านี้ไม่เก็บข้อมูลส่วนบุคคล คุณสามารถปิดการรับคุกกี้ในการตั้งค่าเบราว์เซอร์ได้
            </p>
          </section>

          <section>
            <h2>3. การเชื่อมโยงไปยังเว็บไซต์ภายนอก</h2>
            <p className="mt-3">
              เว็บไซต์นี้อาจมีลิงก์ไปยังเว็บไซต์ภายนอก นโยบายความเป็นส่วนตัวของเราไม่ครอบคลุมเว็บไซต์เหล่านั้น
              เราแนะนำให้อ่านนโยบายของแต่ละเว็บไซต์โดยตรง
            </p>
          </section>

          <section>
            <h2>4. ข้อจำกัดความรับผิดชอบ</h2>
            <p className="mt-3">
              เนื้อหาทั้งหมดใน {SITE_NAME} มีวัตถุประสงค์เพื่อการศึกษาเท่านั้น
              ไม่ถือเป็นคำแนะนำทางการเงินหรือการพนัน การพนันมีความเสี่ยง
              ผู้ใช้มีหน้าที่รับผิดชอบตรวจสอบกฎหมายในประเทศของตนก่อนเข้าร่วมการเดิมพันใด ๆ
            </p>
            <p className="mt-2 font-medium text-gray-900">
              หากคุณหรือคนที่คุณรู้จักมีปัญหาการพนัน กรุณาติดต่อสายด่วนกรมสุขภาพจิต 1323
            </p>
          </section>

          <section>
            <h2>5. ติดต่อเรา</h2>
            <p className="mt-3">
              หากมีคำถามเกี่ยวกับนโยบายนี้ ติดต่อได้ที่{' '}
              <a href={`mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? 'contact@yourdomain.com'}`} className="text-brand underline">
                {process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? 'contact@yourdomain.com'}
              </a>
            </p>
          </section>
        </div>
      </article>
    </>
  )
}
