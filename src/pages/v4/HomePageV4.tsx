import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, Send, Globe, Zap, ChevronDown,
  Languages, BarChart3, MessageSquare, Rocket, ExternalLink,
  Scissors, User, Layers, Palette, Presentation, Paperclip, X, FileText,
} from 'lucide-react'

const PLACEHOLDERS = [
  '翻译我的 Shopify 商品主图到 8 种语言…',
  '这批短剧需要日语配音 + 字幕…',
  '帮我分析上周各平台的销售数据趋势…',
  '数据会出境吗？合规怎么保障？',
  '帮我看看定价和客户案例…',
]

const EMPLOYEE_CARDS = [
  {
    icon: Scissors,
    name: '背景去除员',
    role: '商品图智能抠图',
    skill: '精准去背 · 白底/透明底输出 · 批量处理 · 复杂边缘支持',
    chatId: 'bgjcc',
  },
  {
    icon: User,
    name: '模特替换员',
    role: '虚拟模特生成',
    skill: '本地化虚拟模特 · 多肤色体型 · 商品自然融合 · 批量输出',
    chatId: 'mtthr',
  },
  {
    icon: Layers,
    name: '场景生成员',
    role: '多场景效果生成',
    skill: '30+ 市场风格 · 商品无缝融入 · 日/韩/欧美/东南亚适配',
    chatId: 'cjscr',
  },
  {
    icon: Palette,
    name: '品牌背景员',
    role: '品牌背景生成',
    skill: '品牌色系管理 · 风格统一 · Logo 融入 · 各平台尺寸适配',
    chatId: 'ppbjy',
  },
  {
    icon: Presentation,
    name: '演示文稿员',
    role: '文档转演示文稿',
    skill: 'Word/PDF 转 PPT · 智能排版 · 图表自动生成 · 品牌模板套用',
    chatId: 'yswgg',
  },
  {
    icon: Languages,
    name: '图文翻译员',
    role: '电商图文翻译',
    skill: '30+ 语种 · 图文排版保留 · Shopify/Amazon 对接',
    chatId: 'xiaoyi',
  },
]

const FEATURES = [
  {
    title: '永远在线的数字员工',
    subtitle: '专属计算环境，7×24 小时为你待命',
    desc: '传统 SaaS 需要你登录操作，而我们的 Agent 运行在 7×24 永不关机的专属环境。今晚布置 200 张商品图翻译任务，明早坐收所有语种的成品。',
    visual: 'terminal',
  },
  {
    title: '对话即交付',
    subtitle: '一句话描述需求，Agent 规划路径并执行',
    desc: '不需要配置工作流、不需要设置参数。用自然语言告诉小迪你要什么，Agent 团队自动协作交付最终成果。',
    visual: 'chat',
  },
  {
    title: '越用越聪明',
    subtitle: '每次任务完成都在进化能力上限',
    desc: '每一次成功的翻译、每一次精准的数据洞察，都在让 Agent 变得更强。你的业务场景训练出独属于你的数字员工。',
    visual: 'evolution',
  },
]

const COMPARISON = [
  { dim: '能做什么', old: '提供翻译/分析工具', us: '主动完成整个工作流并交付成果' },
  { dim: '如何运行', old: '登录平台，手动配置操作', us: '一句话描述，Agent 自主执行' },
  { dim: '工作时间', old: '你在线时才能用', us: '7×24 全天候，睡觉时也在干活' },
  { dim: '能力成长', old: '依赖版本更新', us: '每次任务都在学习你的偏好' },
  { dim: '出错时', old: '你自己排查修复', us: '自动重试 + 人工审核节点' },
  { dim: '合规保障', old: '你自己确保数据安全', us: '双轨合规：港/新节点 + Token 透传' },
]

