import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Database,
  Globe2,
  Layers,
  Link2,
  PlayCircle,
  RefreshCw,
  Settings2,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react'

const SOLUTIONS = [
  {
    id: 'sku-global',
    label: 'E-COMMERCE PIPELINE',
    eyebrow: '跨境 SKU 自动上架',
    title: '国内店铺新增 SKU，海外站自动生成上架草稿。',
    desc: '连接淘宝/天猫、亚马逊或 Shopify 后，新品图文自动本地化、生成 Listing、校验平台规则，并推送到目标后台。',
    color: '#2563EB',
    accent: '#22D3EE',
    source: '淘宝 / 天猫 / ERP',
    target: 'Amazon JP / Shopify',
    metrics: ['新品同步自动化', '人工上架 -70%', '规则校验内置'],
    steps: ['采集 SKU', '图文本地化', 'Listing 生成', '发布草稿'],
    abilities: ['技能组合', '店铺记忆', '平台知识库'],
  },
  {
    id: 'short-drama',
    label: 'MEDIA PIPELINE',
    eyebrow: '短剧多语发行',
    title: '视频入库后，多语字幕、配音和平台物料持续生成。',
    desc: '连接视频资产库和投放平台，自动完成字幕翻译、AI 配音、口型同步、封面生成和多平台格式打包。',
    color: '#7C3AED',
    accent: '#F472B6',
    source: '视频资产库',
    target: 'TikTok / YouTube / Reels',
    metrics: ['5 语种同步', '译制成本 -80%', '上线周期缩短'],
    steps: ['读取视频', '多语译制', '物料打包', '投放交付'],
    abilities: ['译制技能', '风格记忆', '平台规格库'],
  },
  {
    id: 'market-watch',
    label: 'RESEARCH PIPELINE',
    eyebrow: '市场与竞品监控',
    title: '关键词设好后，每周自动产出可汇报的洞察报告。',
    desc: '持续采集竞品、价格、评论、关键词和榜单变化，自动生成周报、PPT 和运营建议。',
    color: '#059669',
    accent: '#A3E635',
    source: '关键词 / 竞品列表',
    target: '周报 / PPT / 邮件',
    metrics: ['定时自动运行', '调研耗时 -75%', '洞察持续沉淀'],
    steps: ['采集数据', '识别变化', '生成洞察', '推送报告'],
    abilities: ['采集技能', '行业记忆', '报告模板库'],
  },
]

const PIPELINE_STEPS = [
  { icon: Link2, title: '连接系统', desc: '店铺、ERP、视频库、数据源或平台账号授权接入。' },
  { icon: Settings2, title: '配置规则', desc: '目标市场、输出格式、审核节点和发布策略一次设定。' },
  { icon: RefreshCw, title: '持续运行', desc: '新增数据自动触发，不需要每次打开页面手动操作。' },
  { icon: CheckCircle2, title: '推送交付', desc: '素材包、草稿、报告或运营建议直接进入目标业务系统。' },
]

const COMPARISON = [
  ['触发方式', '人工上传 / 对话指令', '系统新增数据自动触发'],
  ['处理对象', '单次任务或项目', '持续运行的业务流'],
  ['知识能力', '任务内使用', '长期沉淀规则、记忆和模板'],
  ['交付位置', '下载或页面查看', '推送到店铺、后台、邮件或协作系统'],
]

