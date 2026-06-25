import { motion } from 'framer-motion'
import { SKUS, TRUST_METRICS } from './data'
import { COLORS } from './tokens'

const CUSTOMER_QUOTES = [
  { ...SKUS.oversea.customer, emoji: '🎬' },
  { ...SKUS.ecommerce.customer, emoji: '🛒' },
  { ...SKUS.research.customer, emoji: '📊' },
]

export default function TrustLayer() {
  return (
    <section className="py-16 md:py-24 bg-[#0F0B14] text-white relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 30%, rgba(91,44,130,0.3), transparent 50%), radial-gradient(circle at 80% 70%, rgba(217,119,6,0.15), transparent 50%)',
        }}
      />
      <div className="relative mx-auto max-w-5xl px-6">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-[2rem] font-display font-bold leading-snug">
            他们已经在用团队编排。
          </h2>
        </div>

        {/* Metrics row */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          {TRUST_METRICS.map((m, idx) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="text-center"
            >
              <p className="text-3xl md:text-4xl font-display font-bold" style={{ color: COLORS.PURPLE_LIGHT }}>
                {m.value}
              </p>
              <p className="text-sm text-white/50 mt-1">{m.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Customer quotes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CUSTOMER_QUOTES.map((cq, idx) => (
            <motion.div
              key={cq.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="rounded-xl bg-white/[0.04] border border-white/10 p-5"
            >
              <p className="text-[13px] text-white/70 leading-relaxed italic mb-4">
                「{cq.quote}」
              </p>
              <div className="flex items-center gap-2">
                <span className="text-lg">{cq.emoji}</span>
                <span className="text-[12px] text-white/50">{cq.name}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Logo placeholder row */}
        <div className="mt-10 flex items-center justify-center gap-6 flex-wrap opacity-40">
          {['M短剧', 'A品牌', 'C咨询', 'F金科', 'T集团', 'D运营'].map((name) => (
            <div key={name} className="w-12 h-12 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center text-[10px] font-mono text-white/50">
              {name[0]}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
