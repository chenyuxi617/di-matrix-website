import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Star,
  Globe,
  PenLine,
  Shield,
  TrendingUp,
  Search,
  Sparkles,
  Building2,
  Workflow,
  Users,
  Crown,
  ExternalLink,
} from 'lucide-react'

const PURPLE = '#5B2C82'
const PURPLE_DEEP = '#3F1D5C'

/* ─── 筛选体系 ─── */
type SceneKey = 'oversea' | 'content' | 'ops' | 'growth'
type TierKey = 'pro' | 'enterprise' | 'custom'
type FilterKey = 'featured' | SceneKey | TierKey

interface NavItem {
  key: FilterKey
  label: string
  icon: typeof Star
}

interface NavGroup {
  groupLabel: string
  items: NavItem[]
}

const NAV_STRUCTURE: (NavItem | NavGroup)[] = [
  { key: 'featured', label: '精选', icon: Star },
  {
    groupLabel: '按场景',
    items: [
      { key: 'oversea', label: '出海与本地化', icon: Globe },
      { key: 'content', label: '内容生产', icon: PenLine },
      { key: 'ops', label: '运维与服务', icon: Shield },
      { key: 'growth', label: '销售与增长', icon: TrendingUp },
    ],
  },
  {
    groupLabel: '按归属',
    items: [
      { key: 'pro', label: '专业版含', icon: Sparkles },
      { key: 'enterprise', label: '仅企业版', icon: Crown },
      { key: 'custom', label: '可定制', icon: Building2 },
    ],
  },
]

const ALL_NAV_ITEMS: NavItem[] = NAV_STRUCTURE.flatMap((entry) =>
  'groupLabel' in entry ? entry.items : [entry]
)

/* ─── 工作流数据 ─── */
interface Workflow {
  id: string
  scene: SceneKey
  tier: 'pro' | 'pro-plus' | 'enterprise'
  customizable?: boolean
  featured?: boolean
  emoji: string
  name: string
  desc: string
  team: string[] // 团队成员（员工名）
  metrics: { label: string; value: string }[] // 价值指标
  steps: number // 节点数
  parallel?: boolean // 是否并行
}

