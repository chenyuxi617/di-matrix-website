import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Star,
  Globe,
  FileText,
  Presentation,
  Gamepad2,
  Search,
  BarChart3,
  Zap,
  Bug,
  ExternalLink,
  Sparkles,
  ShoppingCart,
  Pencil,
  LineChart,
  Code2,
  Building2,
  Crop,
  TrendingUp,
  Languages,
} from 'lucide-react'

/* ─── 筛选体系 ─── */
type SceneKey = 'visual' | 'ecom-ops' | 'localization' | 'websites' | 'reports' | 'presentations' | 'data' | 'automation' | 'scraping' | 'games'
type RoleKey = 'ecommerce' | 'creator' | 'analyst' | 'developer'
type FilterKey = 'featured' | SceneKey | RoleKey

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
      { key: 'visual', label: '视觉与图像', icon: Crop },
      { key: 'ecom-ops', label: '选品与运营', icon: TrendingUp },
      { key: 'localization', label: '本地化', icon: Languages },
      { key: 'websites', label: '建站与应用', icon: Globe },
      { key: 'reports', label: '报告与文档', icon: FileText },
      { key: 'presentations', label: '幻灯片制作', icon: Presentation },
      { key: 'data', label: '数据分析', icon: BarChart3 },
      { key: 'automation', label: '自动化任务', icon: Zap },
      { key: 'scraping', label: '抓取与采集', icon: Bug },
      { key: 'games', label: '浏览器游戏', icon: Gamepad2 },
    ],
  },
  {
    groupLabel: '按角色',
    items: [
      { key: 'ecommerce', label: '跨境电商卖家', icon: ShoppingCart },
      { key: 'creator', label: '内容创作者', icon: Pencil },
      { key: 'analyst', label: '数据分析师', icon: LineChart },
      { key: 'developer', label: '开发者', icon: Code2 },
    ],
  },
]

/* 扁平化所有 nav items 用于移动端 */
const ALL_NAV_ITEMS: NavItem[] = NAV_STRUCTURE.flatMap((entry) =>
  'groupLabel' in entry ? entry.items : [entry]
)

/* ─── 产品数据（从 MuleRun 搬运 + 汉化） ─── */
interface Product {
  id: string
  category: SceneKey
  roles?: RoleKey[]
  featured?: boolean
  title: string
  desc: string
  emoji: string
  slug?: string
  trySlug?: string
  tryHref?: string
}

