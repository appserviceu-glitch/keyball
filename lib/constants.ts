export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ufabet-th.vercel.app'

export function pageAlternates(url: string) {
  return { canonical: url, languages: { th: url, 'x-default': url } }
}
export const SITE_NAME = 'แทงบอล Pro'
export const SITE_DESCRIPTION = 'แหล่งข้อมูลแทงบอลออนไลน์ครบวงจร เทคนิค วิธีเล่น และรีวิวเว็บแทงบอลที่ดีที่สุด'
export const SITE_LAST_MODIFIED = '2026-04-27'

export const AUTHOR = {
  name: 'สมชาย วิเคราะห์บอล',
  jobTitle: 'นักวิเคราะห์กีฬาและการเดิมพัน ประสบการณ์ 10 ปี',
  url: `${SITE_URL}/about`,
  description:
    'อดีตนักสถิติฟุตบอลระดับสโมสร ปัจจุบันเป็นนักวิเคราะห์ตลาดการเดิมพันกีฬาอาชีพ ติดตามตลาด Asian Handicap มากกว่า 10 ปี ผ่านการศึกษาข้อมูลกว่า 50,000 นัด',
  image: '/author.svg',
  credentials: ['วิทยาศาสตรบัณฑิต สถิติ มหาวิทยาลัยเชียงใหม่', 'สมาชิก Sports Analysts Association Thailand'],
}

export const CLUSTER_PAGES = [
  {
    href: '/',
    title: 'แทงบอล',
    description: 'คู่มือแทงบอลฉบับสมบูรณ์ ประเภทการเดิมพัน วิธีอ่านราคา และเทคนิค',
    datePublished: '2024-01-15',
    dateModified: '2026-04-27',
  },
  {
    href: '/tang-ball-online',
    title: 'แทงบอลออนไลน์',
    description: 'วิธีแทงบอลออนไลน์ เทคนิค และข้อมูลสำหรับผู้เริ่มต้น',
    datePublished: '2024-02-01',
    dateModified: '2026-04-27',
  },
  {
    href: '/web-tang-ball',
    title: 'เว็บแทงบอล',
    description: 'รวมเว็บแทงบอลที่ดีที่สุด เกณฑ์การเลือก และวิธีตรวจสอบความน่าเชื่อถือ',
    datePublished: '2024-03-01',
    dateModified: '2026-04-27',
  },
  {
    href: '/tang-ball-min-10',
    title: 'แทงบอลขั้นต่ำ 10 บาท',
    description: 'เว็บแทงบอลขั้นต่ำต่ำที่สุด เหมาะสำหรับผู้เริ่มต้นทุนน้อย',
    datePublished: '2024-04-01',
    dateModified: '2026-04-27',
  },
  {
    href: '/วิธีอ่านราคาบอล',
    title: 'วิธีอ่านราคาบอล',
    description: 'คู่มืออ่านราคาบอล Asian Handicap, Over/Under, 1X2 พร้อมตัวอย่างจริง',
    datePublished: '2024-05-10',
    dateModified: '2026-04-27',
  },
  {
    href: '/parlay-คืออะไร',
    title: 'Parlay คืออะไร',
    description: 'Parlay หรือสเต็ปคืออะไร วิธีคำนวณ กลยุทธ์ และข้อควรระวัง',
    datePublished: '2024-06-20',
    dateModified: '2026-04-27',
  },
  {
    href: '/วิเคราะห์บอล',
    title: 'วิเคราะห์บอล',
    description: 'วิธีวิเคราะห์บอลก่อนแทง ดูฟอร์ม H2H บาดเจ็บ และปัจจัยสำคัญ',
    datePublished: '2024-09-15',
    dateModified: '2026-04-27',
  },
  {
    href: '/ราคาบอล',
    title: 'ราคาบอล',
    description: 'ทำความเข้าใจราคาบอล การเคลื่อนไหว และวิธีหา Value Bet',
    datePublished: '2024-11-08',
    dateModified: '2026-04-27',
  },
]

export const BLOG_POSTS = [
  {
    slug: 'เทคนิคแทงบอล',
    title: 'เทคนิคแทงบอลที่ได้กำไรจริงในระยะยาว',
    description: 'รวมเทคนิคแทงบอลที่ผ่านการพิสูจน์ ตั้งแต่ Value Betting ไปจนถึง Line Shopping และการบันทึกผล',
    datePublished: '2025-06-15',
    dateModified: '2026-04-27',
  },
  {
    slug: 'วิเคราะห์บอลก่อนแทง',
    title: 'วิธีวิเคราะห์บอลก่อนแทง ปัจจัยที่มืออาชีพดู',
    description: 'ขั้นตอนการวิเคราะห์บอลแบบมืออาชีพ ดูฟอร์ม Head-to-Head ผู้บาดเจ็บ และตัวชี้วัด xG',
    datePublished: '2025-08-20',
    dateModified: '2026-04-27',
  },
  {
    slug: 'bankroll-management',
    title: 'Bankroll Management คู่มือบริหารเงินแทงบอลฉบับสมบูรณ์',
    description: 'หลักการบริหารทุนสำหรับนักแทงบอล Fixed Staking, Kelly Criterion และวิธีรักษาทุนระยะยาว',
    datePublished: '2025-10-05',
    dateModified: '2026-04-27',
  },
  {
    slug: 'asian-handicap-คืออะไร',
    title: 'Asian Handicap คืออะไร ทำความเข้าใจการต่อรองราคาแบบเอเชียฉบับสมบูรณ์',
    description: 'อธิบาย Asian Handicap ทุกประเภท ลูกเดียว ลูกครึ่ง ครึ่งลูก พร้อมตัวอย่างการคำนวณและกลยุทธ์',
    datePublished: '2025-11-18',
    dateModified: '2026-04-27',
  },
  {
    slug: 'วิธีเลือกเว็บแทงบอล',
    title: 'วิธีเลือกเว็บแทงบอล เกณฑ์ที่ต้องตรวจสอบก่อนสมัคร 2026',
    description: 'เกณฑ์เลือกเว็บแทงบอลที่น่าเชื่อถือ ใบอนุญาต ค่าน้ำ ระบบฝากถอน และ red flags ที่ต้องระวัง',
    datePublished: '2026-01-10',
    dateModified: '2026-04-27',
  },
]
