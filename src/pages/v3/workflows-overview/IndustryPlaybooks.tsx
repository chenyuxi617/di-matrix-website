import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SKUS, SKU_KEYS } from './data'
import { COLORS, MODE_META } from './tokens'

export default function IndustryPlaybooks() {
  return (
    <section className="py-16 md:py-24 bg-warm-soft/20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="max-w-3xl mb-10">
          <h2 className="text-2xl md:text-[2rem] font-display font-bold text-ink leading-snug mb-3">
            三套行业级工作流，真实客户跑通的场景。
          </h2>
          <p className="text-sm md:text-base text-ink-soft">
            每一套背后都有真实 ROI——不是 demo，是生产环境验证过的。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SKU_KEYS.map((k, idx) => {
            const sku = SKUS[k]
            return (
              <motion.div
                key={k}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="rounded-2xl overflow-hidden flex flex-col bg-white border border-warm-soft hover:shadow-lg transition-shadow"
              >
                {/* Header */}
                <div className="px-5 py-4 border-b border-warm-soft">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{sku.emoji}</span>
                    <div>
                      <p className="text-[9px] font-mono font-bold tracking-wider text-[#5B2C82]/70">
                        {sku.tag}
                      </p>
                      <h3 className="text-base font-display font-bold text-ink">
                        {sku.name}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Prompt quote */}
                <div className="px-5 py-3 border-l-2 mx-4 mt-4 rounded-r-lg border-[#5B2C82]/30 bg-[#5B2C82]/[0.03]">
                  <p className="text-[12px] italic leading-relaxed text-ink-soft">
                    「{sku.prompt}」
                  </p>
                </div>

                {/* Mini pipeline */}
                <div className="px-5 py-3 flex items-center gap-1.5 overflow-x-auto">
                  {sku.team.map((t, i) => {
                    const meta = MODE_META[t.mode]
                    return (
                      <div key={t.name} className="flex items-center gap-1 shrink-0">
                        <div
                          className="w-7 h-7 rounded-full flex items-center justify-center text-[12px]"
                          style={{ backgroundColor: meta.color }}
                          title={`${t.name} · ${meta.tag}`}
                        >
                          {t.emoji}
                        </div>
                        {i < sku.team.length - 1 && (
                          <span className="text-[10px]" style={{ color: COLORS.PURPLE }}>→</span>
                        )}
                      </div>
                    )
                  })}
                  <span className="text-[10px] ml-1" style={{ color: COLORS.DELIVER }}>→ ✓</span>
                </div>

                {/* Metrics */}
                <div className="px-5 py-3 flex-1">
                  <div className="flex flex-wrap gap-2">
                    {sku.metrics.map((m) => (
                      <div key={m.label} className="text-center">
                        <p className="text-base font-display font-bold"
                          style={{ color: COLORS.PURPLE }}
                        >
                          {m.value}
                        </p>
                        <p className="text-[9px] text-ink-muted">{m.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Customer + CTA */}
                <div className="px-5 py-3 border-t border-warm-soft mt-auto">
                  <p className="text-[11px] leading-relaxed mb-2 text-ink-muted">
                    — {sku.customer.name}
                  </p>
                  <Link
                    to={`/workflows#${k}`}
                    className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#5B2C82] hover:underline transition-colors"
                  >
                    查看完整工作流 <ArrowRight size={12} />
                  </Link>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
