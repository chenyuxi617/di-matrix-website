import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  FileText,
  Layers,
  Lock,
  PackageCheck,
  Play,
  RotateCcw,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react'

export const STUDIOS_V4 = [
  {
    id: 'visual',
    name: '跨境商品视觉工作室',
    label: 'VISUAL',
    emoji: '🖼️',
    color: '#3B82F6',
    bgLight: 'bg-blue-50',
    textColor: 'text-blue-600',
    borderHover: 'hover:border-blue-200',
    status: 'live' as const,
    tagline: '把商品图批量变成可直接上架的本地化视觉素材。',
    desc: '面向跨境卖家的视觉生产工作室。你只需要说明目标市场和平台要求，工作室会依次完成抠图、场景生成、虚拟模特替换、图文翻译和规格整理，最终交付可直接上传的素材包。',
    members: [
      { char: '除', name: '背景去除员', role: '智能抠图专员', task: '识别商品主体并输出白底/透明底素材' },
      { char: '景', name: '场景生成员', role: '本地化场景专员', task: '生成符合目标市场审美的商品背景' },
      { char: '模', name: '模特替换员', role: '虚拟模特专员', task: '为服饰类商品合成本地化模特图' },
      { char: '译', name: '图文翻译员', role: '图文翻译专员', task: '翻译图片文案并还原原始版式' },
    ],
    deliverables: ['本地化商品主图套装', '平台规格图包', '多语种图内文案版本', '按 SKU 和语言归档的素材包'],
    metrics: [
      { value: '-80%', label: '外包成本' },
      { value: '4x', label: '视觉产出效率' },
      { value: '30+', label: '市场适配' },
      { value: '24h', label: '批量交付' },
    ],
    trigger: '这 80 张商品图要上日本亚马逊，帮我换成本地化背景、模特，并翻译图中文字。',
  },
  {
    id: 'amazon-ops',
    name: '亚马逊选品运营工作室',
    label: 'AMAZON OPS',
    emoji: '🛒',
    color: '#D97706',
    bgLight: 'bg-amber-50',
    textColor: 'text-amber-600',
    borderHover: 'hover:border-amber-200',
    status: 'live' as const,
    tagline: '从市场机会识别到入场策略，一次生成可执行的选品判断。',
    desc: '面向亚马逊卖家和选品团队。工作室会围绕目标品类自动采集市场数据、拆解竞品、构建关键词矩阵，并输出带风险评级和行动建议的选品报告。',
    members: [
      { char: '采', name: '数据采集员', role: '市场数据专员', task: '采集销量、价格、评分和排名趋势' },
      { char: '竞', name: '竞品分析员', role: '竞品拆解专员', task: '分析头部 ASIN、差评痛点和价格带' },
      { char: '词', name: '关键词优化员', role: '搜索词专员', task: '搭建主词、长尾词和防御词矩阵' },
      { char: '报', name: '选品报告员', role: '报告生成专员', task: '汇总洞察并生成入场策略报告' },
    ],
    deliverables: ['品类规模与趋势报告', 'Top ASIN 深度拆解', '关键词矩阵', '入场策略与差异化建议'],
    metrics: [
      { value: '-85%', label: '调研耗时' },
      { value: '200+', label: 'ASIN 分析' },
      { value: '实时', label: '数据更新' },
      { value: '3x', label: '决策效率' },
    ],
    trigger: '分析瑜伽垫在美国站的市场机会，我准备入场，帮我判断能不能做。',
  },
  {
    id: 'localization',
    name: '跨境商品本地化工作室',
    label: 'LOCALIZATION',
    emoji: '🌐',
    color: '#059669',
    bgLight: 'bg-emerald-50',
    textColor: 'text-emerald-600',
    borderHover: 'hover:border-emerald-200',
    status: 'live' as const,
    tagline: '从国内商品资料到海外 Listing，图文一体化交付。',
    desc: '适合把国内平台商品迁移到海外市场的团队。工作室会完成标题、卖点、详情文案、本地化图片和合规审核，交付一套可直接上架的 Listing 包。',
    members: [
      { char: '译', name: '文案翻译员', role: '多语翻译专员', task: '翻译标题、卖点、描述和 A+ 内容' },
      { char: '图', name: '图片处理员', role: '商品图专员', task: '处理白底图、场景图和图内文案' },
      { char: '文', name: '文案优化员', role: '本地化文案专员', task: '按目标市场语境优化表达和卖点' },
      { char: '审', name: '合规审核员', role: '质量审核专员', task: '检查平台规则、禁词和素材质量' },
    ],
    deliverables: ['本地化 Listing 文案', '白底图与场景图', '关键词优化建议', '合规审核报告'],
    metrics: [
      { value: '-70%', label: '本地化成本' },
      { value: '30+', label: '支持语种' },
      { value: '全包', label: '图文一体' },
      { value: '48h', label: '单批交付' },
    ],
    trigger: '把淘宝店铺的连衣裙类目整理成亚马逊美国站 Listing，图片和文案都要本地化。',
  },
]

