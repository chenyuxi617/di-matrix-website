import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import { FAQS } from './data'

export default function FaqSlim() {
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  return (
    <section className="py-16 md:py-24 bg-warm-soft/20">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="text-center text-2xl md:text-4xl font-display font-bold text-ink mb-10">FAQ</h2>

        <div className="space-y-0">
          {FAQS.map((f, i) => {
            const open = openIdx === i
            return (
              <div key={f.q} className="border-b border-warm-soft">
                <button
                  onClick={() => setOpenIdx(open ? null : i)}
                  className="w-full flex items-center gap-4 py-5 text-left cursor-pointer"
                >
                  <div className="h-2 w-2 shrink-0 bg-ink" />
                  <span className="flex-1 text-base font-semibold text-ink">{f.q}</span>
                  <ChevronDown size={16} className={`text-ink-muted transition-transform ${open ? 'rotate-180' : ''}`} />
                </button>
                {open && (
                  <div className="pb-5 pl-6 text-sm text-ink-soft leading-relaxed">{f.a}</div>
                )}
              </div>
            )
          })}
        </div>

        <div className="mt-6 text-center">
          <Link to="/contact" className="text-sm text-ink-muted hover:text-[#5B2C82] transition-colors">
            还有疑问？联系我们 →
          </Link>
        </div>
      </div>
    </section>
  )
}