const TESTIMONIALS = [
  { name: 'Chen Wei', role: '跨境电商运营总监', text: '以前 200 张主图翻译要外包一周，现在丢给 Agent 一晚上全搞定。成本直降 70%，质量反而更稳定。' },
  { name: 'Sarah L.', role: '短剧出海制片人', text: '字幕+配音+口型同步以前是三个供应商的活，现在一条命令全交付。上线速度快了整整一个月。' },
  { name: '张明远', role: '跨境电商数据负责人', text: '以前每周花半天手动拉各平台数据做报表，现在 Agent 每周一早上自动推到邮箱，还带竞品对比分析。' },
  { name: 'David K.', role: 'DTC 品牌创始人', text: '14 天免费试完直接续费了。Token 透传的定价模型太良心，用多少付多少，没有隐藏费用。' },
]

const FAQ_ITEMS = [
  { q: '什么是 AI Agent？和 ChatGPT 有什么区别？', a: 'ChatGPT 是回答问题的聊天机器人，我们的 Agent 是能主动干活的数字员工——它能调用工具、执行多步工作流并交付最终成果。' },
  { q: 'Token 透传是什么意思？', a: '底层大模型的调用费用 100% 按原价传递，我们不在模型费上加价。你付的就是 OpenAI/Claude 的原始价格 + 我们的平台服务费。' },
  { q: '数据安全怎么保障？会出境吗？', a: '我们提供双轨合规部署：香港节点和新加坡节点可选，数据不经过中国大陆。支持私有化部署。' },
  { q: '14 天试用有什么限制？', a: '14 天内全功能开放，包含 $50 等值 Token 额度。无需绑定信用卡，到期自动停止，不会产生费用。' },
  { q: '我的行业/场景没有现成 Agent 怎么办？', a: '联系我们描述你的场景，小迪团队可以在 2-4 周内定制专属 Agent，或帮你编排现有 Agent 组合解决。' },
]