const WORKFLOWS: Workflow[] = [
  // ══ 出海与本地化 ══
  {
    id: 'wf-drama-oversea',
    scene: 'oversea',
    tier: 'pro',
    customizable: true,
    featured: true,
    emoji: '🎬',
    name: '短剧出海全链路',
    desc: '一句话启动三人团队：多语字幕 + 配音 + 商品页本地化 + 评论应援，36h 交付完成。',
    team: ['小剧', '小译', '小服'],
    metrics: [
      { label: '译制成本', value: '-80%' },
      { label: '上架速度', value: '5×' },
    ],
    steps: 3,
    parallel: true,
  },
  {
    id: 'wf-cross-border-listing',
    scene: 'oversea',
    tier: 'pro',
    customizable: true,
    featured: true,
    emoji: '🛒',
    name: '跨境电商上架',
    desc: '商品图翻译 → Listing 文案生成 → 平台合规检查 → 评论分析。Shopee / Lazada / Amazon 一键上架。',
    team: ['小译', '小写', '小评'],
    metrics: [
      { label: '上架耗时', value: '-75%' },
      { label: '本地化覆盖', value: '30+ 语种' },
    ],
    steps: 4,
  },
  {
    id: 'wf-localization-batch',
    scene: 'oversea',
    tier: 'pro-plus',
    emoji: '🗺️',
    name: '官网与营销物料本地化',
    desc: '一次产出多语言官网 + 落地页 + 邮件模板 + 社媒话术，自动适配文化差异和合规要求。',
    team: ['小译', '小编', '小核'],
    metrics: [
      { label: '交付周期', value: '3 周→3 天' },
      { label: '一致性', value: '术语库自动对齐' },
    ],
    steps: 3,
  },

  // ══ 内容生产 ══
  {
    id: 'wf-market-research',
    scene: 'content',
    tier: 'pro',
    customizable: true,
    featured: true,
    emoji: '📊',
    name: '市场调研报告',
    desc: '数据采集 → 竞品分析 → 趋势研判 → 输出 PPT，覆盖任意赛道、可自动追加现场补问。',
    team: ['小研', '小析', '小演'],
    metrics: [
      { label: '交付周期', value: '5 天→半天' },
      { label: '信息源', value: '50+ 公开数据' },
    ],
    steps: 4,
  },
  {
    id: 'wf-content-distribution',
    scene: 'content',
    tier: 'pro',
    emoji: '✏️',
    name: '内容矩阵分发',
    desc: '一篇长文自动适配 8 个平台：公众号、小红书、知乎、X、LinkedIn… 风格 / 长度 / 配图全部本地化。',
    team: ['小编', '小裁', '小发'],
    metrics: [
      { label: '产出', value: '1 篇 → 8 平台' },
      { label: '提效', value: '运营 -60%' },
    ],
    steps: 3,
  },
  {
    id: 'wf-podcast-repurpose',
    scene: 'content',
    tier: 'pro-plus',
    emoji: '🎙️',
    name: '播客 / 长视频二创',
    desc: '识别录音 → 提炼金句 → 生成博客 + Newsletter + 短视频脚本 + 社媒帖文。',
    team: ['小听', '小写', '小剪'],
    metrics: [
      { label: '产出', value: '半小时' },
      { label: 'SEO 覆盖', value: '+12 关键词' },
    ],
    steps: 4,
  },
  {
    id: 'wf-edu-courseware',
    scene: 'content',
    tier: 'pro-plus',
    emoji: '🎓',
    name: '学术课件生产',
    desc: '主题输入 → 文献综述 → 教学讲稿 + 互动 PPT + 课后练习生成。',
    team: ['小研', '小师', '小演'],
    metrics: [
      { label: '备课工时', value: '-70%' },
      { label: '配套', value: '讲稿+PPT+作业' },
    ],
    steps: 3,
  },

  // ══ 运维与服务 ══
  {
    id: 'wf-aiops-incident',
    scene: 'ops',
    tier: 'enterprise',
    customizable: true,
    featured: true,
    emoji: '🛡️',
    name: '告警 → 根因 → 工单',
    desc: '7×24 接收告警 → 关联日志/拓扑 → 输出根因 → 自动开工单并通知值班，全链路闭环。',
    team: ['小哨', '小知', '小服'],
    metrics: [
      { label: 'MTTR', value: '-45%' },
      { label: '误报率', value: '-60%' },
    ],
    steps: 4,
  },
  {
    id: 'wf-cs-quality',
    scene: 'ops',
    tier: 'enterprise',
    emoji: '🎧',
    name: '客服质检与改进',
    desc: '抓取对话样本 → 自动质检评分 → 投诉根因聚类 → 推送话术改进给一线。',
    team: ['小听', '小评', '小教'],
    metrics: [
      { label: '投诉率', value: '-30%' },
      { label: '抽检覆盖', value: '5%→100%' },
    ],
    steps: 4,
  },
  {
    id: 'wf-public-monitor',
    scene: 'ops',
    tier: 'enterprise',
    emoji: '🔍',
    name: '舆情与日志监控',
    desc: '7×24 实时抓取新闻 / 论坛 / 社媒 / 内部日志，情绪聚合 + 敏感事件告警 + 周报自动生成。',
    team: ['小爬', '小情', '小报'],
    metrics: [
      { label: '响应时间', value: '小时→分钟' },
      { label: '覆盖渠道', value: '20+' },
    ],
    steps: 3,
  },

  // ══ 销售与增长 ══
  {
    id: 'wf-lead-nurture',
    scene: 'growth',
    tier: 'pro-plus',
    emoji: '📞',
    name: '线索培育全自动',
    desc: '抓取目标公司 → 个性化首封触达 → 多轮跟进 → 邀约会议，全流程在 CRM 里闭环。',
    team: ['小寻', '小聊', '小约'],
    metrics: [
      { label: '回复率', value: '+25%' },
      { label: '会议转化', value: '×3' },
    ],
    steps: 4,
  },
  {
    id: 'wf-revenue-review',
    scene: 'growth',
    tier: 'pro',
    emoji: '💰',
    name: '季度业绩自动复盘',
    desc: '汇聚 ERP / 广告 / 渠道数据 → 自动归因分析 → 输出董事会版 PPT + 同比解读。',
    team: ['小数', '小析', '小演'],
    metrics: [
      { label: '复盘工时', value: '2 周→1 天' },
      { label: '维度', value: '渠道+品类+地区' },
    ],
    steps: 3,
  },
  {
    id: 'wf-price-intel',
    scene: 'growth',
    tier: 'enterprise',
    emoji: '🏷️',
    name: '价格情报作战室',
    desc: '实时抓取竞品定价 → 弹性测算 → 推送调价建议 → 联动促销 / 库存策略。',
    team: ['小爬', '小算', '小报'],
    metrics: [
      { label: '价格响应', value: '日→分钟' },
      { label: '毛利', value: '+3-5pt' },
    ],
    steps: 4,
  },
]