const PRODUCTS: Product[] = [
  // ══ 第一批 · 正式上线 ══
  { id: 'b-01', category: 'visual', roles: ['ecommerce'], featured: true, emoji: '✂️',  title: '背景去除员', desc: '精准识别商品主体，批量智能去背景。支持复杂边缘、玻璃/透明材质处理，输出白底图/透明底，适配各平台上架规范。' },
  { id: 'b-02', category: 'visual', roles: ['ecommerce'], featured: true, emoji: '🧑',  title: '模特替换员', desc: '生成本地化虚拟模特，将商品自然融入穿着场景。支持不同肤色、体型与市场审美偏好，配合背景去除员全链路出图。' },
  { id: 'b-03', category: 'visual', roles: ['ecommerce'], featured: true, emoji: '🏞️', title: '场景生成员', desc: '一键生成多款商品场景效果图，将商品无缝融入本地化场景。内置 30+ 市场风格库，自动生成日/韩/欧美/东南亚不同市场适配方案。' },
  { id: 'b-04', category: 'visual', roles: ['ecommerce'], featured: true, emoji: '🎨', title: '品牌背景员', desc: '根据品牌视觉规范批量生成统一风格背景图，支持品牌色系、风格一致性管理，适配各大电商平台图片尺寸规范。' },
  { id: 'b-05', category: 'presentations', roles: ['creator', 'analyst'], featured: true, emoji: '📊', title: '演示文稿员', desc: '将 Word / PDF / 文本文档自动转化为精美 PPT，智能提取内容结构、生成数据图表、一键套用品牌模板。支持批量转换。', trySlug: 'brand-deck/try' },

  // ══ 图文翻译 ══
  { id: 'a-04', category: 'visual', roles: ['ecommerce'], featured: true, emoji: '🖼️', title: '图文翻译员', desc: '自动识别商品主图内文字，翻译为 30+ 语种并保留原始排版设计。支持批量导入，已接入 Shopify / Amazon / Lazada。', slug: 'xiaoyi', tryHref: '/chat?agent=xiaoyi&demo=1' },

  // ══ 选品与运营 ══
  { id: 'a-05', category: 'ecom-ops',     roles: ['ecommerce'],             featured: true, emoji: '📡',  title: '数据采集员', desc: '实时采集亚马逊平台销量排名、价格走势、评论趋势等结构化数据，支持批量 ASIN 监控与历史趋势追踪。' },
  { id: 'a-06', category: 'ecom-ops',     roles: ['ecommerce', 'analyst'],                emoji: '🔍',  title: '竞品分析员', desc: '多维度竞品对标分析，对比定价、流量词、评分分布与用户痛点，识别差异化切入机会和不安全竞争声音。' },
  { id: 'a-07', category: 'ecom-ops',     roles: ['ecommerce'],             featured: true, emoji: '🔑',  title: '关键词优化员', desc: '构建完整关键词矩阵，自动识别核心词、长尾词和竞争空白词，优化 Listing 自然排名。支持 Amazon / Shopify 平台规则。' },
  { id: 'a-08', category: 'ecom-ops',     roles: ['ecommerce', 'analyst'],                emoji: '📋',  title: '选品报告员', desc: '汇总市场数据、竞品分析与关键词洞察，生成可直接执行的选品决策报告，含风险评级与机会评分。' },

  // ══ 本地化 ══
  { id: 'a-09', category: 'localization', roles: ['ecommerce', 'creator'],  featured: true, emoji: '✍️',  title: '文案本地化员', desc: '将商品标题、卖点文案翻译并深度本地化，适配目标市场的语言习惯与平台搜索规范，不只是字面翻译。' },
  { id: 'a-10', category: 'localization', roles: ['ecommerce'],                           emoji: '✅',   title: '合规审核员', desc: '审核商品 Listing 的合规性与质量，规避平台违规风险，提升上架通过率。支持亚马逊/速卖通/Lazada 等多平台规则库。' },

  // ══ 报告与文档 ══
  { id: 'p-11', category: 'reports', roles: ['creator'], featured: true, emoji: '🎙️', title: '播客二创员', desc: '将播客/访谈录音（YouTube、音频）自动转化为博客文章、Newsletter 和社交帖文。', trySlug: 'podcast-repurpose/try' },
  { id: 'p-12', category: 'reports', roles: ['creator', 'developer'], emoji: '🎮', title: '游戏概念实验室', desc: '游戏概念设计与创意工具，输出完整游戏设计文档（GDD）。' },
  { id: 'p-13', category: 'reports', roles: ['analyst'], emoji: '📈', title: '游戏市场情报分析', desc: '数据驱动的游戏市场分析系统，含竞品对标和机会映射。' },
  { id: 'p-14', category: 'reports', roles: ['analyst', 'ecommerce'], featured: true, emoji: '🔍', title: '定位差异化分析', desc: '市场定位分析器：发现空白地带、信息重叠和细分机会。', trySlug: 'positioning-analysis/try' },
  { id: 'p-15', category: 'reports', roles: ['creator'], emoji: '📹', title: 'YouTube 视频摘要', desc: '提取 YouTube 视频关键要点、时间戳 + 一页总结报告。' },
  { id: 'p-16', category: 'reports', roles: ['ecommerce', 'analyst'], emoji: '⭐', title: '商品评论分析', desc: '跨平台电商评论汇总与情感分析，自动生成优化建议。' },
  { id: 'p-17', category: 'reports', roles: ['ecommerce'], emoji: '🔎', title: 'Amazon SEO 优化', desc: '基于 A9 算法的 Amazon 商品 SEO 优化：关键词研究 + 标题优化 + Listing 改写。' },
  { id: 'p-18', category: 'reports', emoji: '📧', title: '订阅审计', desc: '审核邮箱订阅，识别付费服务，自动生成取消建议报告。' },
  { id: 'p-19', category: 'reports', roles: ['ecommerce'], emoji: '💰', title: '低价捡漏监控', desc: '实时监控电商平台低价商品，发现被低估的转售机会。' },

  // ══ 幻灯片制作 ══
  { id: 'p-20', category: 'presentations', roles: ['creator'], featured: true, emoji: '🏢', title: '品牌发布演示', desc: '创建高端商务 PPT，用于品牌发布会和产品推介。', trySlug: 'brand-deck/try' },
  { id: 'p-21', category: 'presentations', roles: ['creator'], emoji: '🎓', title: '学术课件生成', desc: '生成 45 分钟完整教学演示稿，含讲稿备注和可视化辅助。' },
  { id: 'p-22', category: 'presentations', roles: ['creator'], emoji: '✈️', title: '旅行目的地演示', desc: '创建视觉精美的旅行目的地展示，融入当地文化元素。' },
  { id: 'p-23', category: 'presentations', roles: ['analyst'], emoji: '🔬', title: '研究报告幻灯片', desc: '对任何科学或商业研究领域进行调研并生成演示幻灯片。' },
  { id: 'p-24', category: 'presentations', roles: ['analyst', 'developer'], emoji: '📋', title: 'SEO 审计报告', desc: '审计网站 SEO 表现，生成包含行动项的综合优化报告。' },
  { id: 'p-25', category: 'presentations', roles: ['creator', 'analyst'], emoji: '📊', title: '创作者数据报告', desc: '生成网红/创作者增长与绩效分析幻灯片，用于品牌合作对接。' },

  // ══ 数据分析 ══
  { id: 'p-26', category: 'data', roles: ['analyst'], emoji: '📉', title: '智能数据看板', desc: '上传数据表或连接数据源，自动清洗、分析并生成可视化看板。' },
  { id: 'p-27', category: 'data', roles: ['ecommerce', 'analyst'], emoji: '🛒', title: '电商竞品分析', desc: '跨平台竞品价格监控 + 销量趋势分析 + 定价策略建议。' },
  { id: 'p-28', category: 'data', roles: ['creator', 'analyst'], emoji: '📱', title: '社媒数据洞察', desc: '聚合多平台社媒数据，生成受众画像、内容表现和增长趋势报告。' },

  // ══ 自动化任务 ══
  { id: 'p-29', category: 'automation', roles: ['developer', 'analyst'], emoji: '⏰', title: '定时任务调度', desc: '设置周期性任务：每日竞品价格监控、每周业绩报告、每月数据备份。' },
  { id: 'p-30', category: 'automation', roles: ['creator'], emoji: '📬', title: '内容分发助手', desc: '一篇长文自动适配为多平台格式：Twitter thread、LinkedIn、小红书笔记等。' },
  { id: 'p-31', category: 'automation', roles: ['developer'], emoji: '🚨', title: '日志告警降噪', desc: '7×24 监控日志流，基于语义聚合重复告警，自动触发 Runbook 预案。' },

  // ══ 抓取与采集 ══
  { id: 'p-32', category: 'scraping', roles: ['developer'], emoji: '🕷️', title: '网页内容采集', desc: '智能抓取目标网站结构化数据，自动处理反爬、翻页和动态加载。' },
  { id: 'p-33', category: 'scraping', roles: ['ecommerce', 'analyst'], emoji: '🏷️', title: '商品信息批量采集', desc: '批量采集电商平台商品标题、价格、评论、图片等信息。' },
  { id: 'p-34', category: 'scraping', roles: ['analyst'], emoji: '📰', title: '舆情监控', desc: '实时抓取新闻、论坛、社媒评论，进行情感分析和趋势预警。' },

  // ══ 浏览器游戏 ══
  { id: 'p-35', category: 'games', emoji: '🏃', title: '无尽跑酷', desc: '帮助角色冲过障碍赛道！闪避障碍物、收集能量道具冲刺高分。' },
  { id: 'p-36', category: 'games', emoji: '⚔️', title: '迷宫巷战', desc: '在狭窄的迷宫走廊中穿梭，同时与敌人进行近距离战斗。' },
  { id: 'p-37', category: 'games', emoji: '🧩', title: '消除大作战', desc: '风靡全网的三消拼图手游，在时间耗尽前匹配三个相同方块通关。' },
  { id: 'p-38', category: 'games', emoji: '🃏', title: '多人德州扑克', desc: '实时在线德州扑克：加入牌桌、虚张声势，在排位赛中登顶。' },
  { id: 'p-39', category: 'games', emoji: '🧘', title: '灵智问道', desc: 'AI 驱动的文字冒险，探索哲学与灵性主题，在对话中开悟。' },
  { id: 'p-40', category: 'games', emoji: '🧱', title: '萌萌方块', desc: '可爱的方块堆叠益智游戏，排列萌系角色方块消除得分。' },
]

