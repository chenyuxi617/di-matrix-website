import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, Languages, CheckCircle2, Globe, Image, FileText,
  ShoppingBag, Zap, Shield, MessageSquare, Building2, Play,
  ChevronDown, ChevronLeft, ChevronRight,
} from 'lucide-react'

/* ─── 翻译轮播数据 ─── */
const CAROUSEL_SLIDES = [
  {
    lang: '俄语版', flag: '🇷🇺',
    bg: 'from-blue-50 to-indigo-50',
    accent: 'text-blue-600',
    lines: ['Новинки — Зимняя коллекция', '₽ 2 980 · Купить сейчас', 'Увлажняющий набор · Лимит'],
  },
  {
    lang: '德语版', flag: '🇩🇪',
    bg: 'from-slate-50 to-gray-50',
    accent: 'text-slate-600',
    lines: ['Neuheit — Winterkollektion', '€ 39,90 · Jetzt kaufen', 'Feuchtigkeits-Set · Limited'],
  },
  {
    lang: '阿拉伯语版', flag: '🇸🇦',
    bg: 'from-emerald-50 to-teal-50',
    accent: 'text-emerald-600',
    lines: ['وصل جديد — مجموعة الشتاء', 'ريال ٤٩٩ · اشترِ الآن', 'مجموعة الترطيب · محدود'],
    rtl: true,
  },
  {
    lang: '日语版', flag: '🇯🇵',
    bg: 'from-pink-50 to-rose-50',
    accent: 'text-rose-600',
    lines: ['新商品入荷 — 冬コレクション', '¥ 2,980 · 今すぐ購入', '保湿セット · 限定品'],
  },
  {
    lang: '英语版', flag: '🇺🇸',
    bg: 'from-sky-50 to-blue-50',
    accent: 'text-sky-600',
    lines: ['New Arrival — Winter Collection', '$ 29.99 · Shop Now', 'Moisturizing Set · Limited'],
  },
  {
    lang: '泰语版', flag: '🇹🇭',
    bg: 'from-violet-50 to-purple-50',
    accent: 'text-violet-600',
    lines: ['สินค้าใหม่ — คอลเลกชันหน้าหนาว', '฿ 999 · ซื้อเลย', 'ชุดบำรุงผิว · จำกัด'],
  },
]