function PracticeCard({ item }: { item: typeof SOLUTIONS[number] }) {
  return (
    <article className="group relative overflow-hidden rounded-[1.75rem] border border-warm-soft bg-white shadow-card transition-all hover:-translate-y-0.5 hover:shadow-elevated">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,#F8FBFF_0%,#F4F7FF_44%,#FFF9F0_44%,#FFFFFF_100%)]" />
      <div className="pointer-events-none absolute left-0 top-0 h-full w-[48%] opacity-60" style={{ background: `radial-gradient(circle at 20% 20%, ${item.color}26, transparent 36%)` }} />
      <div
        className="pointer-events-none absolute right-0 top-0 h-full w-[56%] opacity-[0.38]"
        style={{
          backgroundImage:
            'linear-gradient(45deg, rgba(37,99,235,0.10) 25%, transparent 25%), linear-gradient(-45deg, rgba(37,99,235,0.10) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgba(37,99,235,0.10) 75%), linear-gradient(-45deg, transparent 75%, rgba(37,99,235,0.10) 75%)',
          backgroundPosition: '0 0, 0 12px, 12px -12px, -12px 0',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative grid min-h-[390px] gap-0 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="flex flex-col justify-between p-6 md:p-8">
          <div>
            <div className="mb-8 flex items-start justify-between gap-4">
              <div>
                <p className="mb-2 text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-ink-muted">{item.label}</p>
                <h3 className="max-w-[11em] text-[2rem] font-display font-extrabold leading-[1.05] text-ink md:text-[2.65rem]">{item.eyebrow}</h3>
              </div>
              <span className="shrink-0 rounded-full bg-white/80 px-3 py-1 text-[11px] font-bold text-ink-muted ring-1 ring-warm-soft">Practice</span>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-ink-soft">{item.desc}</p>
          </div>

          <div className="mt-8">
            <div className="mb-4 flex flex-wrap gap-2">
              {item.abilities.map((ability) => (
                <span key={ability} className="rounded-full px-3 py-1.5 text-[11px] font-bold" style={{ backgroundColor: `${item.color}12`, color: item.color }}>
                  {ability}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link to={`/contact?intent=solution&scenario=${item.id}`} className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-sm font-bold text-white shadow-lg shadow-ink/10 transition-colors hover:bg-agent">
                评估实践 <ArrowRight size={14} />
              </Link>
              <Link to="/chat?demo=solution" className="inline-flex h-10 items-center gap-2 rounded-full border border-ink/12 bg-white/70 px-5 text-sm font-semibold text-ink-soft transition-colors hover:border-agent/25 hover:text-agent">
                看演示
              </Link>
            </div>
          </div>
        </div>

        <div className="relative min-h-[360px] p-5 md:p-8">
          <div className="absolute left-8 top-8 rounded-2xl border border-white/70 bg-white px-4 py-3 text-ink shadow-xl shadow-blue-900/10">
            <p className="text-[10px] font-bold uppercase tracking-wider text-ink-muted">Trigger</p>
            <p className="mt-1 text-sm font-extrabold">{item.source}</p>
          </div>
          <div className="absolute right-8 bottom-8 rounded-2xl border border-white/70 bg-white px-4 py-3 text-ink shadow-xl shadow-blue-900/10">
            <p className="text-[10px] font-bold uppercase tracking-wider text-ink-muted">Delivery</p>
            <p className="mt-1 text-sm font-extrabold">{item.target}</p>
          </div>

          <div className="absolute left-1/2 top-1/2 w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-[1.6rem] border border-white/80 bg-white/88 p-4 text-ink shadow-2xl shadow-blue-900/15 backdrop-blur">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-ink-muted">Workflow Blueprint</p>
                <p className="mt-1 text-xs font-bold text-ink-soft">{item.title}</p>
              </div>
              <span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700">Live</span>
            </div>
            <div className="grid gap-2">
              {item.steps.map((step, stepIdx) => (
                <div key={step} className="flex items-center gap-2 rounded-xl bg-[#F8FAFC] px-3 py-2">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[10px] font-extrabold text-white" style={{ backgroundColor: item.color }}>
                    {stepIdx + 1}
                  </div>
                  <span className="text-xs font-bold text-ink">{step}</span>
                  {stepIdx < item.steps.length - 1 && <ArrowRight size={12} className="ml-auto text-ink-muted" />}
                </div>
              ))}
            </div>
          </div>

          <div className="absolute bottom-8 left-8 flex max-w-[56%] flex-wrap gap-2">
            {item.metrics.map((metric) => (
              <span key={metric} className="rounded-full border border-white/70 bg-white/80 px-3 py-1.5 text-[11px] font-bold text-ink shadow-sm">
                {metric}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}

export default function UseCasesPageV4() {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden pt-20 pb-14 md:pt-28 md:pb-18">
        <div className="pointer-events-none absolute top-0 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-agent/5 blur-3xl" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.28]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(37,99,235,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.08) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="pointer-events-none absolute left-[16%] top-32 hidden h-2 w-2 rounded-full bg-agent/50 shadow-[130px_52px_0_rgba(37,99,235,0.22),260px_-28px_0_rgba(37,99,235,0.16),540px_70px_0_rgba(37,99,235,0.18)] md:block" />
        <div className="pointer-events-none absolute right-[12%] top-32 hidden h-20 w-36 rounded-2xl border border-agent/10 bg-white/45 rotate-6 md:block" />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-agent/15 bg-white px-3 py-1.5 text-[11px] font-semibold text-agent shadow-sm">
            <Zap size={12} />
            Practice · 场景实践
          </div>
          <h1 className="mx-auto max-w-3xl text-4xl font-display font-extrabold leading-[1.16] tracking-tight text-ink md:text-[3.4rem]">
            设置一次，让业务流程
            <br />
            <span className="text-agent">自动持续运行。</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-ink-soft md:text-base">
            把已经验证过的业务打法沉淀成可复用流程，让数字员工按规则协同执行，在真实业务中持续交付结果。
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              { icon: Database, text: '外部系统接入' },
              { icon: RefreshCw, text: '新增数据自动触发' },
              { icon: ShieldCheck, text: '规则与审核内置' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center justify-center gap-2 rounded-xl border border-warm-soft bg-white/80 px-4 py-3 text-sm font-medium text-ink-soft">
                <Icon size={15} className="text-agent" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-14 md:pb-20">
        <div className="mx-auto max-w-5xl space-y-6 px-6">
          {SOLUTIONS.map((item) => (
            <PracticeCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="border-y border-warm-soft bg-white/70 py-16 md:py-20">
        <div className="mx-auto grid max-w-5xl gap-10 px-6 md:grid-cols-[0.9fr_1.1fr] md:items-start">
          <div>
            <p className="mb-3 text-[10px] font-mono font-bold uppercase tracking-wider text-ink-muted">Automated Pipeline</p>
            <h2 className="mb-4 text-2xl font-display font-bold leading-tight text-ink md:text-[2rem]">
              它不是一次任务，
              <br />
              是一条持续运转的业务流水线。
            </h2>
            <p className="text-sm leading-relaxed text-ink-soft">
              工作室仍需要用户通过对话参与项目，而场景解决方案会接入你的真实系统，在业务数据变化时自动触发处理和交付。
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {PIPELINE_STEPS.map(({ icon: Icon, title, desc }) => (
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
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-7 flex items-center justify-between gap-4">
            <div>
              <p className="mb-2 text-[10px] font-mono font-bold uppercase tracking-wider text-ink-muted">Product Depth</p>
              <h2 className="text-2xl font-display font-bold text-ink">和 Agent、工作室的边界</h2>
            </div>
            <Link to="/studios" className="hidden text-sm font-semibold text-agent hover:text-agent-deep md:inline-flex md:items-center md:gap-1">
              查看工作室 <ArrowRight size={13} />
            </Link>
          </div>
          <div className="overflow-hidden rounded-2xl border border-warm-soft bg-white">
            {COMPARISON.map(([dim, normal, solution], idx) => (
              <div key={dim} className={`grid gap-4 px-5 py-4 md:grid-cols-[0.8fr_1fr_1fr] ${idx !== 0 ? 'border-t border-warm-soft' : ''}`}>
                <div className="text-sm font-bold text-ink">{dim}</div>
                <div className="text-sm text-ink-muted">{normal}</div>
                <div className="text-sm font-semibold text-agent">{solution}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Sparkles size={28} className="mx-auto mb-5 text-agent" />
          <h2 className="mb-3 text-2xl font-display font-bold text-ink md:text-3xl">
            想把哪条业务流自动化？
          </h2>
          <p className="mx-auto mb-8 max-w-md text-sm leading-relaxed text-ink-soft">
            告诉我们你的数据来源、目标系统和交付标准，我们可以先用 Sandbox 跑通一个最小闭环。
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact?intent=solution" className="inline-flex h-11 items-center gap-2 rounded-lg bg-agent px-7 text-sm font-semibold text-white transition-colors hover:bg-agent-deep">
              预约方案评估 <ArrowRight size={14} />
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
