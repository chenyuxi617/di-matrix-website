import { motion } from 'framer-motion'
import { MECHANISMS } from './data'
import { COLORS } from './tokens'

export default function ThreeActsHowItWorks() {
  const acts = [
    {
      num: '01',
      title: '你说',
      subtitle: '一句话描述需求',
      desc: '自然语言输入意图，不需要技术语言，小迪自动理解你要什么。',
      bullets: MECHANISMS[0].bullets,
      visual: (
        <div className="rounded-xl bg-ink/5 p-4 mb-4">
          <div className="flex items-start gap-2">
            <div className="h-7 w-7 rounded-full bg-ink text-white text-[10px] font-bold flex items-center justify-center shrink-0">U</div>
            <div className="rounded-xl bg-white border border-warm-soft px-3 py-2 text-[12px] text-ink">
              把这部剧译为 5 种语言，同时本地化商品页…
            </div>
          </div>
        </div>
      ),
    },
    {
      num: '02',
      title: '小迪拆',
      subtitle: 'DAG 任务图自动生成',
      desc: '语义解析 → 构建 DAG → 角色匹配 → 路径规划。',
      bullets: MECHANISMS[0].bullets,
      visual: (
        <div className="rounded-xl bg-[#5B2C82]/[0.05] p-4 mb-4">
          <svg viewBox="0 0 160 60" className="w-full max-w-[160px] mx-auto">
            <rect x="5" y="20" width="30" height="20" rx="4" fill={COLORS.PURPLE} />
            <text x="20" y="34" textAnchor="middle" fontSize="8" fill="white" fontWeight="700">START</text>
            <line x1="35" y1="30" x2="60" y2="20" stroke={COLORS.PURPLE} strokeWidth="1" />
            <line x1="35" y1="30" x2="60" y2="40" stroke={COLORS.PURPLE} strokeWidth="1" strokeDasharray="2 2" />
            <rect x="60" y="10" width="35" height="18" rx="4" fill="white" stroke={COLORS.SERIAL} strokeWidth="1.5" />
            <text x="77" y="22" textAnchor="middle" fontSize="7" fill={COLORS.SERIAL}>SERIAL</text>
            <rect x="60" y="32" width="35" height="18" rx="4" fill="white" stroke={COLORS.PARALLEL} strokeWidth="1.5" />
            <text x="77" y="44" textAnchor="middle" fontSize="7" fill={COLORS.PARALLEL}>PAR</text>
            <line x1="95" y1="20" x2="120" y2="30" stroke={COLORS.PURPLE} strokeWidth="1" />
            <line x1="95" y1="40" x2="120" y2="30" stroke={COLORS.PURPLE} strokeWidth="1" />
            <rect x="120" y="20" width="30" height="20" rx="4" fill={COLORS.DELIVER} />
            <text x="135" y="34" textAnchor="middle" fontSize="10" fill="white">✓</text>
          </svg>
        </div>
      ),
    },
    {
      num: '03',
      title: '团队干',
      subtitle: '协作执行 · 透明监控',
      desc: '串行顺次、并行同步、待命触发——全过程可见可干预。',
      bullets: [...MECHANISMS[1].bullets.slice(0, 2), ...MECHANISMS[2].bullets.slice(0, 2)],
      visual: (
        <div className="rounded-xl bg-[#5B2C82]/[0.05] p-4 mb-4 space-y-2">
          {[
            { label: '小剧', pct: 100, color: COLORS.SERIAL },
            { label: '小译', pct: 72, color: COLORS.PARALLEL },
            { label: '小服', pct: 0, color: COLORS.STANDBY },
          ].map((b) => (
            <div key={b.label} className="flex items-center gap-2">
              <span className="text-[10px] font-mono w-7 text-ink-muted">{b.label}</span>
              <div className="flex-1 h-1.5 rounded-full bg-warm-soft/70 overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${Math.max(b.pct, 4)}%`, backgroundColor: b.color }} />
              </div>
              <span className="text-[10px] font-mono w-8 text-right" style={{ color: b.color }}>{b.pct}%</span>
            </div>
          ))}
        </div>
      ),
    },
  ]

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-[2rem] font-display font-bold text-ink leading-snug">
            三步，从需求到交付。
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {acts.map((act, idx) => (
            <motion.div
              key={act.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="rounded-2xl bg-white border border-warm-soft p-5 hover:border-[#5B2C82]/20 hover:shadow-md transition-all"
            >
              <p className="text-[10px] font-mono font-bold tracking-wider mb-1" style={{ color: COLORS.PURPLE }}>
                ACT {act.num}
              </p>
              <h3 className="text-xl font-display font-bold text-ink mb-1">{act.title}</h3>
              <p className="text-[12px] font-medium mb-3" style={{ color: COLORS.PURPLE }}>{act.subtitle}</p>

              {act.visual}

              <p className="text-sm text-ink-soft leading-relaxed mb-3">{act.desc}</p>

              <div className="flex flex-wrap gap-1.5">
                {act.bullets.map((b) => (
                  <span key={b} className="inline-flex items-center px-2 py-0.5 rounded-full bg-warm-soft/60 text-[10px] font-mono font-bold text-ink-muted">
                    · {b}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
