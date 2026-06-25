import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, ChevronDown, Zap, Shield, Building2, Coins, Users, Sparkles } from 'lucide-react'

/* ─── 年付/月付切换 ─── */
const ANNUAL_DISCOUNT = 0.8 // 年付 8 折

/* ─── 定价阶梯 ─── */
const TIERS = [
  {
    name: '试用版',
    monthlyPrice: 0,
    desc: '14 天全功能免费体验',
    badge: null,
    icon: Zap,
    features: [
      '3 个数字员工',
      '3,000 积分体验额度',
      '1 个并行任务',
      '社群支持',
      '14 天后自动到期',
    ],
    cta: '开始免费试用',
    ctaStyle: 'border' as const,
    ctaLink: '/agents',
    popular: false,
  },
  {
    name: '轻量版',
    monthlyPrice: 99,
    desc: '适合独立站个人卖家和小团队',
    badge: null,
    icon: Zap,
    features: [
      '1 个数字员工',
      '每月 10,000 积分',
      '2 个并行任务',
      '基础电商对接（Shopify / Amazon）',
      '社群支持',
    ],
    cta: '立即订阅',
    ctaStyle: 'border' as const,
    ctaLink: '/checkout?plan=lite',
    popular: false,
  },
  {
    name: '专业版',
    monthlyPrice: 599,
    desc: '适合初创团队和成长期卖家',
    badge: '推荐',
    icon: Sparkles,
    features: [
      '5 个数字员工',
      '每月 40,000 积分',
      '5 个并行任务',
      '优先算力队列',
      '电商对接 + 工作流编排',
      '新数字员工上线优先体验资格',
      '专属客户成功经理',
    ],
    cta: '立即订阅',
    ctaStyle: 'solid' as const,
    ctaLink: '/checkout?plan=pro',
    popular: true,
  },
  {
    name: '企业版',
    monthlyPrice: -1,
    desc: '适合中大型出海企业',
    badge: null,
    icon: Building2,
    features: [
      '不限数字员工',
      '积分额度无上限',
      '无限并行任务',
      '私有化部署可选',
      '双轨合规（港/新节点）',
      '7×24 VIP 技术支持',
      'SLA 99.9% 保障',
      '定制数字员工开发',
    ],
    cta: '联系销售',
    ctaStyle: 'border' as const,
    ctaLink: '/contact?intent=enterprise',
    popular: false,
  },
]

/* ─── 积分消耗参考 ─── */
const CREDIT_EXAMPLES = [
  { task: '翻译 1 张商品图', credits: 10, emoji: '🌐' },
  { task: '翻译 1 条 Listing 文案', credits: 5, emoji: '📝' },
  { task: '生成 1 份品牌 PPT', credits: 100, emoji: '🏢' },
  { task: '短剧译制 1 集（含配音）', credits: 500, emoji: '🎬' },
  { task: '生成 1 份数据分析报告', credits: 80, emoji: '📊' },
  { task: '批量采集 100 条商品信息', credits: 50, emoji: '🕷️' },
]

/* ─── 加量包 ─── */
const ADD_ONS = [
  { name: '基础包', credits: '5,000 积分', price: '¥99', perCredit: '¥0.020' },
  { name: '进阶包', credits: '15,000 积分', price: '¥249', perCredit: '¥0.017' },
  { name: '量贩包', credits: '50,000 积分', price: '¥699', perCredit: '¥0.014' },
]