/* ─── 分类描述 ─── */
const FILTER_META: Record<FilterKey, { title: string; desc: string }> = {
  featured: { title: '精选员工', desc: '精选数字员工，覆盖跨境电商全链路核心场景' },
  visual: { title: '视觉与图像', desc: '商品图智能抠图、背景替换、虚拟模特、图内翻译，批量视觉处理全链路' },
  'ecom-ops': { title: '选品与运营', desc: '市场数据采集、竞品分析、关键词优化、选品决策，亚马逊运营全流程提效' },
  localization: { title: '本地化', desc: '商品文案本地化翻译、平台合规审核，确保商品在目标市场顺利上架' },
  websites: { title: '网站与应用', desc: '由 AI 智能体构建的功能齐全的网站和 Web 应用' },
  reports: { title: '报告与文档', desc: '由 AI 创建的专业研究报告、分析文档和战略规划' },
  presentations: { title: '幻灯片演示', desc: '由 AI 智能体设计和撰写的精美演示文稿和幻灯片' },
  data: { title: '数据分析', desc: '智能数据清洗、可视化和洞察生成' },
  automation: { title: '自动化任务', desc: '周期调度、跨平台同步和流程编排' },
  scraping: { title: '抓取与采集', desc: '智能网页抓取、数据清洗和结构化输出' },
  games: { title: '浏览器游戏', desc: '由 AI 智能体完全构建的可玩浏览器游戏' },
  ecommerce: { title: '跨境电商卖家', desc: '适合 Shopify / Amazon / Lazada 等平台卖家的效率工具' },
  creator: { title: '内容创作者', desc: '视频、文案、课程、演示等内容生产力加速' },
  analyst: { title: '数据分析师', desc: '数据清洗、可视化、竞品监控和洞察生成' },
  developer: { title: '开发者', desc: '自动化流程、抓取采集、日志分析等技术向工具' },
}