const COMING_STUDIOS = [
  {
    id: 'ecommerce-global',
    name: '电商出海工作室',
    label: 'E-COMMERCE',
    emoji: '🛍️',
    color: '#D97706',
    members: ['译', '图', '评', '竞'],
    tagline: '从原始素材到全球上架，全链路一站式交付。',
  },
  {
    id: 'short-video',
    name: '商品短视频工作室',
    label: 'SHORT VIDEO',
    emoji: '🎬',
    color: '#7C3AED',
    members: ['剪', '视', '音', '发'],
    tagline: '商品图一键生成多平台短视频，提升内容生产效率。',
  },
  {
    id: 'brand-growth',
    name: '独立站品牌增长工作室',
    label: 'BRAND GROWTH',
    emoji: '🚀',
    color: '#DC2626',
    members: ['策', '写', '投', '析'],
    tagline: '从内容营销到流量转化，支持独立站品牌增长。',
  },
]

const LIVE_STUDIO = STUDIOS_V4[0]
const UPCOMING_STUDIOS = [
  ...STUDIOS_V4.slice(1),
  ...COMING_STUDIOS,
]

const DEMO_INPUT = '这 80 张商品图要上日本亚马逊，帮我换成本地化背景、模特，并翻译图中文字。'
const DEMO_THINK = [
  { phase: '解析指令', detail: '识别目标：日本市场、亚马逊平台、80 张商品图。' },
  { phase: '拆解任务', detail: '拆成抠图、背景生成、模特替换、图文翻译四条子任务。' },
  { phase: '匹配成员', detail: '背景去除员、场景生成员、模特替换员、图文翻译员进入队列。' },
  { phase: '规划顺序', detail: '先做主体处理，再生成场景与模特，最后翻译并归档。' },
  { phase: '校验规则', detail: '加载 Amazon JP 图片规范与日本市场视觉偏好。' },
]
const DEMO_AGENTS = [
  { char: '除', name: '背景去除员', role: '智能抠图', color: '#3B82F6', duration: 1100, output: '80 张透明底图' },
  { char: '景', name: '场景生成员', role: '本地化背景', color: '#0EA5E9', duration: 1300, output: '3 套日系场景' },
  { char: '模', name: '模特替换员', role: '虚拟模特', color: '#7C3AED', duration: 1200, output: '80 张模特合成图' },
  { char: '译', name: '图文翻译员', role: '图文翻译', color: '#D97706', duration: 900, output: '日语标注版本' },
]
const DEMO_DELIVERABLES = [
  '80 张日本市场本地化商品主图',
  '白底 / 场景 / 模特三套视觉版本',
  '日语图内文案标注版',
  '按 SKU 归档的素材包',
]

type DemoPhase = 'idle' | 'typing' | 'thinking' | 'orchestrating' | 'done'