/* ─── FAQ ─── */
const FAQ = [
  { q: '积分能做什么？', a: '积分是 di-matrix 平台的统一消耗单位。翻译图片、生成报告、短剧译制等所有 Agent 任务都消耗积分。不同任务消耗不同：翻译 1 张商品图约 10 积分，生成 1 份 PPT 约 100 积分，短剧译制 1 集约 500 积分。' },
  { q: '14 天试用包含什么？', a: '3 个数字员工 + 3,000 积分体验额度，全部功能开放。无需绑定信用卡，到期自动停止，不会产生意外扣费。' },
  { q: '积分是怎么算的？', a: '积分是平台统一的使用单位，1 积分 ≈ ¥0.01。1 张图片翻译约 10 积分，生成 1 份 PPT 约 100 积分。积分消耗按 AI 模型官方 Token 价格 1:1 透传，平台不加价。' },
  { q: '可以随时升降级吗？', a: '当然。月付方案可在任何时间升级，差价按天折算。降级在当前计费周期结束后生效。' },
  { q: '年付有优惠吗？', a: '年付享 8 折优惠，轻量版 ¥79/月、专业版 ¥479/月。相当于免费使用 2.4 个月。' },
  { q: '加量包怎么计费？', a: '加量包对所有注册用户开放，无需订阅套餐即可购买。购买后即时生效，永不过期。适合试用期后尚在评估阶段、履峎季节大促前的临时补充需求。' },
  { q: '数据存储在哪里？', a: '默认使用香港节点，也可选择新加坡节点。数据不经过中国大陆，符合 GDPR 和东南亚主要市场合规要求。' },
  { q: '可以只购买单个员工吗？', a: '轻量版含 1 个员工工位，是入门首选。如需定制方案，请联系销售。' },
]

