import { useState } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Building2,
  ChevronDown,
  MessageSquare,
} from 'lucide-react'
import { STUDIOS_V4 } from '../v4/StudiosPageV4'

export default function StudioDetailPage() {
  const { studioId } = useParams<{ studioId: string }>()
  const studioBase = STUDIOS_V4.find((s) => s.id === studioId)
  const [faqOpen, setFaqOpen] = useState<number | null>(null)

  if (!studioBase) return <Navigate to="/studios" replace />

  const studio = {
    ...studioBase,
    triggers: [studioBase.trigger],
    workflow: studioBase.members.map((member, index) => ({
      step: String(index + 1).padStart(2, '0'),
      who: member.name,
      action: member.task,
      input: index === 0 ? studioBase.trigger : '涓婁竴姝ヨ緭鍑?',
    })),
    faqs: [
      {
        q: '宸ヤ綔瀹ゅ拰鍗曚釜 Agent 鏈変粈涔堝尯鍒紵',
        a: '宸ヤ綔瀹ゆ槸澶氫釜 Agent 鐨勫崗浣滃崟鍏冿紝鐢ㄤ簬浜や粯涓€涓畬鏁翠笟鍔＄洰鏍囥€?',
      },
      {
        q: '鍙互瀹氬埗宸ヤ綔瀹ゅ悧锛?',
        a: '鍙互銆傚彲浠ユ牴鎹紒涓氬疄闄呮祦绋嬪畾鍒跺憳宸ョ粍鍚堛€佽緭鍏ヨ緭鍑哄拰瀹℃牳鑺傜偣銆?',
      },
    ],
  }

  return (
    <div className="w-full">

      {/* ═══ HERO ═══ */}
      <section className="relative overflow-hidden pt-20 pb-16 md:pt-28 md:pb-20">
        <div
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full blur-3xl opacity-60"
          style={{ backgroundColor: `${studio.color}12` }}
        />

        <div className="relative mx-auto max-w-5xl px-6">
          {/* Breadcrumb */}
          <Link
            to="/studios"
            className="inline-flex items-center gap-1.5 text-xs text-ink-muted hover:text-agent transition-colors mb-8"
          >
            <ArrowLeft size={12} /> 返回工作室列表
          </Link>

          <div className="flex flex-col lg:flex-row items-start gap-12">

            {/* 左侧：身份 + 描述 + CTA */}
            <div className="flex-1 space-y-6">

              {/* 工作室标识牌 */}
              <div className="flex items-center gap-4">
                <div
                  className="h-16 w-16 rounded-2xl flex items-center justify-center text-3xl shrink-0"
                  style={{ backgroundColor: `${studio.color}18`, border: `1.5px solid ${studio.color}35` }}
                >
                  {studio.emoji}
                </div>
                <div>
                  <p className="text-[9px] font-mono font-bold tracking-[0.18em] text-ink-muted uppercase mb-1">
                    {studio.label} · STUDIO
                  </p>
                  <h1 className="text-2xl md:text-3xl font-display font-extrabold text-ink tracking-tight">
                    {studio.name}
                  </h1>
                </div>
              </div>

              {/* 一句话描述 */}
              <p className="text-base md:text-lg text-ink-soft leading-relaxed">
                {studio.desc}
              </p>

              {/* CTA 组 */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/contact?intent=demo"
                  className="h-12 px-7 rounded-full text-sm font-bold text-white hover:opacity-90 transition-all shadow-lg inline-flex items-center gap-2"
                  style={{ backgroundColor: studio.color, boxShadow: `0 8px 24px ${studio.color}35` }}
                >
                  预约演示 <ArrowRight size={15} />
                </Link>
                <Link
                  to="/contact?intent=poc"
                  className="h-12 px-7 rounded-full border border-warm-soft bg-white text-sm font-semibold text-ink hover:border-agent/40 transition-colors inline-flex items-center gap-2"
                >
                  申请 POC 试用
                </Link>
                <Link
                  to="/contact?intent=enterprise"
                  className="h-12 px-7 rounded-full border border-agent/20 bg-white text-agent text-sm font-semibold hover:bg-agent/5 transition-colors inline-flex items-center gap-2"
                >
                  <Building2 size={15} /> 企业定制部署
                </Link>
              </div>

              {/* 信任行 */}
              <div className="flex flex-wrap gap-4 text-xs text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={12} className="text-hk" /> 14 天全功能免费试用
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={12} className="text-hk" /> 无需信用卡
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={12} className="text-hk" /> Token 透传 · 无加价
                </span>
              </div>
            </div>

            {/* 右侧：触发示例卡 */}
            <div className="lg:w-[360px] shrink-0 w-full">
              <div className="rounded-2xl border border-warm-soft bg-white shadow-elevated overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-warm-soft/50 border-b border-warm-soft">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-300" />
                  <span className="ml-2 text-[10px] text-ink-muted font-mono">studio.di-matrix.ai</span>
                </div>
                <div className="p-5 space-y-4">
                  {/* 用户指令 */}
                  <div className="flex gap-3">
                    <div className="h-7 w-7 rounded-full bg-warm-soft flex items-center justify-center shrink-0">
                      <span className="text-xs">👤</span>
                    </div>
                    <div className="rounded-xl bg-warm-soft px-3.5 py-2.5 text-xs text-ink-soft leading-relaxed">
                      {studio.triggers[0]}
                    </div>
                  </div>
                  {/* 工作室响应 */}
                  <div className="flex gap-3">
                    <div
                      className="h-7 w-7 rounded-full flex items-center justify-center shrink-0 text-[10px] font-extrabold text-white"
                      style={{ backgroundColor: studio.color }}
                    >
                      {studio.emoji}
                    </div>
                    <div
                      className="rounded-xl px-3.5 py-2.5 text-xs text-ink-soft leading-relaxed space-y-1.5 flex-1"
                      style={{ backgroundColor: `${studio.color}0F` }}
                    >
                      <p>收到！正在调度工作室成员协作执行：</p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {studio.members.map((m) => (
                          <span
                            key={m.name}
                            className="px-2 py-0.5 rounded-full text-[10px] font-semibold text-white"
                            style={{ backgroundColor: studio.color }}
                          >
                            {m.name}
                          </span>
                        ))}
                      </div>
                      <p className="text-[10px] text-ink-muted pt-0.5">各成员已开始并行处理，预计完成后汇总交付 ✓</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ═══ 核心指标带 ═══ */}
      <section className="py-10 border-y border-warm-soft bg-white/60">
        <div className="mx-auto max-w-5xl px-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {studio.metrics.map((m) => (
            <div key={m.label} className="text-center">
              <div className="text-2xl md:text-3xl font-display font-bold" style={{ color: studio.color }}>
                {m.value}
              </div>
              <div className="text-xs text-ink-muted mt-1">{m.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ 工作室成员 ═══ */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-3">
            <span className="text-[10px] font-mono font-bold text-ink-muted uppercase tracking-wider">
              // 成员构成
            </span>
          </div>
          <h2 className="text-2xl md:text-[2rem] font-display font-bold text-ink mb-2">
            工作室成员
          </h2>
          <p className="text-sm text-ink-muted mb-10">
            每位成员专精一个领域，协作时自动流转任务，输出汇总为最终交付物。
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {studio.members.map((m, idx) => (
              <div
                key={m.name}
                className="flex items-start gap-4 rounded-2xl border border-warm-soft bg-white p-6 hover:shadow-elevated hover:border-agent/20 transition-all"
              >
                {/* 头像 */}
                <div
                  className="h-14 w-14 rounded-2xl flex items-center justify-center text-2xl font-extrabold text-white shrink-0 shadow-sm"
                  style={{ backgroundColor: studio.color }}
                >
                  {m.char}
                </div>
                {/* 信息 */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-base font-display font-bold text-ink">{m.name}</h3>
                    <span className="px-2 py-0.5 rounded-full bg-hk/10 text-hk text-[9px] font-bold uppercase">
                      在岗
                    </span>
                  </div>
                  <p className="text-xs text-ink-muted mb-2">{m.role}</p>
                  <p className="text-sm text-ink-soft leading-relaxed">{m.task}</p>
                </div>
                {/* 序号 */}
                <span className="text-3xl font-display font-bold text-warm-muted shrink-0 self-start">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 协作工作流 ═══ */}
      <section className="py-16 md:py-24 bg-white/60 border-y border-warm-soft">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-3">
            <span className="text-[10px] font-mono font-bold text-ink-muted uppercase tracking-wider">
              // 工作流程
            </span>
          </div>
          <h2 className="text-2xl md:text-[2rem] font-display font-bold text-ink mb-2">
            工作室怎么运转？
          </h2>
          <p className="text-sm text-ink-muted mb-10">
            你给出最终目标，工作室自动拆解任务、逐步执行、汇总交付。
          </p>

          {/* 流程步骤 */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {studio.workflow.map((step, idx) => (
              <div key={step.step} className="relative">
                {/* 连接线（桌面端） */}
                {idx < studio.workflow.length - 1 && (
                  <div className="hidden md:block absolute top-[22px] left-full w-6 h-px bg-warm-muted z-10 -translate-x-3" />
                )}
                {/* 步骤内容 */}
                <div className="rounded-2xl border border-warm-soft bg-white p-5 h-full">
                  <div className="flex items-center gap-2 mb-3">
                    <span
                      className="text-[10px] font-mono font-bold px-2 py-0.5 rounded"
                      style={{ backgroundColor: `${studio.color}18`, color: studio.color }}
                    >
                      {step.step}
                    </span>
                    <span
                      className="h-6 w-6 rounded-full text-[10px] font-extrabold text-white flex items-center justify-center"
                      style={{ backgroundColor: studio.color }}
                    >
                      {step.who[1]}
                    </span>
                    <span className="text-xs font-semibold text-ink">{step.who}</span>
                  </div>
                  <p className="text-xs text-ink-soft leading-relaxed mb-3">{step.action}</p>
                  <div className="rounded-lg bg-warm-soft/60 px-2.5 py-1.5">
                    <p className="text-[10px] text-ink-muted">输入：{step.input}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 交付物 ═══ */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-3">
            <span className="text-[10px] font-mono font-bold text-ink-muted uppercase tracking-wider">
              // 最终交付
            </span>
          </div>
          <h2 className="text-2xl md:text-[2rem] font-display font-bold text-ink mb-10">
            你会拿到什么？
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {studio.deliverables.map((d, idx) => (
              <div
                key={idx}
                className="flex items-center gap-4 rounded-2xl border border-warm-soft bg-white p-5"
              >
                <div
                  className="h-9 w-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${studio.color}15` }}
                >
                  <CheckCircle2 size={18} style={{ color: studio.color }} />
                </div>
                <p className="text-sm font-medium text-ink">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 触发示例 ═══ */}
      <section className="py-12 md:py-16 bg-warm-soft/40 border-y border-warm-soft">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-3">
            <span className="text-[10px] font-mono font-bold text-ink-muted uppercase tracking-wider">
              // 如何启动
            </span>
          </div>
          <h2 className="text-xl font-display font-bold text-ink mb-6">
            这样告诉小迪，工作室就启动了
          </h2>
          <div className="space-y-3">
            {studio.triggers.map((t, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 rounded-xl bg-white border border-warm-soft p-4 hover:border-agent/30 transition-colors cursor-pointer group"
              >
                <div className="h-7 w-7 rounded-full bg-agent/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MessageSquare size={13} className="text-agent" />
                </div>
                <p className="text-sm text-ink-soft italic flex-1">「{t}」</p>
                <ArrowRight size={14} className="text-ink-muted group-hover:text-agent transition-colors shrink-0 mt-0.5" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-2xl md:text-[2rem] font-display font-bold text-ink mb-10">
            常见问题
          </h2>
          <div className="space-y-0">
            {studio.faqs.map((faq, i) => (
              <div key={i} className="border-b border-warm-soft">
                <button
                  onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  className="w-full flex items-center gap-4 py-5 text-left cursor-pointer"
                >
                  <div className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: studio.color }} />
                  <span className="flex-1 text-sm font-semibold text-ink">{faq.q}</span>
                  <ChevronDown
                    size={16}
                    className={`text-ink-muted transition-transform ${faqOpen === i ? 'rotate-180' : ''}`}
                  />
                </button>
                {faqOpen === i && (
                  <div className="pb-5 pl-6 text-sm text-ink-soft leading-relaxed">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 底部 CTA ═══ */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <div
            className="rounded-3xl border p-10 md:p-14"
            style={{
              background: `linear-gradient(135deg, ${studio.color}0A, ${studio.color}04)`,
              borderColor: `${studio.color}25`,
            }}
          >
            <div
              className="h-16 w-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl"
              style={{ backgroundColor: `${studio.color}20` }}
            >
              {studio.emoji}
            </div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-ink mb-3">
              启动 {studio.name}
            </h2>
            <p className="text-sm text-ink-soft mb-8 max-w-md mx-auto">
              14 天全功能免费试用，无需信用卡。Token 透传无加价，用多少付多少。
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact?intent=demo"
                className="h-12 px-8 rounded-full text-white text-sm font-bold hover:opacity-90 transition-all inline-flex items-center gap-2 shadow-lg"
                style={{ backgroundColor: studio.color, boxShadow: `0 8px 24px ${studio.color}35` }}
              >
                <MessageSquare size={16} /> 预约演示
              </Link>
              <Link
                to="/contact?intent=enterprise"
                className="h-12 px-8 rounded-full border border-agent/20 bg-white text-agent text-sm font-semibold hover:bg-agent/5 transition-colors inline-flex items-center gap-2"
              >
                <Building2 size={16} /> 企业定制部署
              </Link>
              <Link
                to="/studios"
                className="text-sm font-semibold text-ink-soft hover:text-agent transition-colors inline-flex items-center gap-1.5"
              >
                查看更多工作室 <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
