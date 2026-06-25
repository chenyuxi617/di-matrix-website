import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles, Calendar } from 'lucide-react'
import { COLORS } from './tokens'

export default function DualCTA() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-4xl font-display font-bold text-ink mb-3">
            现在，启动您的 AI 团队。
          </h2>
          <p className="text-sm text-ink-soft">两条路径，选你适合的。</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* FAST Track */}
          <div className="rounded-2xl p-6 md:p-8 text-white" style={{ backgroundColor: COLORS.PURPLE }}>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={18} />
              <span className="text-[10px] font-mono font-bold tracking-wider opacity-70">FAST TRACK</span>
            </div>
            <h3 className="text-xl font-display font-bold mb-2">立即试用</h3>
            <p className="text-sm opacity-80 mb-6">
              12+ 工作流开箱即用 · 14 天无理由退 · 一句话起步
            </p>
            <ul className="space-y-2 mb-6 text-sm opacity-80">
              <li className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-white/60" />从 $99/月起</li>
              <li className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-white/60" />自助开通，5 分钟上手</li>
              <li className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-white/60" />含基础编排额度</li>
            </ul>
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-white text-[#5B2C82] text-sm font-bold hover:bg-white/90 transition-colors"
            >
              开始免费试用 <ArrowRight size={14} />
            </Link>
          </div>

          {/* SLOW Track */}
          <div className="rounded-2xl border-2 border-[#5B2C82]/20 p-6 md:p-8 bg-white">
            <div className="flex items-center gap-2 mb-4">
              <Calendar size={18} className="text-[#5B2C82]" />
              <span className="text-[10px] font-mono font-bold tracking-wider text-[#5B2C82]/60">ENTERPRISE</span>
            </div>
            <h3 className="text-xl font-display font-bold text-ink mb-2">预约方案讲解</h3>
            <p className="text-sm text-ink-soft mb-6">
              30 分钟了解如何用编排加速你的业务流程
            </p>
            <ul className="space-y-2 mb-6 text-sm text-ink-soft">
              <li className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-[#5B2C82]" />私有化部署可选</li>
              <li className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-[#5B2C82]" />自定义员工接入</li>
              <li className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-[#5B2C82]" />专属 SLA + 合规审计</li>
            </ul>
            <Link
              to="/contact?intent=enterprise"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-xl border-2 border-[#5B2C82] text-[#5B2C82] text-sm font-bold hover:bg-[#5B2C82]/5 transition-colors"
            >
              预约演示 <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