/* ─── 轮播组件 ─── */
function TranslationCarousel() {
  const [current, setCurrent] = useState(0)
  const [animating, setAnimating] = useState(false)

  const go = (next: number) => {
    if (animating) return
    setAnimating(true)
    setTimeout(() => {
      setCurrent((next + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length)
      setAnimating(false)
    }, 150)
  }

  useEffect(() => {
    const t = setInterval(() => go(current + 1), 3200)
    return () => clearInterval(t)
  }, [current])

  const s = CAROUSEL_SLIDES[current]

  return (
    <div className="rounded-2xl border border-[#E5E4E0] bg-white shadow-elevated overflow-hidden select-none">
      {/* 顶栏 */}
      <div className="flex items-center gap-1.5 px-4 py-2.5 bg-warm-soft/60 border-b border-[#E5E4E0]">
        <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-300" />
        <span className="ml-3 text-[10px] text-ink-muted font-mono flex-1">图片翻译员.di-matrix.ai</span>
        <span className="text-[9px] font-semibold text-ink-muted/50 uppercase tracking-wider">{s.flag} {s.lang}</span>
      </div>

      {/* 图片区域 */}
      <div
        className={`relative bg-gradient-to-br ${s.bg} transition-opacity duration-150 ${animating ? 'opacity-0' : 'opacity-100'}`}
        style={{ height: 210 }}
      >
        {/* 模拟商品图 */}
        <div className="absolute inset-4 rounded-xl bg-white/60 backdrop-blur-[2px] border border-white/80 overflow-hidden">
          {/* 商品主体模拟 */}
          <div className="absolute left-4 top-4 bottom-4 w-[38%] rounded-lg bg-gradient-to-b from-agent/10 to-agent/5 border border-agent/10 flex items-center justify-center">
            <div className="h-12 w-12 rounded-full bg-agent/15 flex items-center justify-center">
              <Languages size={22} className="text-agent/50" />
            </div>
          </div>
          {/* 文字内容模拟（已翻译） */}
          <div
            className={`absolute right-4 top-5 bottom-5 left-[46%] flex flex-col justify-between ${s.rtl ? 'items-end text-right' : 'items-start'}`}
            dir={s.rtl ? 'rtl' : undefined}
          >
            <div className="space-y-1.5 w-full">
              {s.lines.map((line, i) => (
                <div
                  key={i}
                  className={`text-[11px] font-medium leading-snug truncate ${i === 0 ? `${s.accent} font-bold text-[12px]` : 'text-ink-soft/70'}`}
                >
                  {line}
                </div>
              ))}
            </div>
            <div className="flex items-center gap-1 mt-2">
              <div className="h-6 px-3 rounded-md bg-agent/10 border border-agent/15 flex items-center">
                <span className="text-[9px] font-semibold text-agent">
                  {s.rtl ? 'اشتري الآن' : s.lang.includes('日') ? '今すぐ' : s.lang.includes('德') ? 'Kaufen' : s.lang.includes('英') ? 'Buy Now' : s.lang.includes('泰') ? 'ซื้อ' : 'Купить'}
                </span>
              </div>
            </div>
          </div>
        </div>
        {/* 左右切换 */}
        <button
          onClick={() => go(current - 1)}
          className="absolute left-2 top-1/2 -translate-y-1/2 h-7 w-7 rounded-full bg-white/80 border border-white shadow-sm flex items-center justify-center hover:bg-white transition-colors"
        >
          <ChevronLeft size={13} className="text-ink-muted" />
        </button>
        <button
          onClick={() => go(current + 1)}
          className="absolute right-2 top-1/2 -translate-y-1/2 h-7 w-7 rounded-full bg-white/80 border border-white shadow-sm flex items-center justify-center hover:bg-white transition-colors"
        >
          <ChevronRight size={13} className="text-ink-muted" />
        </button>
      </div>

      {/* 底部：dots + 说明 */}
      <div className="px-4 py-3 flex items-center justify-between border-t border-[#E5E4E0]">
        <div className="flex items-center gap-1 text-[10px] text-ink-muted/60">
          <CheckCircle2 size={10} className="text-hk" />
          排版已自动还原
        </div>
        <div className="flex items-center gap-1">
          {CAROUSEL_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              className={`rounded-full transition-all duration-300 ${i === current ? 'w-4 h-1.5 bg-agent' : 'w-1.5 h-1.5 bg-ink-muted/20 hover:bg-ink-muted/40'}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

/* ─── 支持语种 ─── */
const LANGUAGES = [
  '英语', '日语', '韩语', '法语', '德语', '西班牙语', '葡萄牙语', '阿拉伯语',
  '泰语', '越南语', '印尼语', '马来语', '俄语', '意大利语', '荷兰语', '波兰语',
  '土耳其语', '印地语', '希伯来语', '瑞典语', '挪威语', '丹麦语', '芬兰语',
  '捷克语', '匈牙利语', '罗马尼亚语', '乌克兰语', '菲律宾语', '孟加拉语', '繁体中文',
]

/* ─── 核心能力 ─── */
const CAPABILITIES = [
  { icon: Image, title: '图片文字翻译', desc: '自动识别商品主图、Banner、详情图上的文案，翻译后保留原始排版与设计元素。' },
  { icon: FileText, title: '商品文案翻译', desc: '标题、描述、Bullet Points、A+内容一键翻译，语义本地化而非逐字直译。' },
  { icon: ShoppingBag, title: '电商平台对接', desc: '原生支持 Shopify、Amazon、Lazada、Shopee 等主流平台，一键同步翻译结果。' },
  { icon: Globe, title: '多语种批量处理', desc: '一次任务同时输出 30+ 语种版本，无需逐个语言重复操作。' },
  { icon: Zap, title: '智能术语库', desc: '自动积累你的品牌术语与行业用词，确保全站翻译口径一致。' },
  { icon: Shield, title: '人工审校兜底', desc: '可选开启专业母语审校环节，AI 初翻 + 人工精修，质量双保险。' },
]

/* ─── 业务线 ─── */
const BUSINESS_LINES = [
  {
    status: '已上线', statusColor: 'bg-hk/10 text-hk',
    title: '图片翻译',
    desc: '上传商品主图、详情页图、广告图，选择目标语言和处理档位，拿到可直接上架的多语言结果图。',
    icon: Image,
    detail: ['Economy / Balanced / Premium 三档质量', '支持批量提交与任务队列', '结果图一键下载或同步回店铺'],
  },
  {
    status: '开发中', statusColor: 'bg-agent/10 text-agent',
    title: '视频翻译',
    desc: '商品介绍视频、广告口播视频、社媒短视频——字幕、画面文字和口播内容全部本地化。',
    icon: Play,
    detail: ['字幕提取与翻译', '画面文字替换', '多国语音配音（规划中）'],
  },
  {
    status: '即将推出', statusColor: 'bg-gray-100 text-gray-500',
    title: '广告图本地化与生成',
    desc: '高价值主图、活动图和投放素材——从"翻译图片"升级为"面向目标市场制作素材"。',
    icon: ShoppingBag,
    detail: ['基于品牌图生成目标市场版本', '适配不同市场的视觉偏好', '支持 A/B 版本批量生产'],
  },
]

/* ─── WHY 卖点 ─── */
const WHY_POINTS = [
  { strong: '一键本地化', rest: '：无需设计软件或手动改图，上传即处理' },
  { strong: '排版智能还原', rest: '：保留原始字号、颜色、位置与构图，结果图原生可用' },
  { strong: '批量生产能力', rest: '：一次提交数千张图，系统自动排队，按量计费无上限' },
  { strong: '成本降低 70%', rest: '：对比人工翻译+改图全流程，Economy 档最低成本运作' },
]

/* ─── FAQ ─── */
const FAQ = [
  { q: '图片上的文字翻译后排版会乱吗？', a: '不会。图片翻译员使用视觉 AI 识别原图排版（字号、颜色、位置、旋转角度），翻译后自动重排回原始设计中，还原度 95% 以上。' },
  { q: '三个档位（Economy / Balanced / Premium）有什么区别？', a: 'Economy 适合大批量低价值素材，速度快、成本低；Balanced 兼顾质量与成本，适合日常商品主图；Premium 使用最高质量模型+人工审校兜底，适合核心广告素材和高价值品牌图。' },
  { q: '批量翻译有上限吗？', a: '无上限。按实际用量计费，支持一次性提交数千张图片或数万条 SKU，系统自动排队处理，可实时查看任务进度。' },
  { q: '支持哪些电商平台？', a: '原生支持 Shopify、Amazon（全站点）、Lazada、Shopee、WooCommerce。其他平台可通过 CSV/API 批量导入导出，也可直接下载结果图上传。' },
  { q: '试用期间有什么限制？', a: '14 天内全功能开放，含 $50 等值额度，足够翻译约 200 张商品图或 500 条 Listing。无需信用卡。' },
]

/* ════════════════════════════════════════
   页面主体
════════════════════════════════════════ */
export default function AgentXiaoyiPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div className="w-full">

      {/* ═══ HERO ═══ */}
      <section className="relative overflow-hidden pt-16 pb-14 md:pt-24 md:pb-20 border-b border-warm-soft">
        <div className="pointer-events-none absolute top-0 left-0 w-[600px] h-[400px] rounded-full bg-agent/5 blur-3xl -translate-x-1/3 -translate-y-1/3" />
        <div className="relative mx-auto max-w-5xl px-6">
          <div className="flex flex-col lg:flex-row items-start gap-12">

            {/* 左侧 */}
            <div className="flex-1 space-y-6 pt-2">
              {/* 类目标签 */}
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md bg-warm-soft text-[11px] font-semibold text-ink-muted">跨境电商</span>
                <span className="px-2.5 py-1 rounded-md bg-warm-soft text-[11px] font-semibold text-ink-muted">图文本地化</span>
              </div>

              {/* 名称 */}
              <div>
                <h1 className="text-[2.6rem] md:text-5xl font-display font-extrabold text-ink leading-tight mb-2">
                  图片翻译员
                </h1>
              </div>

              {/* 计费 */}
              <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-warm-soft/70">
                <span className="h-5 w-5 rounded-full bg-agent/15 flex items-center justify-center">
                  <span className="text-[9px] font-bold text-agent">+</span>
                </span>
                <span className="text-sm font-semibold text-ink">5 积分 / 张图</span>
              </div>

              {/* CTA */}
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/chat?agent=xiaoyi&demo=1"
                  className="h-11 px-7 rounded-lg bg-agent text-white text-sm font-bold hover:bg-agent-deep transition-colors inline-flex items-center gap-2 shadow-lg shadow-agent/20"
                >
                  免费试一试 <ArrowRight size={14} />
                </Link>
              </div>

              {/* 信任行：只保留后2项 */}
              <div className="flex flex-wrap gap-4 text-xs text-ink-muted">
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 size={12} className="text-hk" />30+ 目标语言</span>
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 size={12} className="text-hk" />排版还原 95%+</span>
              </div>
            </div>

            {/* 右侧：轮播 */}
            <div className="flex-1 w-full lg:max-w-[420px]">
              <TranslationCarousel />
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 内容主区：左右布局 ═══ */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="flex flex-col lg:flex-row gap-12">

            {/* 左：内容区 */}
            <div className="flex-1 space-y-12">

              {/* WHAT IS */}
              <div>
                <h2 className="text-[11px] font-bold text-ink-muted tracking-[0.12em] uppercase mb-4">什么是图片翻译员</h2>
                <p className="text-sm text-ink-soft leading-relaxed mb-3">
                  图片翻译员是一个面向跨境出海团队的 AI 图文本地化员工。
                  它的核心能力是<strong className="text-ink">识别商品图内嵌的文字，翻译为目标语言，并将译文回填到原始排版中</strong>，生成可直接用于上架、投放和运营的结果图。
                </p>
                <p className="text-sm text-ink-soft leading-relaxed">
                  不同于单次模型调用，图片翻译员提供完整的任务工作流——
                  上传素材、选择语言和处理档位、任务排队与处理、结果预览与下载、按量计费。
                </p>
              </div>

              {/* WHY */}
              <div>
                <h2 className="text-[11px] font-bold text-ink-muted tracking-[0.12em] uppercase mb-4">为什么选择图片翻译员</h2>
                <ul className="space-y-3">
                  {WHY_POINTS.map((p, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-ink-soft">
                      <span className="mt-0.5 h-4 w-4 rounded-full bg-agent/10 flex items-center justify-center shrink-0">
                        <span className="text-[8px] font-bold text-agent">{i + 1}</span>
                      </span>
                      <span><strong className="text-ink">{p.strong}</strong>{p.rest}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* HOW TO */}
              <div>
                <h2 className="text-[11px] font-bold text-ink-muted tracking-[0.12em] uppercase mb-4">如何使用</h2>
                <ol className="space-y-2.5">
                  {[
                    ['上传', '商品图片，或批量提交 URL 列表'],
                    ['选择', '目标语言（支持同时选多语言）'],
                    ['选择', 'Economy / Balanced / Premium 处理档位'],
                    ['生成', 'AI 自动处理，实时查看任务进度'],
                    ['下载', '预览并下载成品，或自动同步回店铺'],
                  ].map(([verb, rest], i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      <span className="shrink-0 text-[11px] font-mono text-ink-muted/50 w-4 text-right mt-0.5">{i + 1}.</span>
                      <span className="text-ink-soft"><strong className="text-ink">{verb}</strong> {rest}</span>
                    </li>
                  ))}
                </ol>
                <div className="mt-5 rounded-xl bg-warm-soft/60 px-4 py-3.5 text-xs text-ink-soft">
                  <p className="font-semibold text-ink mb-1.5">获得最佳翻译效果的建议：</p>
                  <ul className="space-y-1 list-disc list-inside">
                    <li>使用高清图片，确保文字清晰可辨</li>
                    <li>避免文字被阴影、模糊或纹理背景遮挡</li>
                    <li>密集排版的图片建议裁剪后分区域处理</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 右：信息卡 */}
            <div className="lg:w-[260px] shrink-0">
              <div className="sticky top-24">
                {/* DI Matrix 员工卡 */}
                <div className="rounded-2xl border border-warm-soft bg-white p-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-agent/5 border border-agent/15 flex items-center justify-center">
                      <Languages size={20} className="text-agent" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-ink">图片翻译员</p>
                      <p className="text-[11px] text-ink-muted">DI Matrix 数字员工</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-[12px]">
                    <div className="flex items-center justify-between">
                      <span className="text-ink-muted">当前状态</span>
                      <span className="flex items-center gap-1 font-semibold text-hk"><span className="h-1.5 w-1.5 rounded-full bg-hk inline-block" />在线</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-ink-muted">处理语言</span>
                      <span className="font-semibold text-ink">30+ 语种</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-ink-muted">排版还原</span>
                      <span className="font-semibold text-ink">95%+</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-ink-muted">处理速度</span>
                      <span className="font-semibold text-ink">&lt; 2min / 张</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-ink-muted">计费方式</span>
                      <span className="font-semibold text-ink">5 积分 / 张</span>
                    </div>
                  </div>
                  <div className="border-t border-warm-soft pt-3 space-y-2">
                    <p className="text-[11px] font-semibold text-ink-muted uppercase tracking-wide">支持平台</p>
                    <div className="flex flex-wrap gap-1.5">
                      {['Shopify', 'Amazon', 'Lazada', 'Shopee', 'WooCommerce'].map((p) => (
                        <span key={p} className="px-2 py-0.5 rounded-md bg-warm-soft text-[10px] font-medium text-ink-soft">{p}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ═══ 三条业务线 ═══ */}
      <section className="py-14 md:py-20 bg-white/50 border-y border-warm-soft">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-10">
            <h2 className="text-2xl md:text-[2rem] font-display font-bold text-ink mb-2">业务线全景</h2>
            <p className="text-sm text-ink-muted">共享同一个产品逻辑：用户提供素材和目标，平台交付可用于上架、投放和运营的结果。</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {BUSINESS_LINES.map((line) => (
              <div key={line.title} className="rounded-2xl border border-warm-soft bg-white p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="h-10 w-10 rounded-xl bg-agent/5 flex items-center justify-center">
                    <line.icon size={20} className="text-agent" />
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${line.statusColor}`}>{line.status}</span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-ink mb-1.5">{line.title}</h3>
                  <p className="text-xs text-ink-soft leading-relaxed">{line.desc}</p>
                </div>
                <ul className="space-y-1 mt-auto">
                  {line.detail.map((d) => (
                    <li key={d} className="flex items-start gap-1.5 text-xs text-ink-muted">
                      <CheckCircle2 size={10} className="text-hk mt-0.5 shrink-0" />{d}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 核心能力 ═══ */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-2xl md:text-[2rem] font-display font-bold text-ink mb-2">核心能力</h2>
          <p className="text-sm text-ink-muted mb-10">从识别、翻译到排版还原，端到端自动化。</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CAPABILITIES.map((cap) => (
              <div key={cap.title} className="rounded-2xl border border-warm-soft bg-white p-6 hover:shadow-elevated hover:border-agent/20 transition-all">
                <div className="h-10 w-10 rounded-xl bg-agent/5 flex items-center justify-center mb-4">
                  <cap.icon size={20} className="text-agent" />
                </div>
                <h3 className="text-sm font-bold text-ink mb-2">{cap.title}</h3>
                <p className="text-xs text-ink-soft leading-relaxed">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 支持语种 ═══ */}
      <section className="py-12 md:py-16 bg-white/50 border-y border-warm-soft">
        <div className="mx-auto max-w-5xl px-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-display font-bold text-ink">支持 30+ 语种</h2>
            <span className="text-xs text-ink-muted">覆盖主流跨境目标市场</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {LANGUAGES.map((lang) => (
              <span key={lang} className="px-3 py-1.5 rounded-full bg-warm-soft text-xs text-ink-soft font-medium hover:bg-agent/5 hover:text-agent transition-colors cursor-default">
                {lang}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-2xl md:text-[2rem] font-display font-bold text-ink mb-10">常见问题</h2>
          <div className="space-y-3">
            {FAQ.map((item, idx) => (
              <div key={idx} className="rounded-2xl border border-warm-soft bg-white overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-sm font-semibold text-ink hover:bg-warm-soft/30 transition-colors text-left"
                >
                  {item.q}
                  <ChevronDown size={16} className={`shrink-0 ml-4 text-ink-muted transition-transform duration-200 ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 text-sm text-ink-soft leading-relaxed border-t border-warm-soft pt-4">{item.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 底部 CTA ═══ */}
      <section className="py-16 md:py-20 border-t border-warm-soft">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <div className="rounded-3xl bg-gradient-to-br from-agent/5 to-agent/[0.03] border border-agent/15 p-10 md:p-14">
            <div className="h-16 w-16 rounded-2xl bg-agent/10 flex items-center justify-center mx-auto mb-6">
              <Languages size={32} className="text-agent" />
            </div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-ink mb-3">
              上传一张图，试试看
            </h2>
            <p className="text-sm text-ink-soft mb-2 max-w-md mx-auto">5 分钟内拿到 30+ 语种的翻译成品。</p>
            <p className="text-xs text-ink-muted mb-8">这不是单点 AI 工具——而是能把素材稳定生产出来的交付系统。</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/chat?agent=xiaoyi&demo=1"
                className="h-12 px-8 rounded-full bg-agent text-white text-sm font-bold hover:bg-agent-deep transition-colors inline-flex items-center gap-2 shadow-lg shadow-agent/20"
              >
                <MessageSquare size={16} />免费试一试
              </Link>
              <Link
                to="/contact?intent=enterprise"
                className="h-12 px-8 rounded-full border border-agent/20 bg-white text-agent text-sm font-semibold hover:bg-agent/5 transition-colors inline-flex items-center gap-2"
              >
                <Building2 size={16} /> 企业定制部署
              </Link>
              <Link
                to="/agents"
                className="text-sm font-semibold text-ink-soft hover:text-agent transition-colors inline-flex items-center gap-1.5"
              >
                查看更多数字员工 <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