function LiveDemo() {
  const [phase, setPhase] = useState<DemoPhase>('idle')
  const [typedLen, setTypedLen] = useState(0)
  const [thinkShown, setThinkShown] = useState(0)
  const [orchProgs, setOrchProgs] = useState([0, 0, 0, 0])
  const [orchDone, setOrchDone] = useState([false, false, false, false])
  const [delivShown, setDelivShown] = useState(0)
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([])
  const intervalsRef = useRef<ReturnType<typeof setInterval>[]>([])

  function clearAll() {
    timeoutsRef.current.forEach(clearTimeout)
    intervalsRef.current.forEach(clearInterval)
    timeoutsRef.current = []
    intervalsRef.current = []
  }

  useEffect(() => () => clearAll(), [])

  useEffect(() => {
    if (phase !== 'typing') return
    if (typedLen >= DEMO_INPUT.length) {
      const t = setTimeout(() => setPhase('thinking'), 450)
      timeoutsRef.current.push(t)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setTypedLen((l) => l + 1), 26)
    timeoutsRef.current.push(t)
    return () => clearTimeout(t)
  }, [phase, typedLen])

  useEffect(() => {
    if (phase !== 'thinking') return
    if (thinkShown >= DEMO_THINK.length) {
      const t = setTimeout(() => setPhase('orchestrating'), 450)
      timeoutsRef.current.push(t)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setThinkShown((n) => n + 1), 300)
    timeoutsRef.current.push(t)
    return () => clearTimeout(t)
  }, [phase, thinkShown])

  useEffect(() => {
    if (phase !== 'orchestrating') return
    const gaps = [0, 280, 560, 840]
    gaps.forEach((gap, idx) => {
      const st = setTimeout(() => {
        const startMs = Date.now()
        const dur = DEMO_AGENTS[idx].duration
        const iv = setInterval(() => {
          const pct = Math.min(100, Math.round(((Date.now() - startMs) / dur) * 100))
          setOrchProgs((prev) => {
            const next = [...prev]
            next[idx] = pct
            return next
          })
          if (pct >= 100) {
            clearInterval(iv)
            setOrchDone((prev) => {
              const next = [...prev]
              next[idx] = true
              return next
            })
          }
        }, 40)
        intervalsRef.current.push(iv)
      }, gap)
      timeoutsRef.current.push(st)
    })
    return clearAll
  }, [phase])

  useEffect(() => {
    if (phase !== 'orchestrating') return
    if (!orchDone.every(Boolean)) return
    if (delivShown >= DEMO_DELIVERABLES.length) return
    const t = setTimeout(() => setDelivShown((n) => n + 1), 240)
    timeoutsRef.current.push(t)
    return () => clearTimeout(t)
  }, [phase, orchDone, delivShown])

  useEffect(() => {
    if (phase !== 'orchestrating') return
    if (delivShown < DEMO_DELIVERABLES.length) return
    const t = setTimeout(() => setPhase('done'), 350)
    timeoutsRef.current.push(t)
    return () => clearTimeout(t)
  }, [phase, delivShown])

  function startDemo() {
    clearAll()
    setTypedLen(0)
    setThinkShown(0)
    setOrchProgs([0, 0, 0, 0])
    setOrchDone([false, false, false, false])
    setDelivShown(0)
    setPhase('typing')
  }

  function resetDemo() {
    clearAll()
    setPhase('idle')
    setTypedLen(0)
    setThinkShown(0)
    setOrchProgs([0, 0, 0, 0])
    setOrchDone([false, false, false, false])
    setDelivShown(0)
  }

  const isRunning = phase === 'typing' || phase === 'thinking' || phase === 'orchestrating'

  return (
    <div className="overflow-hidden rounded-3xl border border-agent/15 bg-white shadow-elevated">
      <div className="flex items-center justify-between border-b border-agent/10 bg-gradient-to-r from-[#F8FAFF] via-white to-[#F2FBFF] px-5 py-3">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex shrink-0 gap-1.5">
            <div className="h-3 w-3 rounded-full bg-red-400/60" />
            <div className="h-3 w-3 rounded-full bg-yellow-400/60" />
            <div className="h-3 w-3 rounded-full bg-green-400/60" />
          </div>
          <span className="ml-2 truncate text-[11px] font-mono text-ink-muted">visual-studio.di-matrix.ai</span>
        </div>
        <div className="flex items-center gap-2">
          {phase !== 'idle' && (
            <button onClick={resetDemo} className="inline-flex items-center gap-1 text-[11px] text-ink-muted hover:text-ink">
              <RotateCcw size={11} /> 重置
            </button>
          )}
          {phase === 'idle' && (
            <button onClick={startDemo} className="inline-flex h-7 items-center gap-1.5 rounded-md bg-agent px-3 text-[12px] font-semibold text-white hover:bg-agent-deep">
              <Play size={11} strokeWidth={2.5} /> 播放演示
            </button>
          )}
          {isRunning && (
            <span className="inline-flex items-center gap-1.5 text-[11px] text-ink-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-agent animate-pulse" />
              运行中
            </span>
          )}
          {phase === 'done' && <span className="text-[11px] font-semibold text-emerald-600">已完成</span>}
        </div>
      </div>

      <div className="grid min-h-[420px] gap-0 bg-[#F7F9FC] lg:grid-cols-[1fr_360px]">
        <div className="flex flex-col gap-4 p-5 md:p-6">
          {phase === 'idle' && (
            <div className="flex min-h-[330px] flex-col justify-end gap-4">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-agent text-xs font-extrabold text-white">室</div>
                <div className="max-w-[82%] rounded-2xl rounded-tl-md border border-agent/10 bg-white px-4 py-3 shadow-sm">
                  <p className="text-sm font-semibold text-ink">商品视觉工作室已就绪。</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    你可以像聊天一样描述目标市场、平台和素材要求，我会把任务拆给不同成员并汇总交付。
                  </p>
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  onClick={startDemo}
                  className="inline-flex items-center gap-2 rounded-2xl rounded-br-md bg-agent px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-agent/20 transition-colors hover:bg-agent-deep"
                >
                  <Play size={14} strokeWidth={2.5} />
                  发送一条示例需求
                </button>
              </div>
            </div>
          )}

          {phase !== 'idle' && (
            <div className="flex justify-end">
              <div className="max-w-[88%] rounded-2xl rounded-br-md bg-agent px-4 py-3 text-sm leading-relaxed text-white">
                {DEMO_INPUT.slice(0, typedLen)}
                {phase === 'typing' && typedLen < DEMO_INPUT.length && (
                  <span className="ml-0.5 inline-block h-4 w-0.5 bg-white/80 align-middle animate-pulse" />
                )}
              </div>
            </div>
          )}

          {(phase === 'thinking' || phase === 'orchestrating' || phase === 'done') && thinkShown > 0 && (
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-agent text-xs font-extrabold text-white">室</div>
              <div className="max-w-[88%] rounded-2xl rounded-tl-md border border-agent/10 bg-white px-4 py-3 shadow-sm">
                <div className="mb-3 flex items-center gap-2">
                  <Sparkles size={14} className="text-agent" />
                  <p className="text-sm font-semibold text-ink">收到，我先拆解任务并调度成员。</p>
                </div>
                <div className="space-y-2">
                  {DEMO_THINK.slice(0, thinkShown).map((item) => (
                    <div key={item.phase} className="flex items-start gap-2 text-[12px]">
                      <CheckCircle2 size={13} className="mt-0.5 shrink-0 text-emerald-600" />
                      <span className="w-16 shrink-0 font-semibold text-ink-soft">{item.phase}</span>
                      <span className="text-ink-muted">{item.detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {(phase === 'orchestrating' || phase === 'done') && orchProgs.some((prog) => prog > 0) && (
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-agent text-xs font-extrabold text-white">室</div>
              <div className="max-w-[88%] rounded-2xl rounded-tl-md border border-agent/10 bg-white px-4 py-3 shadow-sm">
                <p className="mb-3 text-sm font-semibold text-ink">正在编排 4 名成员并行处理。</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {DEMO_AGENTS.map((agent, idx) => {
                    const prog = orchProgs[idx]
                    const done = orchDone[idx]
                    const active = !done && prog > 0
                    return (
                      <div key={agent.name} className="rounded-xl border border-warm-soft bg-[#FAFAF8] p-3">
                        <div className="mb-2 flex items-center gap-2">
                          <div
                            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold text-white"
                            style={{ backgroundColor: done ? '#059669' : active ? agent.color : '#CBD5E1' }}
                          >
                            {done ? '✓' : agent.char}
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-[12px] font-semibold text-ink">{agent.name}</p>
                            <p className="truncate text-[10px] text-ink-muted">{done ? agent.output : active ? `${prog}%` : '排队中'}</p>
                          </div>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-white">
                          <div
                            className="h-full rounded-full transition-all duration-100"
                            style={{ width: `${prog}%`, backgroundColor: done ? '#059669' : agent.color }}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          )}

          {delivShown > 0 && (
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-extrabold text-white">交</div>
              <div className="max-w-[88%] rounded-2xl rounded-tl-md border border-emerald-100 bg-emerald-50 px-4 py-3 shadow-sm">
                <p className="mb-3 text-sm font-semibold text-emerald-900">已生成这批素材的交付清单。</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {DEMO_DELIVERABLES.slice(0, delivShown).map((item) => (
                    <div key={item} className="flex items-center gap-2 rounded-lg bg-white/80 px-3 py-2 text-[12px] font-medium text-ink">
                      <PackageCheck size={13} className="shrink-0 text-emerald-600" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <aside className="border-t border-agent/10 bg-white/85 p-5 lg:border-t-0 lg:border-l">
          <p className="mb-4 text-[10px] font-mono font-bold uppercase tracking-wider text-ink-muted">Studio Panel</p>
          <div className="mb-5 rounded-2xl border border-agent/10 bg-gradient-to-br from-agent/10 via-white to-sky-50 p-4">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-agent text-lg text-white">🖼️</div>
              <div>
                <p className="text-sm font-bold text-ink">商品视觉工作室</p>
                <p className="text-xs text-ink-muted">{phase === 'idle' ? '等待用户需求' : phase === 'done' ? '任务已完成' : '正在协同处理'}</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              {[
                { value: '4', label: '成员' },
                { value: '80', label: '图片' },
                { value: 'JP', label: '市场' },
              ].map((item) => (
                <div key={item.label} className="rounded-xl bg-white/75 px-2 py-2">
                  <div className="text-sm font-extrabold text-ink">{item.value}</div>
                  <div className="text-[10px] text-ink-muted">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            {DEMO_AGENTS.map((agent, idx) => {
              const prog = orchProgs[idx]
              const done = orchDone[idx]
              const active = !done && prog > 0
              return (
                <div key={agent.name} className="flex items-center gap-3 rounded-xl border border-warm-soft bg-white px-3 py-3">
                  <div
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold text-white"
                    style={{ backgroundColor: done ? '#059669' : active ? agent.color : '#CBD5E1' }}
                  >
                    {done ? '✓' : agent.char}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <span className="truncate text-[12px] font-semibold text-ink">{agent.name}</span>
                      <span className="shrink-0 text-[10px] text-ink-muted">{done ? '完成' : active ? `${prog}%` : '待命'}</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-warm-soft">
                      <div
                        className="h-full rounded-full transition-all duration-100"
                        style={{ width: `${prog}%`, backgroundColor: done ? '#059669' : agent.color }}
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </aside>
      </div>
    </div>
  )
}

export default function StudiosPageV4() {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden pt-20 pb-12 md:pt-28 md:pb-16">
        <div className="pointer-events-none absolute top-0 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-agent/5 blur-3xl" />
        <div className="pointer-events-none absolute left-[8%] top-28 hidden h-28 w-44 rotate-[-8deg] rounded-3xl border border-agent/10 bg-white/55 shadow-sm md:block" />
        <div className="pointer-events-none absolute right-[9%] top-36 hidden h-24 w-36 rotate-[7deg] rounded-3xl border border-cyan-200/50 bg-cyan-50/55 shadow-sm md:block" />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-full opacity-[0.18]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(135deg, rgba(37,99,235,0.18) 0 1px, transparent 1px 28px)',
          }}
        />
        <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-8 px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-agent/15 bg-white px-3 py-1.5 text-[11px] font-semibold text-agent shadow-sm">
            <Sparkles size={12} />
            Studios · 数字员工协作单元
          </div>
          <div className="space-y-4">
            <h1 className="text-4xl font-display font-extrabold leading-[1.16] tracking-tight text-ink md:text-[3.4rem]">
              一句话，调度一整个
              <br />
              <span className="text-agent">专业工作室。</span>
            </h1>
            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-ink-soft md:text-base">
              工作室不是单个工具，而是一组已经配置好的数字员工团队。你只需要描述目标，小迪会自动拆解任务、分配成员、串联步骤，并交付可直接使用的成品。
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link to="/chat?studio=visual" className="inline-flex h-11 items-center gap-2 rounded-lg bg-agent px-6 text-sm font-bold text-white shadow-lg shadow-agent/20 transition-colors hover:bg-agent-deep">
              试试视觉工作室 <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid w-full gap-3 pt-3 sm:grid-cols-3">
            {[
              { icon: Users, text: '多名员工协同' },
              { icon: Layers, text: '端到端交付' },
              { icon: Zap, text: '对话启动流程' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center justify-center gap-2 rounded-xl border border-warm-soft bg-white/80 px-4 py-3 text-sm font-medium text-ink-soft">
                <Icon size={15} className="text-agent" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-5 flex items-center gap-3">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-ink-muted">Live Demo</span>
            <div className="h-px flex-1 bg-warm-soft" />
            <span className="text-xs text-ink-muted">以跨境商品视觉工作室为例</span>
          </div>
          <LiveDemo />
        </div>
      </section>

      <section className="relative overflow-hidden bg-white py-14 md:py-16">
        <div className="pointer-events-none absolute left-1/2 top-0 h-56 w-[720px] -translate-x-1/2 rounded-full bg-agent/[0.06] blur-3xl" />
        <div className="mx-auto max-w-5xl px-6">
          <div className="relative mb-7">
            <div>
              <p className="mb-2 text-[10px] font-mono font-bold uppercase tracking-wider text-agent">Live Studio</p>
              <h2 className="text-2xl font-display font-bold text-ink md:text-[2rem]">已上岗工作室</h2>
            </div>
          </div>
          <div className="relative">
            <StudioCard studio={LIVE_STUDIO} featured />
          </div>
        </div>
      </section>

      <section className="bg-[#FCFBF8] py-14 md:py-16">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-7 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Lock size={13} className="text-ink-muted" />
              <h2 className="text-xl font-display font-bold text-ink">即将上岗工作室</h2>
            </div>
            <span className="hidden text-xs font-medium text-ink-muted md:inline">更多工作室正在配置中</span>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {UPCOMING_STUDIOS.map((studio) => (
              <div key={studio.id} className="group rounded-2xl border border-warm-soft bg-white/70 p-5 transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-card">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl text-xl" style={{ backgroundColor: `${studio.color}12` }}>
                    {studio.emoji}
                  </div>
                  <div className="min-w-0">
                    <p className="mb-0.5 text-[9px] font-mono font-bold uppercase tracking-wider text-ink-muted">{studio.label}</p>
                    <h3 className="text-sm font-bold leading-tight text-ink">{studio.name}</h3>
                  </div>
                </div>
                <p className="mb-4 text-xs leading-relaxed text-ink-muted">{studio.tagline}</p>
                <div className="mb-4 flex items-center gap-2">
                  {studio.members.map((member) => {
                    const char = typeof member === 'string' ? member : member.char
                    const key = typeof member === 'string' ? member : member.name
                    return (
                    <div key={key} className="flex h-6 w-6 items-center justify-center rounded-full text-[9px] font-extrabold" style={{ backgroundColor: `${studio.color}18`, color: studio.color }}>
                      {char}
                    </div>
                    )
                  })}
                </div>
                <Link to="/contact?intent=waitlist" className="inline-flex items-center gap-1 text-xs font-semibold text-ink-muted transition-colors hover:text-agent">
                  加入候补名单 <ArrowRight size={11} />
                </Link>
              </div>
            ))}
            <div className="rounded-2xl border border-agent/15 bg-white p-5 shadow-sm">
              <Building2 size={20} className="mb-4 text-agent" />
              <h3 className="mb-2 text-sm font-bold text-ink">想要自己的工作室？</h3>
              <p className="mb-4 text-xs leading-relaxed text-ink-muted">
                告诉我们你的业务流程，我们可以帮你配置专属员工组合和交付规范。
              </p>
              <Link to="/contact?intent=other" className="inline-flex items-center gap-1 text-xs font-semibold text-agent transition-all hover:gap-2">
                预约共创 <ArrowRight size={11} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-warm-soft bg-white/70 py-16 md:py-20">
        <div className="mx-auto grid max-w-5xl gap-10 px-6 md:grid-cols-[0.9fr_1.1fr] md:items-center">
          <div>
            <p className="mb-3 text-[10px] font-mono font-bold uppercase tracking-wider text-ink-muted">Why Studios</p>
            <h2 className="mb-4 text-2xl font-display font-bold leading-tight text-ink md:text-[2rem]">
              适合交给工作室的，不是一个动作，
              <br />
              而是一整段业务链路。
            </h2>
            <p className="text-sm leading-relaxed text-ink-soft">
              当任务需要多个专业动作协同、需要沉淀上下文、需要稳定复用交付标准时，工作室比单个员工更合适。
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: FileText, title: '交付物明确', desc: '从一开始就围绕报告、素材包、Listing、策略文档等最终产物编排。' },
              { icon: Users, title: '成员分工清楚', desc: '每个员工只处理自己擅长的环节，降低单点模型跑偏的概率。' },
              { icon: BarChart3, title: '过程可追踪', desc: '任务拆解、成员进度、阶段结果都能展示，方便运营团队验收。' },
              { icon: Sparkles, title: '越用越贴合', desc: '知识库、记忆和偏好持续沉淀，长期复用同一套业务标准。' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-2xl border border-warm-soft bg-white p-5">
                <Icon size={18} className="mb-3 text-agent" />
                <h3 className="mb-1.5 text-sm font-bold text-ink">{title}</h3>
                <p className="text-xs leading-relaxed text-ink-muted">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Building2 size={28} className="mx-auto mb-5 text-agent" />
          <h2 className="mb-3 text-2xl font-display font-bold text-ink md:text-3xl">
            你的行业还没有现成工作室？
          </h2>
          <p className="mx-auto mb-8 max-w-md text-sm leading-relaxed text-ink-soft">
            把你的业务流程讲给小迪，我们可以在 2-4 周内配置专属员工组合、知识库和交付模板。
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact?intent=other" className="inline-flex h-11 items-center gap-2 rounded-lg bg-agent px-7 text-sm font-semibold text-white transition-colors hover:bg-agent-deep">
              和我们聊聊 <ArrowRight size={14} />
            </Link>
            <Link to="/platform" className="text-sm font-semibold text-agent transition-colors hover:text-agent-deep">
              了解开放平台
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

function StudioCard({ studio, featured = false }: { studio: typeof STUDIOS_V4[0], featured?: boolean }) {
  if (featured) {
    return (
      <div className="relative overflow-hidden rounded-[1.75rem] border border-warm-soft bg-[#101217] text-white shadow-elevated">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(59,130,246,0.42),transparent_30%),radial-gradient(circle_at_82%_18%,rgba(45,212,191,0.22),transparent_24%),linear-gradient(135deg,#111827_0%,#111217_48%,#EEF5FF_48%,#F8FBFF_100%)]" />
        <div
          className="pointer-events-none absolute right-0 top-0 h-full w-[54%] opacity-70"
          style={{
            backgroundImage:
              'linear-gradient(45deg, rgba(59,130,246,0.12) 25%, transparent 25%), linear-gradient(-45deg, rgba(59,130,246,0.12) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgba(59,130,246,0.12) 75%), linear-gradient(-45deg, transparent 75%, rgba(59,130,246,0.12) 75%)',
            backgroundPosition: '0 0, 0 12px, 12px -12px, -12px 0',
            backgroundSize: '24px 24px',
          }}
        />

        <div className="relative grid min-h-[500px] gap-0 lg:grid-cols-[0.96fr_1.04fr]">
          <div className="flex flex-col justify-between p-6 md:p-8">
            <div>
              <div className="mb-8 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/12 text-lg">{studio.emoji}</div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-white/60">Visual Studio</span>
                </div>
                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold text-white">已上岗</span>
              </div>

              <h3 className="mb-4 whitespace-nowrap text-[1.45rem] font-display font-extrabold leading-none tracking-normal text-white sm:text-[2.1rem] md:text-[2.65rem] lg:text-[2.85rem]">
                跨境商品视觉工作室
              </h3>
              <p className="mb-6 whitespace-nowrap text-[10px] leading-relaxed text-white/70 sm:text-[13px] md:text-sm">
                批量生成可上架的本地化商品视觉：抠图、场景、模特、图文翻译一次编排。
              </p>

              <div className="mb-7 flex flex-wrap gap-2">
                {[
                  ['技能', '抠图 / 场景 / 模特'],
                  ['记忆', '品牌偏好复用'],
                  ['知识库', '平台规格校验'],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-full border border-white/12 bg-white/10 px-3 py-2 backdrop-blur">
                    <span className="mr-2 text-[11px] font-bold text-cyan-200">{label}</span>
                    <span className="text-[11px] text-white/72">{value}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2">
                {studio.members.map((member, idx) => (
                  <div
                    key={member.name}
                    title={`${member.name} · ${member.role}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-[11px] font-extrabold text-white shadow-sm"
                    style={{ backgroundColor: idx === 0 ? studio.color : ['#0EA5E9', '#7C3AED', '#D97706'][idx - 1] || studio.color }}
                  >
                    {member.char}
                  </div>
                ))}
                <span className="ml-2 text-xs font-medium text-white/58">4 名数字员工协同</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to={`/chat?studio=${studio.id}`} className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-ink shadow-lg shadow-black/20 transition-colors hover:bg-blue-50">
                进入工作室 <ArrowRight size={14} />
              </Link>
              <Link to={`/studios/${studio.id}`} className="inline-flex h-11 items-center gap-2 rounded-full border border-white/18 bg-white/8 px-5 text-sm font-semibold text-white/80 transition-colors hover:bg-white/12 hover:text-white">
                查看详情
              </Link>
            </div>
          </div>

          <div className="relative min-h-[450px] p-5 md:p-8">
            <div className="absolute right-8 top-8 h-44 w-44 rounded-[2rem] border border-agent/25 bg-white/30" />
            <div className="absolute right-16 top-16 h-44 w-44 rounded-[2rem] border border-dashed border-agent/30 bg-white/20" />

            <div className="absolute left-7 top-12 w-[47%] rotate-[-3deg] overflow-hidden rounded-[1.4rem] border border-white/60 bg-white shadow-2xl shadow-blue-900/10">
              <div className="aspect-[4/3] bg-[linear-gradient(135deg,#DCEAFF,#F8FBFF_42%,#B7E8FF)] p-4">
                <div className="h-full rounded-2xl border-2 border-white/80 bg-[radial-gradient(circle_at_50%_35%,#60A5FA_0_18%,transparent_19%),radial-gradient(circle_at_50%_62%,#1D4ED8_0_24%,transparent_25%)]" />
              </div>
              <div className="flex items-center justify-between px-4 py-3 text-[11px] font-bold text-ink">
                <span>Before</span>
                <span className="text-ink-muted">IMG_0842</span>
              </div>
            </div>

            <div className="absolute bottom-12 right-9 w-[53%] rotate-[2deg] overflow-hidden rounded-[1.4rem] border border-white/70 bg-white shadow-2xl shadow-blue-900/15">
              <div
                className="relative aspect-[4/3]"
                style={{
                  backgroundImage:
                    'linear-gradient(45deg, #EAF2FF 25%, transparent 25%), linear-gradient(-45deg, #EAF2FF 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #EAF2FF 75%), linear-gradient(-45deg, transparent 75%, #EAF2FF 75%)',
                  backgroundPosition: '0 0, 0 12px, 12px -12px, -12px 0',
                  backgroundSize: '24px 24px',
                }}
              >
                <div className="absolute inset-8 rounded-3xl border-2 border-agent/50 bg-white/45" />
                <div className="absolute left-9 top-10 h-16 w-24 rounded-xl bg-gradient-to-br from-agent to-cyan-300 shadow-xl" />
                <div className="absolute bottom-8 left-10 rounded-full bg-emerald-100 px-3 py-1 text-[10px] font-extrabold text-emerald-700">BG REMOVED</div>
              </div>
              <div className="flex items-center justify-between px-4 py-3 text-[11px] font-bold text-ink">
                <span>Ready for JP</span>
                <span className="text-agent">PNG</span>
              </div>
            </div>

            <div className="absolute left-10 bottom-16 grid w-44 gap-2 rounded-2xl border border-white/70 bg-white/80 p-3 text-ink shadow-xl shadow-blue-900/10 backdrop-blur">
              {[
                ['输入', '商品图'],
                ['编排', '4 员工'],
                ['输出', '素材包'],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between text-[11px]">
                  <span className="text-ink-muted">{label}</span>
                  <span className="font-extrabold">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-warm-soft bg-white transition-all hover:-translate-y-0.5 hover:shadow-elevated">
      <div className="h-1 w-full" style={{ backgroundColor: studio.color }} />
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-5 flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl" style={{ backgroundColor: `${studio.color}12` }}>
            {studio.emoji}
          </div>
          <div className="min-w-0 pt-0.5">
            <p className="mb-1 text-[9px] font-mono font-bold uppercase tracking-[0.15em] text-ink-muted">{studio.label}</p>
            <h3 className="text-base font-bold leading-tight text-ink">{studio.name}</h3>
          </div>
        </div>

        <p className="mb-4 text-sm leading-relaxed text-ink-soft">{studio.tagline}</p>

        <div className="mb-5 flex items-center gap-2">
          {studio.members.map((member) => (
            <div
              key={member.name}
              title={`${member.name} · ${member.role}`}
              className="flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-extrabold text-white"
              style={{ backgroundColor: studio.color }}
            >
              {member.char}
            </div>
          ))}
          <span className="text-[11px] text-ink-muted">{studio.members.length} 名成员协作</span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3">
          <Link to={`/chat?studio=${studio.id}`} className="inline-flex items-center gap-1.5 text-sm font-semibold transition-all group-hover:gap-2.5" style={{ color: studio.color }}>
            试一试 <ArrowRight size={13} />
          </Link>
          <Link to={`/studios/${studio.id}`} className="text-xs font-semibold text-ink-muted transition-colors hover:text-ink">
            查看详情
          </Link>
        </div>
      </div>
    </div>
  )
}
