'use client'

import { useState } from 'react'
import type { FAQItem } from '@/lib/schema'

export default function FAQSection({ items }: { items: FAQItem[] }) {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="mt-12" aria-label="คำถามที่พบบ่อย">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">คำถามที่พบบ่อย (FAQ)</h2>
      <div className="divide-y divide-gray-200 border border-gray-200 rounded-lg overflow-hidden">
        {items.map((item, i) => (
          <div key={i}>
            <button
              id={`faq-btn-${i}`}
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full text-left px-5 py-4 flex justify-between items-center hover:bg-gray-50 transition-colors"
              aria-expanded={open === i}
              aria-controls={`faq-panel-${i}`}
            >
              <span className="font-medium text-gray-900 pr-4">{item.question}</span>
              <span className="text-brand text-xl flex-shrink-0" aria-hidden="true">
                {open === i ? '−' : '+'}
              </span>
            </button>
            <div
              id={`faq-panel-${i}`}
              role="region"
              aria-labelledby={`faq-btn-${i}`}
              hidden={open !== i}
              className="px-5 pb-5 text-gray-700 leading-relaxed bg-white"
            >
              {item.answer}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
