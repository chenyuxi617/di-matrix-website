import { motion } from 'framer-motion'
import { COMPARISON } from './data'
import { COLORS } from './tokens'

export default function BeforeAfterSplit() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-[2rem] font-display font-bold text-ink leading-snug">
            从「手动串接」到「一句话交付」
          </h2>
        </div>

        {/* Top: Before / After visual cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-8">
          {/* BEFORE */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-warm-soft bg-gradient-to-br from-gray-50 to-white p-6 md:p-8"
          >
            <p className="text-[10px] font-mono font-bold tracking-wider text-ink-muted mb-3">THE OLD WAY</p>
            <h3 className="text-xl font-display font-bold text-ink mb-4">单 Agent / 人肉拼接</h3>

            <div className="mb-5">
              <svg viewBox="0 0 240 80" className="w-full max-w-[240px]">
                <rect x="10" y="20" width="50" height="40" rx="6" fill="#f3f4f6" stroke="#d1d5db" strokeWidth="1.5" />
                <text x="35" y="44" textAnchor="middle" fontSize="10" fill="#6b7280">Agent A</text>
                <rect x="90" y="10" width="50" height="40" rx="6" fill="#f3f4f6" stroke="#d1d5db" strokeWidth="1.5" />
                <text x="115" y="34" textAnchor="middle" fontSize="10" fill="#6b7280">Agent B</text>
                <rect x="170" y="30" width="50" height="40" rx="6" fill="#f3f4f6" stroke="#d1d5db" strokeWidth="1.5" />
                <text x="195" y="54" textAnchor="middle" fontSize="10" fill="#6b7280">Agent C</text>
                <line x1="60" y1="40" x2="90" y2="30" stroke="#d1d5db" strokeWidth="1" strokeDasharray="4 3" />
                <line x1="140" y1="30" x2="170" y2="50" stroke="#d1d5db" strokeWidth="1" strokeDasharray="4 3" />
                <text x="120" y="72" textAnchor="middle" fontSize="9" fill="#9ca3af">手动拼接 · 结果不一致</text>
              </svg>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1.5 rounded-full bg-gray-100 text-ink-muted font-mono text-xs">3 周</span>
              <span className="px-3 py-1.5 rounded-full bg-gray-100 text-ink-muted font-mono text-xs">8 人协作</span>
              <span className="px-3 py-1.5 rounded-full bg-gray-100 text-ink-muted font-mono text-xs">200% 工时</span>
            </div>
          </motion.div>

          {/* AFTER */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl border-2 border-[#5B2C82]/20 bg-gradient-to-br from-[#5B2C82]/[0.03] to-white p-6 md:p-8"
          >
            <p className="text-[10px] font-mono font-bold tracking-wider mb-3" style={{ color: COLORS.PURPLE }}>WITH WORKFORCE</p>
            <h3 className="text-xl font-display font-bold text-ink mb-4">Workforce 编排</h3>

            <div className="mb-5">
              <svg viewBox="0 0 240 80" className="w-full max-w-[240px]">
                <rect x="10" y="25" width="50" height="35" rx="6" fill="#F8F4FF" stroke={COLORS.PURPLE} strokeWidth="1.5" />
                <text x="35" y="46" textAnchor="middle" fontSize="10" fill={COLORS.PURPLE} fontWeight="600">小剧</text>
                <rect x="95" y="25" width="50" height="35" rx="6" fill="#F8F4FF" stroke={COLORS.PURPLE} strokeWidth="1.5" />
                <text x="120" y="46" textAnchor="middle" fontSize="10" fill={COLORS.PURPLE} fontWeight="600">小译</text>
                <rect x="180" y="25" width="50" height="35" rx="6" fill="#ECFDF5" stroke={COLORS.DELIVER} strokeWidth="1.5" />
                <text x="205" y="46" textAnchor="middle" fontSize="10" fill={COLORS.DELIVER} fontWeight="600">✓</text>
                <line x1="60" y1="42" x2="95" y2="42" stroke={COLORS.PURPLE} strokeWidth="1.5" />
                <polygon points="91,39 97,42 91,45" fill={COLORS.PURPLE} />
                <line x1="145" y1="42" x2="180" y2="42" stroke={COLORS.PURPLE} strokeWidth="1.5" />
                <polygon points="176,39 182,42 176,45" fill={COLORS.PURPLE} />
                <text x="120" y="72" textAnchor="middle" fontSize="9" fill={COLORS.PURPLE}>自动编排 · 一句话启动</text>
              </svg>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1.5 rounded-full bg-[#5B2C82]/10 font-mono text-xs font-bold" style={{ color: COLORS.PURPLE }}>36h</span>
              <span className="px-3 py-1.5 rounded-full bg-[#5B2C82]/10 font-mono text-xs font-bold" style={{ color: COLORS.PURPLE }}>1 句话</span>
              <span className="px-3 py-1.5 rounded-full bg-[#5B2C82]/10 font-mono text-xs font-bold" style={{ color: COLORS.PURPLE }}>-75% 工时</span>
            </div>
          </motion.div>
        </div>

        {/* Full 6-dimension comparison — always visible */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="rounded-2xl border border-warm-soft bg-white overflow-hidden"
        >
          {/* Table header */}
          <div className="grid grid-cols-[120px_1fr_1fr] md:grid-cols-[160px_1fr_1fr] border-b border-warm-soft bg-warm-soft/40 px-4 md:px-6 py-3">
            <div className="text-[10px] font-mono font-bold tracking-wider text-ink-muted uppercase">对比维度</div>
            <div className="text-[10px] font-mono font-bold tracking-wider text-ink-muted uppercase pl-2">单个 Agent</div>
            <div className="text-[10px] font-mono font-bold tracking-wider uppercase pl-2" style={{ color: COLORS.PURPLE }}>
              Workforce 编排 ✓
            </div>
          </div>

          {/* Rows */}
          {COMPARISON.map((row, i) => (
            <div
              key={row.dim}
              className={`grid grid-cols-[120px_1fr_1fr] md:grid-cols-[160px_1fr_1fr] px-4 md:px-6 py-4 border-b border-warm-soft/60 last:border-0 items-start gap-2 ${
                i % 2 === 0 ? '' : 'bg-warm-soft/20'
              }`}
            >
              {/* Dimension label */}
              <div className="flex items-center gap-2 pt-0.5">
                <div
                  className="h-6 w-6 rounded-md flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${COLORS.PURPLE}12` }}
                >
                  <row.icon size={12} style={{ color: COLORS.PURPLE }} />
                </div>
                <span className="text-[12px] font-semibold text-ink">{row.dim}</span>
              </div>

              {/* Single agent */}
              <div className="pl-2">
                <p className="text-[12px] text-ink-muted leading-relaxed">{row.single}</p>
              </div>

              {/* Workforce */}
              <div className="pl-2">
                <p className="text-[12px] font-medium leading-relaxed" style={{ color: COLORS.PURPLE }}>{row.workforce}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