export default function HomePageV4() {
  const [placeholderIdx, setPlaceholderIdx] = useState(0)
  const [faqOpen, setFaqOpen] = useState<number | null>(null)
  const [scrollPaused, setScrollPaused] = useState(false)
  const [heroAttachments, setHeroAttachments] = useState<{ id: string; name: string; type: 'image' | 'doc' }[]>([])
  const heroFileRef = useRef<HTMLInputElement>(null)

  function handleHeroFile(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files
    if (!files) return
    const newAtt = Array.from(files).map(f => ({
      id: Math.random().toString(36).slice(2),
      name: f.name,
      type: f.type.startsWith('image/') ? 'image' as const : 'doc' as const,
    }))
    setHeroAttachments(prev => [...prev, ...newAtt])
    e.target.value = ''
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setPlaceholderIdx((i) => (i + 1) % PLACEHOLDERS.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="w-full">

      {/* ═══ HERO ═══ */}
      <section className="relative overflow-hidden pt-20 pb-16 md:pt-32 md:pb-24">
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full bg-agent/5 blur-3xl" />
        <div className="relative mx-auto max-w-5xl px-6 flex flex-col items-center gap-10">
          {/* 标题 */}
          <div className="text-center space-y-3">
            <h1 className="text-4xl md:text-[3.5rem] lg:text-[4rem] font-display font-extrabold tracking-tight text-ink leading-[1.2]">
              即刻起，将任务交给<br />
              <span className="text-agent">数字员工完成。</span>
            </h1>
            <p className="text-sm md:text-base text-ink-muted font-medium tracking-wide">
              7×24 全天候在线 · 一句话调度 · 14 天免费体验
            </p>
          </div>

          {/* 命令栏 */}
          <div className="w-full max-w-2xl">
            <div className="rounded-2xl bg-white shadow-elevated border border-warm-soft p-4">
              {heroAttachments.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-3">
                  {heroAttachments.map(a => (
                    <div key={a.id} className="relative group shrink-0">
                      {a.type === 'image' ? (
                        <div className="w-14 h-14 rounded-xl bg-warm-soft flex items-center justify-center">
                          <span className="text-[10px] font-bold text-ink-muted/50 uppercase">{a.name.split('.').pop()}</span>
                        </div>
                      ) : (
                        <div className="h-9 pl-2.5 pr-3 rounded-xl bg-warm-soft flex items-center gap-1.5 max-w-[160px]">
                          <FileText size={13} className="text-ink-muted shrink-0" />
                          <span className="text-[11px] text-ink-soft truncate">{a.name}</span>
                        </div>
                      )}
                      <button onClick={() => setHeroAttachments(prev => prev.filter(x => x.id !== a.id))}
                        className="absolute -top-1.5 -right-1.5 h-4 w-4 rounded-full bg-ink-soft text-white hidden group-hover:flex items-center justify-center shadow-sm">
                        <X size={8} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              <div className="flex items-start gap-3 min-h-[56px] px-2">
                <span className="text-lg text-ink-soft transition-opacity duration-500">
                  {PLACEHOLDERS[placeholderIdx]}
                </span>
              </div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-warm-soft">
                <div className="flex items-center gap-1.5">
                  <input ref={heroFileRef} type="file" className="hidden" multiple
                    accept="image/*,.pdf,.doc,.docx,.ppt,.pptx" onChange={handleHeroFile} />
                  <button onClick={() => heroFileRef.current?.click()}
                    className="h-8 w-8 rounded-lg flex items-center justify-center text-ink-muted hover:bg-warm-soft transition-colors">
                    <Paperclip size={15} />
                  </button>
                  <span className="text-xs text-ink-muted">想要什么，问问小迪</span>
                </div>
                <button className="h-9 px-5 rounded-lg bg-agent text-white text-sm font-semibold hover:bg-agent-deep transition-colors inline-flex items-center gap-2">
                  <Send size={14} />
                  试一试
                </button>
              </div>
            </div>
          </div>

          {/* 员工工牌轮播 */}
          <div className="w-full max-w-5xl">
            <div
              className="relative overflow-hidden"
              onMouseEnter={() => setScrollPaused(true)}
              onMouseLeave={() => setScrollPaused(false)}
            >
              <div
                className={`flex gap-4 w-max ${scrollPaused ? '[animation-play-state:paused]' : ''}`}
                style={{ animation: 'scroll-left 30s linear infinite' }}
              >
                {[...EMPLOYEE_CARDS, ...EMPLOYEE_CARDS].map((emp, idx) => (
                  <Link
                    key={`${emp.name}-${idx}`}
                    to={`/chat?agent=${emp.chatId}`}
                    className="w-[260px] shrink-0 rounded-2xl border border-warm-soft bg-white p-5 hover:shadow-elevated hover:border-agent/20 transition-all block cursor-pointer"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="h-10 w-10 rounded-full bg-agent/10 flex items-center justify-center">
                        <emp.icon size={18} className="text-agent" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-ink">{emp.name}</h3>
                        <p className="text-[11px] text-ink-muted">{emp.role}</p>
                      </div>
                    </div>
                    <p className="text-[11px] text-ink-soft leading-relaxed">{emp.skill}</p>
                  </Link>
                ))}
              </div>
              <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-warm to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-warm to-transparent" />
            </div>
            <div className="mt-5 text-center">
              <Link to="/agents" className="inline-flex items-center gap-1.5 text-sm font-semibold text-agent hover:text-agent-deep transition-colors">
                查看更多数字员工 <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 核心卖点 · 左右交替 ═══ */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-6 space-y-24">
          {FEATURES.map((feat, idx) => (
            <div key={feat.title} className={`flex flex-col lg:flex-row items-center gap-12 ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="flex-1 space-y-4">
                <h3 className="text-2xl md:text-3xl font-display font-bold text-ink">{feat.title}</h3>
                <p className="text-base text-agent font-medium">{feat.subtitle}</p>
                <p className="text-sm text-ink-soft leading-relaxed">{feat.desc}</p>
                <Link to="/agents" className="inline-flex items-center gap-1.5 text-sm font-semibold text-agent hover:text-agent-deep transition-colors">
                  了解更多 <ArrowRight size={14} />
                </Link>
              </div>
              <div className="flex-1 w-full">
                <div className="rounded-2xl border border-warm-soft bg-white/50 h-[260px] flex items-center justify-center overflow-hidden">
                  {feat.visual === 'terminal' && <TerminalVisual />}
                  {feat.visual === 'chat' && <ChatVisual />}
                  {feat.visual === 'evolution' && <EvolutionVisual />}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ 对比表 ═══ */}
      <section className="py-16 md:py-24 bg-warm-soft/30">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-center text-2xl md:text-4xl font-display font-bold text-ink mb-4">
            不是 SaaS 工具，是<span className="text-agent">数字员工</span>
          </h2>
          <p className="text-center text-sm text-ink-muted mb-10">和传统方案相比，Agent 的工作方式完全不同</p>
          <div className="rounded-2xl border border-warm-soft bg-white overflow-hidden shadow-card">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-warm-soft">
                  <th className="px-6 py-4 text-left text-ink-muted font-normal w-[140px]"></th>
                  <th className="px-6 py-4 text-left font-semibold text-ink-soft">传统方案</th>
                  <th className="px-6 py-4 text-left font-semibold text-agent">di-matrix Agent</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row, i) => (
                  <tr key={row.dim} className={`border-b border-warm-soft last:border-0 ${i % 2 === 0 ? 'bg-warm-soft/20' : ''}`}>
                    <td className="px-6 py-4 text-ink-muted">{row.dim}</td>
                    <td className="px-6 py-4 text-ink-soft">{row.old}</td>
                    <td className="px-6 py-4 text-agent font-medium">{row.us}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ═══ 三步拥有数字员工（下移至此，用户已被说服，展示上手路径） ═══ */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-2xl md:text-[2rem] font-display font-bold text-ink mb-10 leading-snug">
            不用建模、不用集成，三步把数字员工请进团队。
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="rounded-2xl border border-warm-soft bg-white p-6 relative">
              <div className="flex items-center justify-between mb-6">
                <div className="h-11 w-11 rounded-xl bg-orange-50 flex items-center justify-center">
                  <MessageSquare size={20} className="text-orange-500" />
                </div>
                <span className="text-3xl font-display font-bold text-warm-muted">01</span>
              </div>
              <h3 className="text-base font-bold text-ink mb-2">告诉小迪你的场景</h3>
              <p className="text-sm text-ink-soft leading-relaxed">
                用自然语言描述业务诉求，小迪自动分诊到对应的数字员工，无需选型、无需建模。
              </p>
            </div>
            <div className="rounded-2xl border border-warm-soft bg-white p-6 relative">
              <div className="flex items-center justify-between mb-6">
                <div className="h-11 w-11 rounded-xl bg-blue-50 flex items-center justify-center">
                  <Rocket size={20} className="text-agent" />
                </div>
                <span className="text-3xl font-display font-bold text-warm-muted">02</span>
              </div>
              <h3 className="text-base font-bold text-ink mb-2">免费 Sandbox 试用</h3>
              <p className="text-sm text-ink-soft leading-relaxed">
                Sandbox 完全免费试运行，5 分钟跑出真实样本；结果不满意随时关闭，零承诺、零费用。
              </p>
            </div>
            <div className="rounded-2xl border border-warm-soft bg-white p-6 relative">
              <div className="flex items-center justify-between mb-6">
                <div className="h-11 w-11 rounded-xl bg-green-50 flex items-center justify-center">
                  <Zap size={20} className="text-hk" />
                </div>
                <span className="text-3xl font-display font-bold text-warm-muted">03</span>
              </div>
              <h3 className="text-base font-bold text-ink mb-2">上岗按月付费 · 随时可退</h3>
              <p className="text-sm text-ink-soft leading-relaxed">
                试用通过即上岗，付费后按月订阅、随时可退；达 PQL 标准我们主动联系你做规模化升级。
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/contact" className="h-11 px-6 rounded-full bg-ink text-white text-sm font-semibold hover:bg-ink-soft transition-colors inline-flex items-center gap-2">
              问小迪开始 <ArrowRight size={14} />
            </Link>
            <Link to="/pricing" className="text-sm font-semibold text-agent hover:text-agent-deep transition-colors inline-flex items-center gap-1.5">
              看完整定价方案 <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ 证言 ═══ */}
      <section className="py-16 md:py-24 bg-warm-soft/20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-center text-2xl md:text-4xl font-display font-bold text-ink mb-12">
            客户们这么说
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="rounded-xl border border-warm-soft bg-white p-6 shadow-card">
                <p className="text-sm text-ink leading-relaxed mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-agent/10 flex items-center justify-center text-agent text-xs font-bold">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-ink">{t.name}</div>
                    <div className="text-xs text-ink-muted">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/practice" className="text-sm font-semibold text-agent hover:text-agent-deep inline-flex items-center gap-1.5">
              查看更多解决方案案例 <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ 算力合作 ═══ */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="text-[10px] font-mono font-bold tracking-widest text-ink-muted/60 uppercase mb-3">Infrastructure Partner</div>
              <h3 className="text-2xl font-display font-bold text-ink leading-snug mb-4">
                Agent 永远在线，<br />因为算力无边界
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed mb-5">
                出海任务不分昼夜。di-matrix 与 <span className="font-semibold text-ink-soft">TokenOcean</span> 合作，将数字员工运行在分布全球 30+ 节点的弹性算力网络上，确保你布置的任务随时可执行、大批量可处理。
              </p>
              <Link to="/ecosystem"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-agent hover:gap-2.5 transition-all">
                了解合作生态 <ArrowRight size={13} />
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: '30+', label: '全球节点' },
                { value: '5', label: '大洲覆盖' },
                { value: 'BGP', label: '多运营商' },
                { value: 'TG', label: 'Token Gateway' },
                { value: 'GPU', label: 'Cloud & GPU' },
                { value: 'IDC', label: 'IDC Finder' },
              ].map(({ value, label }) => (
                <div key={label} className="rounded-xl bg-warm-soft/60 border border-warm-soft p-3 text-center">
                  <div className="text-base font-display font-bold text-ink mb-0.5">{value}</div>
                  <div className="text-[10px] text-ink-muted leading-tight">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section className="py-16 md:py-24 bg-warm-soft/30">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-center text-2xl md:text-4xl font-display font-bold text-ink mb-10">FAQ</h2>
          <div className="space-y-0">
            {FAQ_ITEMS.map((faq, i) => (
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

      {/* ═══ 底部 CTA ═══ */}
      <section className="py-20 md:py-28 border-t border-warm-soft">
        <div className="mx-auto max-w-3xl px-6 text-center space-y-6">
          <h2 className="text-2xl md:text-4xl font-display font-bold text-ink">
            14 天全功能免费试用<br />无需信用卡
          </h2>
          <p className="text-sm text-ink-soft">
            Token 费用 100% 透传无加价，用多少付多少。
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/pricing" className="h-11 px-8 rounded-lg bg-agent text-white text-sm font-semibold hover:bg-agent-deep transition-colors inline-flex items-center gap-2">
              开始免费试用 <ArrowRight size={14} />
            </Link>
            <Link to="/contact" className="h-11 px-8 rounded-lg border border-ink/20 text-ink text-sm font-semibold hover:bg-warm-soft transition-colors inline-flex items-center gap-2">
              预约演示
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

/* ─── 可视化组件 ─── */
function TerminalVisual() {
  const logs = [
    { time: '22:00', text: '收到任务：142 张商品图', highlight: false },
    { time: '00:15', text: '日语 · 英语 · 韩语完成', highlight: false },
    { time: '02:40', text: '法语 · 德语 · 西语完成', highlight: false },
    { time: '06:30', text: '全部 8 语种交付完成', highlight: true },
  ]
  return (
    <div className="w-full h-full p-5 flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-xl bg-agent/10 flex items-center justify-center shrink-0">
            <span className="text-[12px] font-bold text-agent">译</span>
          </div>
          <div>
            <p className="text-[12px] font-semibold text-ink leading-tight">图文翻译员 · 翻译专员</p>
            <p className="text-[10px] text-ink-muted">后台任务 · 昨晚 22:00 启动</p>
          </div>
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 font-semibold border border-emerald-100">✓ 已完成</span>
      </div>
      <div className="flex-1 space-y-2">
        {logs.map((log) => (
          <div key={log.time} className="flex items-center gap-2.5 text-xs">
            <span className="font-mono text-[10px] text-ink-muted w-10 shrink-0">{log.time}</span>
            <div className="h-1.5 w-1.5 rounded-full shrink-0" style={{ background: log.highlight ? 'hsl(var(--agent))' : 'hsl(var(--warm-muted))' }} />
            <span className={log.highlight ? 'text-agent font-semibold' : 'text-ink-soft'}>{log.text}</span>
            <span className="ml-auto text-emerald-500 shrink-0 text-[11px]">✓</span>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-3 border-t border-warm-soft flex items-center justify-between">
        <span className="text-[11px] text-ink-muted">1,136 份成品已归档</span>
        <span className="text-[11px] font-semibold text-agent">节省约 8 小时</span>
      </div>
    </div>
  )
}

function ChatVisual() {
  return (
    <div className="w-full h-full p-5 flex flex-col justify-end gap-3">
      <div className="self-end max-w-[70%] rounded-xl rounded-br-sm bg-agent text-white text-xs p-3">
        帮我把这批商品图翻译成日语和韩语
      </div>
      <div className="self-start max-w-[80%] rounded-xl rounded-bl-sm bg-warm-soft text-ink text-xs p-3">
        <p className="font-semibold mb-1">小迪</p>
        收到！已识别 47 张图片，预计 12 分钟完成。正在调度电商图文翻译 Agent...
        <div className="mt-2 flex items-center gap-2">
          <div className="h-1.5 w-1.5 rounded-full bg-hk animate-pulse-dot" />
          <span className="text-ink-muted text-[10px]">Agent 工作中</span>
        </div>
      </div>
      <div className="self-start max-w-[80%] rounded-xl rounded-bl-sm bg-warm-soft text-ink text-xs p-3">
        <p className="font-semibold mb-1">小迪</p>
        全部完成！47 张图 × 2 语种 = 94 张成品已归档到 /output 目录。
        <span className="text-agent font-medium"> 查看成果 →</span>
      </div>
    </div>
  )
}

function EvolutionVisual() {
  return (
    <div className="w-full h-full flex items-center justify-center relative">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, hsl(var(--agent)) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
      <div className="relative flex flex-col items-center gap-4">
        <div className="flex items-center gap-6">
          {['v1.0', 'v1.5', 'v2.0', 'v2.3'].map((v, i) => (
            <div key={v} className="flex flex-col items-center gap-1">
              <div className={`h-8 w-8 rounded-full border-2 flex items-center justify-center text-[10px] font-mono font-bold ${i === 3 ? 'border-agent bg-agent/10 text-agent' : 'border-warm-soft text-ink-muted'}`}>
                {i + 1}
              </div>
              <span className={`text-[10px] ${i === 3 ? 'text-agent font-bold' : 'text-ink-muted'}`}>{v}</span>
            </div>
          ))}
        </div>
        <div className="text-center">
          <BarChart3 size={24} className="text-agent mx-auto mb-1" />
          <p className="text-xs text-ink-muted">任务完成准确率</p>
          <p className="text-lg font-display font-bold text-ink">92% → 98.7%</p>
        </div>
      </div>
    </div>
  )
}