export default function PricingPageV3() {
  const [faqOpen, setFaqOpen] = useState<number | null>(null)
  const [isAnnual, setIsAnnual] = useState(false)

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="pt-20 pb-12 md:pt-28 md:pb-16">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h1 className="text-3xl md:text-5xl font-display font-bold text-ink mb-4">
            简单透明的定价
          </h1>
          <p className="text-base text-ink-soft max-w-xl mx-auto mb-8">
            按数字员工数 + 使用量阶梯收费，用多少付多少。14 天全功能免费试用。
          </p>

          {/* 年付/月付切换 */}
          <div className="inline-flex items-center gap-3 rounded-full border border-warm-soft bg-white p-1">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
                !isAnnual ? 'bg-agent text-white' : 'text-ink-muted hover:text-ink'
              }`}
            >
              月付
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
                isAnnual ? 'bg-agent text-white' : 'text-ink-muted hover:text-ink'
              }`}
            >
              年付 <span className="text-[10px] font-bold bg-amber-400 text-amber-900 px-1.5 py-0.5 rounded-full ml-1">省 20%</span>
            </button>
          </div>
        </div>
      </section>

      {/* 定价卡片 */}
      <section className="pb-16 md:pb-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {TIERS.map((tier) => {
            const isCustom = tier.monthlyPrice === -1
            const displayPrice = isCustom
              ? '定制'
              : tier.monthlyPrice === 0
              ? '免费'
              : isAnnual
              ? `¥${Math.round(tier.monthlyPrice * ANNUAL_DISCOUNT)}`
              : `¥${tier.monthlyPrice}`
            const displayPeriod = isCustom
              ? ''
              : tier.monthlyPrice === 0
              ? ''
              : '/月'
            const annualNote = isAnnual && tier.monthlyPrice > 0
              ? `年付 ¥${Math.round(tier.monthlyPrice * ANNUAL_DISCOUNT * 12)}/年`
              : null

            return (
              <div
                key={tier.name}
                className={`rounded-2xl border p-6 flex flex-col relative ${
                  tier.popular
                    ? 'border-agent bg-agent/5 shadow-agent ring-1 ring-agent/20'
                    : 'border-warm-soft bg-white'
                }`}
              >
                {/* 头部 */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-3">
                    <div className={`h-8 w-8 rounded-lg flex items-center justify-center ${
                      tier.popular ? 'bg-agent/10' : 'bg-warm-soft'
                    }`}>
                      <tier.icon size={16} className={tier.popular ? 'text-agent' : 'text-ink-muted'} />
                    </div>
                    <h3 className="text-base font-semibold text-ink">{tier.name}</h3>
                    {tier.badge && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-agent text-white font-semibold">{tier.badge}</span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-display font-bold text-ink">{displayPrice}</span>
                    <span className="text-sm text-ink-muted">{displayPeriod}</span>
                  </div>
                  {annualNote && (
                    <p className="text-[11px] text-agent font-semibold mt-0.5">{annualNote}</p>
                  )}
                  <p className="text-xs text-ink-muted mt-1">{tier.desc}</p>
                </div>

                {/* 功能列表 */}
                <ul className="space-y-2.5 mb-6 flex-1">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-ink-soft">
                      <CheckCircle2 size={14} className="text-hk shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  to={tier.ctaLink}
                  className={`h-10 rounded-lg text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors ${
                    tier.ctaStyle === 'solid'
                      ? 'bg-agent text-white hover:bg-agent-deep'
                      : 'border border-ink/20 text-ink hover:bg-warm-soft'
                  }`}
                >
                  {tier.cta} <ArrowRight size={14} />
                </Link>
              </div>
            )
          })}
          </div>
        </div>
      </section>

      {/* 积分消耗参考 */}
      <section className="py-12 md:py-16 bg-white/50 border-y border-warm-soft">
        <div className="mx-auto max-w-4xl px-6">
          <div className="flex items-center gap-3 mb-8">
            <Coins size={20} className="text-agent" />
            <h2 className="text-xl font-display font-bold text-ink">积分能做什么？</h2>
            <span className="text-xs text-ink-muted ml-1">1 积分 ≈ ¥0.01</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CREDIT_EXAMPLES.map((ex) => (
              <div key={ex.task} className="rounded-xl border border-warm-soft bg-white p-4 flex items-center gap-3">
                <span className="text-2xl">{ex.emoji}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-ink font-medium">{ex.task}</p>
                  <p className="text-xs text-ink-muted">约 {ex.credits} 积分</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Token 透传说明 */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-6">
          <div className="rounded-2xl border border-agent/20 bg-agent/[0.04] p-6 md:p-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-10 w-10 rounded-xl bg-agent/10 flex items-center justify-center shrink-0">
                <Shield size={18} className="text-agent" />
              </div>
              <div>
                <h2 className="text-base font-display font-bold text-ink">Token 费用 0 溢价</h2>
                <p className="text-xs text-ink-muted">你支付的每一分积分，都是实际算力成本</p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-3 mb-5">
              <div className="flex-1 w-full rounded-xl bg-white border border-warm-soft p-4 text-center">
                <div className="text-sm font-bold text-ink mb-1">席位费（固定）</div>
                <div className="text-xs text-ink-muted">平台功能 · 工作室 · 数据安全等服务成本</div>
              </div>
              <span className="text-lg font-bold text-ink-muted">+</span>
              <div className="flex-1 w-full rounded-xl bg-white border border-agent/25 p-4 text-center">
                <div className="text-sm font-bold text-ink mb-1">积分 = AI 算力（1:1 透传）</div>
                <div className="text-xs text-ink-muted">按 OpenAI / Claude 官方 Token 价格直接透传，平台不加价</div>
              </div>
              <span className="text-lg font-bold text-ink-muted">=</span>
              <div className="flex-1 w-full rounded-xl bg-agent/[0.08] border border-agent/20 p-4 text-center">
                <div className="text-sm font-bold text-agent mb-1">完全透明的成本</div>
                <div className="text-xs text-ink-muted">没有隐藏溢价，用多少算多少</div>
              </div>
            </div>
            <p className="text-xs text-ink-muted leading-relaxed">大多数 AI 平台会在 Token 消耗上加价 2-5 倍。di-matrix 选择将运营成本包含在席位费中，积分价格完全等于算力成本。买的每一分，都实际用在了 AI 运算上。</p>
          </div>
        </div>
      </section>

      {/* 加量包 */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-6">
          <div className="flex items-center gap-3 mb-2">
            <Zap size={20} className="text-amber-500" />
            <h2 className="text-xl font-display font-bold text-ink">加量包</h2>
          </div>
          <p className="text-sm text-ink-muted mb-8">月度额度不够用？或还未订阅？加量包对所有注册用户开放，即时生效，永不过期。</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {ADD_ONS.map((addon) => (
              <div key={addon.name} className="rounded-2xl border border-warm-soft bg-white p-5 text-center hover:border-agent/20 hover:shadow-elevated transition-all">
                <h3 className="text-sm font-semibold text-ink mb-1">{addon.name}</h3>
                <p className="text-xs text-ink-muted mb-3">{addon.credits}</p>
                <p className="text-2xl font-display font-bold text-ink">{addon.price}</p>
                <p className="text-[11px] text-ink-muted mt-1">{addon.perCredit}/积分</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 定制 Agent */}
      <section className="py-12 md:py-16 bg-dark">
        <div className="mx-auto max-w-4xl px-6">
          <div className="flex items-center gap-3 mb-2">
            <Building2 size={20} className="text-amber-400" />
            <h2 className="text-xl font-display font-bold text-white">定制专属数字员工</h2>
          </div>
          <p className="text-sm text-dark-line mb-8">需要完全定制化的 Agent？从需求分析到持续迭代，专项团队全程对接。</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="rounded-xl border border-dark-line bg-dark-card p-5">
              <div className="text-2xl font-display font-bold text-white mb-1">¥20万+</div>
              <p className="text-xs text-dark-line">起 / 年，含专属 Agent 定制开发</p>
            </div>
            <div className="rounded-xl border border-dark-line bg-dark-card p-5">
              <div className="text-2xl font-display font-bold text-white mb-1">2-4 周</div>
              <p className="text-xs text-dark-line">从需求到上线交付周期</p>
            </div>
            <div className="rounded-xl border border-dark-line bg-dark-card p-5">
              <div className="text-2xl font-display font-bold text-white mb-1">源码可选</div>
              <p className="text-xs text-dark-line">支持源码交付，独立部署环境</p>
            </div>
          </div>
          <div className="mt-6">
            <Link
              to="/contact?intent=custom-agent"
              className="inline-flex items-center gap-2 h-10 px-6 rounded-lg bg-amber-500 text-white text-sm font-semibold hover:bg-amber-600 transition-colors"
            >
              预约咨询 <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-center text-2xl md:text-3xl font-display font-bold text-ink mb-10">常见问题</h2>
          <div className="space-y-0">
            {FAQ.map((faq, i) => (
              <div key={i} className="border-b border-warm-soft">
                <button
                  onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  className="w-full flex items-center gap-4 py-5 text-left cursor-pointer"
                >
                  <div className="h-2 w-2 shrink-0 bg-ink" />
                  <span className="flex-1 text-base font-semibold text-ink">{faq.q}</span>
                  <ChevronDown size={16} className={`text-ink-muted transition-transform ${faqOpen === i ? 'rotate-180' : ''}`} />
                </button>
                {faqOpen === i && (
                  <div className="pb-5 pl-6 text-sm text-ink-soft leading-relaxed">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 底部 CTA */}
      <section className="py-16 bg-warm-soft/30">
        <div className="mx-auto max-w-3xl px-6 text-center space-y-5">
          <h2 className="text-xl md:text-2xl font-display font-bold text-ink">
            还有疑问？和我们聊聊
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/contact?intent=demo" className="inline-flex items-center gap-2 h-10 px-6 rounded-lg bg-agent text-white text-sm font-semibold hover:bg-agent-deep transition-colors">
              预约演示 <ArrowRight size={14} />
            </Link>
            <Link to="/contact?intent=enterprise" className="inline-flex items-center gap-2 h-10 px-6 rounded-lg border border-agent/20 text-agent text-sm font-semibold hover:bg-agent/5 transition-colors">
              <Building2 size={14} /> 企业定制部署
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