/* ─── 分类描述 ─── */
const FILTER_META: Record<FilterKey, { title: string; desc: string }> = {
  featured: { title: '精选团队工作流', desc: '已经跑通过的开箱方案，复制即可上线' },
  oversea: { title: '出海与本地化', desc: '内容、商品、网站、邮件 — 一次配置多语言交付' },
  content: { title: '内容生产', desc: '从调研到分发：研究、创作、改写、上架，端到端流水线' },
  ops: { title: '运维与服务', desc: 'AIOps、舆情、客服质检 — 7×24 把噪音变成可处理动作' },
  growth: { title: '销售与增长', desc: '线索 / 复盘 / 价格 / 增长实验，让数字员工守住 KPI' },
  pro: { title: '专业版工作流', desc: '订阅专业版即可使用，1 条免费 + 按需加购' },
  enterprise: { title: '企业版独享工作流', desc: '私有化部署、敏感场景、深度定制' },
  custom: { title: '可深度定制', desc: '提供蓝本，2-4 周内可基于你的流程裁剪上线' },
}

const SCENE_KEYS: SceneKey[] = ['oversea', 'content', 'ops', 'growth']
const TIER_KEYS: TierKey[] = ['pro', 'enterprise', 'custom']

/* ─── 子组件：工作流卡片 ─── */
function WorkflowCard({ wf }: { wf: Workflow }) {
  const isEnterprise = wf.tier === 'enterprise'
  const tierLabel =
    wf.tier === 'pro'
      ? '专业版含 1 条'
      : wf.tier === 'pro-plus'
      ? '专业版可加购'
      : '仅企业版'

  return (
    <div className="group flex flex-col rounded-2xl border border-warm-soft bg-white overflow-hidden hover:shadow-elevated hover:border-[color:var(--purple)]/30 transition-all"
      style={{ ['--purple' as string]: PURPLE } as React.CSSProperties}
    >
      {/* 头图区 */}
      <div
        className="relative aspect-[16/9] flex items-center justify-center overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${PURPLE}10 0%, ${PURPLE}06 50%, transparent 100%)`,
        }}
      >
        {/* 装饰：编排管线示意 */}
        <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-20">
          {Array.from({ length: wf.steps }).map((_, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="h-3 w-3 rounded" style={{ backgroundColor: PURPLE }} />
              {i < wf.steps - 1 && (
                <div className="h-px w-6" style={{ backgroundColor: PURPLE }} />
              )}
            </div>
          ))}
        </div>
        {/* emoji */}
        <span className="text-[44px] relative z-10 drop-shadow-sm">{wf.emoji}</span>
        {/* 角标 */}
        {wf.featured && (
          <span
            className="absolute top-2 left-2 text-[9px] px-1.5 py-0.5 rounded font-semibold"
            style={{ backgroundColor: `${PURPLE}15`, color: PURPLE }}
          >
            精选
          </span>
        )}
        {/* 步骤数 */}
        <span className="absolute top-2 right-2 inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-white/80 backdrop-blur-sm text-[9px] font-mono font-semibold text-ink-soft">
          <Workflow size={9} style={{ color: PURPLE }} />
          {wf.steps} 节点{wf.parallel ? ' · 并行' : ''}
        </span>
      </div>

      {/* 内容 */}
      <div className="flex flex-1 flex-col p-4 pb-5">
        {/* 名称 + 版本角标 */}
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <h3 className="text-sm font-semibold text-ink leading-tight">{wf.name}</h3>
          {isEnterprise && (
            <span className="shrink-0 inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold tracking-wide bg-amber-50 border border-amber-200 text-amber-700">
              <Crown size={8} />
              企业版
            </span>
          )}
        </div>
        <p className="text-xs text-ink-muted leading-relaxed line-clamp-2 mb-3">{wf.desc}</p>

        {/* 团队成员 */}
        <div className="flex items-center gap-1.5 mb-3">
          <Users size={11} className="text-ink-muted shrink-0" />
          <div className="flex flex-wrap gap-1">
            {wf.team.map((m) => (
              <span
                key={m}
                className="text-[10px] px-1.5 py-0.5 rounded font-medium"
                style={{ backgroundColor: `${PURPLE}10`, color: PURPLE_DEEP }}
              >
                {m}
              </span>
            ))}
          </div>
        </div>

        {/* 价值指标 */}
        <div className="grid grid-cols-2 gap-2 pt-3 border-t border-warm-soft mb-3">
          {wf.metrics.map((m) => (
            <div key={m.label}>
              <p className="text-[9px] font-mono text-ink-muted uppercase tracking-wider">{m.label}</p>
              <p className="text-[13px] font-display font-bold text-hk leading-tight mt-0.5">{m.value}</p>
            </div>
          ))}
        </div>

        {/* 操作 */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-1">
          <span className="text-[10px] text-ink-muted">{tierLabel}</span>
          <div className="flex items-center gap-2">
            {wf.customizable && (
              <Link
                to="/contact?intent=enterprise"
                className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold border border-warm-soft text-ink-soft hover:bg-warm-soft transition-colors"
              >
                <Building2 size={10} />
                定制
              </Link>
            )}
            <Link
              to={isEnterprise ? '/contact?intent=enterprise' : '/signup'}
              className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-[11px] font-semibold text-white hover:opacity-90 transition-opacity"
              style={{ backgroundColor: PURPLE }}
            >
              {isEnterprise ? '咨询启用' : '加入团队'}
              <ArrowRight size={10} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── 主组件 ─── */
export default function WorkflowsPage() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('featured')
  const [searchQuery, setSearchQuery] = useState('')

  const meta = FILTER_META[activeFilter]

  const filtered = WORKFLOWS.filter((w) => {
    let matchFilter = false
    if (activeFilter === 'featured') {
      matchFilter = !!w.featured
    } else if (SCENE_KEYS.includes(activeFilter as SceneKey)) {
      matchFilter = w.scene === activeFilter
    } else if (TIER_KEYS.includes(activeFilter as TierKey)) {
      if (activeFilter === 'pro') matchFilter = w.tier === 'pro' || w.tier === 'pro-plus'
      else if (activeFilter === 'enterprise') matchFilter = w.tier === 'enterprise'
      else if (activeFilter === 'custom') matchFilter = !!w.customizable
    }
    const matchSearch =
      searchQuery === '' || w.name.includes(searchQuery) || w.desc.includes(searchQuery)
    return matchFilter && matchSearch
  })

  return (
    <div className="w-full">
      {/* 主体：左分类 + 右列表 */}
      <section className="pt-6 pb-16 md:pt-8 md:pb-24">
        <div className="mx-auto max-w-7xl px-6 flex gap-0 md:gap-8">
          {/* ═══ 左侧分类导航 ═══ */}
          <aside className="hidden md:block w-[200px] shrink-0">
            <nav className="sticky top-[84px] space-y-1">
              {NAV_STRUCTURE.map((entry, idx) => {
                if ('groupLabel' in entry) {
                  return (
                    <div key={entry.groupLabel} className={idx > 0 ? 'pt-4' : ''}>
                      <p className="text-[10px] font-mono uppercase text-ink-muted tracking-wider mb-2 px-3">
                        {entry.groupLabel}
                      </p>
                      {entry.items.map((item) => {
                        const isActive = activeFilter === item.key
                        return (
                          <button
                            key={item.key}
                            onClick={() => setActiveFilter(item.key)}
                            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-left transition-all ${
                              isActive ? 'font-semibold' : 'text-ink-muted hover:bg-warm-soft hover:text-ink'
                            }`}
                            style={isActive ? { backgroundColor: `${PURPLE}10`, color: PURPLE } : {}}
                          >
                            <item.icon size={14} />
                            <span>{item.label}</span>
                          </button>
                        )
                      })}
                    </div>
                  )
                }
                const isActive = activeFilter === entry.key
                return (
                  <button
                    key={entry.key}
                    onClick={() => setActiveFilter(entry.key)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-left transition-all ${
                      isActive ? 'font-semibold' : 'text-ink-muted hover:bg-warm-soft hover:text-ink'
                    }`}
                    style={isActive ? { backgroundColor: `${PURPLE}10`, color: PURPLE } : {}}
                  >
                    <entry.icon size={14} />
                    <span>{entry.label}</span>
                  </button>
                )
              })}
            </nav>
          </aside>

          {/* ═══ 移动端横向分类 ═══ */}
          <div className="md:hidden mb-6 -mx-6 px-6 overflow-x-auto flex gap-2 pb-2">
            {ALL_NAV_ITEMS.map((item) => {
              const isActive = activeFilter === item.key
              return (
                <button
                  key={item.key}
                  onClick={() => setActiveFilter(item.key)}
                  className={`flex shrink-0 items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                    isActive ? 'text-white' : 'bg-white border border-warm-soft text-ink-muted hover:text-ink'
                  }`}
                  style={isActive ? { backgroundColor: PURPLE } : {}}
                >
                  <item.icon size={12} />
                  {item.label}
                </button>
              )
            })}
          </div>

          {/* 分隔线 */}
          <div className="hidden md:block w-px bg-warm-soft shrink-0" />

          {/* ═══ 右侧内容区 ═══ */}
          <div className="flex-1 min-w-0">
            {/* 分类头部 */}
            <div
              className="relative mb-8 overflow-hidden rounded-2xl px-6 py-6"
              style={{
                background: `linear-gradient(90deg, ${PURPLE}08 0%, transparent 100%)`,
                border: `1px solid ${PURPLE}15`,
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-display font-bold text-ink">{meta.title}</h2>
                  <p className="mt-1 text-sm text-ink-muted">{meta.desc}</p>
                </div>
                {/* 搜索 */}
                <div className="relative hidden sm:block">
                  <Search size={14} className="absolute top-1/2 left-3 -translate-y-1/2 text-ink-muted/50" />
                  <input
                    placeholder="搜索工作流..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-52 rounded-lg border border-warm-soft bg-white/90 py-2 pr-4 pl-9 text-sm text-ink placeholder:text-ink-muted/40 focus:outline-none focus:ring-1 transition-all"
                    style={{ ['--tw-ring-color' as string]: `${PURPLE}30` } as React.CSSProperties}
                  />
                </div>
              </div>
            </div>

            {/* 工作流卡片网格 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((wf) => (
                <WorkflowCard key={wf.id} wf={wf} />
              ))}
            </div>

            {/* 空状态 */}
            {filtered.length === 0 && (
              <div className="text-center py-16">
                <p className="text-sm text-ink-muted">没有找到匹配的工作流</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ═══ 底部 CTA ═══ */}
      <section className="py-16 md:py-20" style={{ backgroundColor: `${PURPLE}06` }}>
        <div className="mx-auto max-w-3xl px-6 text-center space-y-5">
          <Workflow size={24} className="mx-auto" style={{ color: PURPLE }} />
          <h2 className="text-xl md:text-2xl font-display font-bold text-ink">
            没有合适的现成工作流？
          </h2>
          <p className="text-sm text-ink-soft">
            把你的业务流程发我们，2-4 周内基于现有员工编排出一套你的<span className="font-semibold" style={{ color: PURPLE_DEEP }}>专属团队工作流</span>。
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/contact?intent=enterprise"
              className="h-12 px-7 rounded-full text-white text-sm font-semibold transition-colors inline-flex items-center gap-2 hover:opacity-90"
              style={{ backgroundColor: PURPLE }}
            >
              <Building2 size={16} /> 定制专属工作流
              <ArrowRight size={14} />
            </Link>
            <Link
              to="/chat"
              className="h-12 px-7 rounded-full border bg-white text-sm font-semibold transition-colors inline-flex items-center gap-2 hover:opacity-80"
              style={{ borderColor: `${PURPLE}30`, color: PURPLE }}
            >
              先和小迪聊聊 <ExternalLink size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