const ROLE_KEYS: RoleKey[] = ['ecommerce', 'creator', 'analyst', 'developer']
const SCENE_KEYS: SceneKey[] = ['visual', 'ecom-ops', 'localization', 'websites', 'reports', 'presentations', 'data', 'automation', 'scraping', 'games']

export default function AgentsPageV2() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('featured')
  const [searchQuery, setSearchQuery] = useState('')

  const meta = FILTER_META[activeFilter]

  const filteredProducts = PRODUCTS.filter((p) => {
    // 分类过滤
    let matchFilter = false
    if (activeFilter === 'featured') {
      matchFilter = !!p.featured
    } else if (SCENE_KEYS.includes(activeFilter as SceneKey)) {
      matchFilter = p.category === activeFilter
    } else if (ROLE_KEYS.includes(activeFilter as RoleKey)) {
      matchFilter = !!p.roles?.includes(activeFilter as RoleKey)
    }
    // 搜索过滤
    const matchSearch = searchQuery === '' || p.title.includes(searchQuery) || p.desc.includes(searchQuery)
    return matchFilter && matchSearch
  })

  return (
    <div className="w-full">
      {/* 主体：左分类 + 右列表 */}
      <section className="pt-16 pb-16 md:pt-20 md:pb-24">
        <div className="mx-auto max-w-7xl px-6 flex gap-0 md:gap-8">

          {/* ═══ 左侧分类导航（桌面端） ═══ */}
          <aside className="hidden md:block w-[200px] shrink-0">
            <nav className="sticky top-[84px] space-y-1">
              {NAV_STRUCTURE.map((entry, idx) => {
                if ('groupLabel' in entry) {
                  return (
                    <div key={entry.groupLabel} className={idx > 0 ? 'pt-4' : ''}>
                      <p className="text-[10px] font-mono uppercase text-ink-muted tracking-wider mb-2 px-3">
                        {entry.groupLabel}
                      </p>
                      {entry.items.map((item) => (
                        <button
                          key={item.key}
                          onClick={() => setActiveFilter(item.key)}
                          className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-left transition-all ${
                            activeFilter === item.key
                              ? 'bg-agent/8 text-agent font-semibold'
                              : 'text-ink-muted hover:bg-warm-soft hover:text-ink'
                          }`}
                        >
                          <item.icon size={14} />
                          <span>{item.label}</span>
                        </button>
                      ))}
                    </div>
                  )
                }
                // 顶层按钮（精选）
                return (
                  <button
                    key={entry.key}
                    onClick={() => setActiveFilter(entry.key)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-left transition-all ${
                      activeFilter === entry.key
                        ? 'bg-agent/8 text-agent font-semibold'
                        : 'text-ink-muted hover:bg-warm-soft hover:text-ink'
                    }`}
                  >
                    <entry.icon size={14} />
                    <span>{entry.label}</span>
                  </button>
                )
              })}
            </nav>
          </aside>

          {/* ═══ 移动端分类（横向滚动） ═══ */}
          <div className="md:hidden mb-6 -mx-6 px-6 overflow-x-auto flex gap-2 pb-2">
            {ALL_NAV_ITEMS.map((item) => (
              <button
                key={item.key}
                onClick={() => setActiveFilter(item.key)}
                className={`flex shrink-0 items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  activeFilter === item.key
                    ? 'bg-agent text-white'
                    : 'bg-white border border-warm-soft text-ink-muted hover:text-ink'
                }`}
              >
                <item.icon size={12} />
                {item.label}
              </button>
            ))}
          </div>

          {/* ═══ 分隔线 ═══ */}
          <div className="hidden md:block w-px bg-warm-soft shrink-0" />

          {/* ═══ 右侧内容区 ═══ */}
          <div className="flex-1 min-w-0">
            {/* 分类头部 */}
            <div className="relative mb-8 overflow-hidden rounded-2xl px-6 py-6 bg-gradient-to-r from-agent/5 to-warm-soft">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-display font-bold text-ink">{meta.title}</h2>
                  <p className="mt-1 text-sm text-ink-muted">{meta.desc}</p>
                </div>
                {/* 搜索 */}
                <div className="relative hidden sm:block">
                  <Search size={14} className="absolute top-1/2 left-3 -translate-y-1/2 text-ink-muted/50" />
                  <input
                    placeholder="搜索产品..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-52 rounded-lg border border-warm-soft bg-white/90 py-2 pr-4 pl-9 text-sm text-ink placeholder:text-ink-muted/40 focus:border-agent/30 focus:ring-1 focus:ring-agent/20 focus:outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            {/* 产品卡片网格 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredProducts.map((product) => {
                // 详情页链接：有 slug 时指向 /agents/:slug，否则指向 /agents/:id
                const detailPath = product.slug
                  ? `/agents/${product.slug}`
                  : `/agents/${product.id}`

                return (
                  <div
                    key={product.id}
                    className="group flex flex-col rounded-2xl border border-warm-soft bg-white overflow-hidden hover:shadow-elevated hover:border-agent/20 transition-all"
                  >
                    {/* 浏览器 Chrome 栏 */}
                    <div className="flex h-8 items-center justify-between border-b border-warm-soft/60 bg-warm-soft/30 px-3">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-ink-muted/20" />
                        <span className="w-2 h-2 rounded-full bg-ink-muted/20" />
                        <span className="w-2 h-2 rounded-full bg-ink-muted/20" />
                      </div>
                      <span className="text-[9px] text-ink-muted font-mono truncate max-w-[100px]">
                        di-matrix.ai
                      </span>
                    </div>

                    {/* 缩略图区域 - 点击跳转详情页 */}
                    <Link
                      to={detailPath}
                      className="aspect-video bg-gradient-to-br from-warm-soft to-warm flex items-center justify-center relative cursor-pointer"
                    >
                      <span className="text-4xl">{product.emoji}</span>
                      {product.featured && (
                        <span className="absolute top-2 left-2 text-[9px] px-1.5 py-0.5 rounded bg-agent/10 text-agent font-semibold">
                          精选
                        </span>
                      )}
                    </Link>

                    {/* 内容 */}
                    <div className="flex flex-1 flex-col p-4 pb-5">
                      <Link to={detailPath} className="group/title">
                        <h3 className="text-sm font-semibold text-ink group-hover/title:text-agent transition-colors leading-tight">
                          {product.title}
                        </h3>
                      </Link>
                      <p className="mt-1.5 text-xs text-ink-muted leading-relaxed line-clamp-2">
                        {product.desc}
                      </p>
                      <div className="mt-auto pt-3 flex flex-wrap items-center justify-end gap-2">
                        {/* 查看详情 - 跳转产品介绍页 */}
                        <Link
                          to={detailPath}
                          className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-[11px] font-semibold border border-warm-soft text-ink-soft hover:bg-warm-soft transition-colors"
                        >
                          查看详情 <ArrowRight size={10} />
                        </Link>
                        {/* 试一试 - 跳转试用页 */}
                        {(product.trySlug || product.tryHref) && (
                          <Link
                            to={product.tryHref ?? `/agents/${product.trySlug}`}
                            className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-[11px] font-semibold bg-agent text-white hover:bg-agent-deep transition-colors"
                          >
                            试一试 <ExternalLink size={10} />
                          </Link>
                        )}
                        {/* 企业定制部署 */}
                        <Link
                          to="/contact?intent=enterprise"
                          className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-[11px] font-semibold border border-agent/20 text-agent hover:bg-agent/5 transition-colors"
                        >
                          <Building2 size={10} /> 企业定制
                        </Link>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* 空状态 */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <p className="text-sm text-ink-muted">没有找到匹配的产品</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ═══ 底部 CTA ═══ */}
      <section className="py-16 md:py-20 bg-warm-soft/30">
        <div className="mx-auto max-w-3xl px-6 text-center space-y-5">
          <Sparkles size={24} className="mx-auto text-agent" />
          <h2 className="text-xl md:text-2xl font-display font-bold text-ink">
            没找到你需要的智能体？
          </h2>
          <p className="text-sm text-ink-soft">
            告诉小迪你的场景，我们可以在 2-4 周内为你定制专属 Agent。
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/contact?intent=other"
              className="h-12 px-7 rounded-full bg-agent text-white text-sm font-semibold hover:bg-agent-deep transition-colors inline-flex items-center gap-2"
            >
              和我们聊聊 <ArrowRight size={14} />
            </Link>
            <Link
              to="/contact?intent=enterprise"
              className="h-12 px-7 rounded-full border border-agent/20 bg-white text-agent text-sm font-semibold hover:bg-agent/5 transition-colors inline-flex items-center gap-2"
            >
              <Building2 size={16} /> 企业定制部署
            </Link>
          </div>
          <p className="text-xs text-ink-muted pt-3">
            有属于自己的垂直领域能力？ 
            <Link to="/platform" className="text-agent font-semibold hover:text-agent-deep transition-colors">
              成为 Agent 开发者，将它上架到平台 →
            </Link>
          </p>
        </div>
      </section>
    </div>
  )
}
