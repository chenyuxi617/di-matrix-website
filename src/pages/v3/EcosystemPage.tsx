import { Link } from 'react-router-dom'
import {
  ArrowRight, Zap, Globe, Server, Cpu, BarChart3,
  Network, ShieldCheck, ChevronRight, ExternalLink,
} from 'lucide-react'

/* ─── TokenOcean 产品线数据 ─── */
const TO_PRODUCTS = [
  {
    badge: 'TG',
    name: 'Token Gateway',
    desc: '统一 AI 模型访问入口，支持多模型路由、Token 计量、成本可视化与企业账单管理。',
    tags: ['多模型接入', '路由策略', '使用日志'],
    color: '#0EA5E9',
  },
  {
    badge: 'GPU',
    name: 'Cloud & GPU',
    desc: '覆盖全球区域的 GPU 算力与云资源发现平台，支持 AI 推理、训练与企业部署。',
    tags: ['全球节点', 'GPU 实例', '弹性调度'],
    color: '#8B5CF6',
  },
  {
    badge: 'IDC',
    name: 'IDC Finder',
    desc: '全球数据中心资源目录，比较机房位置、网络条件、托管能力与合规条件。',
    tags: ['位置搜索', '网络质量', '合规资质'],
    color: '#059669',
  },
  {
    badge: 'BENCH',
    name: 'Benchmarks',
    desc: '结构化评测体系，覆盖模型性能、网关可靠性、GPU 性价比与区域交付能力。',
    tags: ['模型榜单', 'GPU 性价比', '区域评分'],
    color: '#D97706',
  },
]

/* ─── di-matrix 应用能力 ─── */
const DM_STUDIOS = [
  { emoji: '🎨', name: '视觉工作室', desc: '智能抠图 · 背景生成 · 虚拟模特 · 图文翻译', color: '#5B5BD6' },
  { emoji: '📊', name: '选品运营工作室', desc: '市场采集 · 竞品分析 · 关键词优化 · 选品报告', color: '#D97706' },
  { emoji: '🌐', name: '本地化工作室', desc: '文案本地化 · 多语种适配 · 合规审核', color: '#059669' },
]

/* ─── 协作流程 ─── */
const HOW_IT_WORKS = [
  { step: '01', title: '企业提出出海需求', desc: '出海企业向 di-matrix 提交商品图处理、选品报告、文案本地化等任务。', from: 'user' },
  { step: '02', title: 'di-matrix Agent 接单处理', desc: '数字员工工作室调度专属 Agent，在 7×24 专属环境中自动完成工作流。', from: 'dimatrix' },
  { step: '03', title: 'TokenOcean 提供底层算力', desc: 'Token Gateway 多模型路由、Cloud & GPU 弹性算力支撑 Agent 的每一次推理与生成。', from: 'tokenocean' },
  { step: '04', title: '结果交付 + 可复用', desc: '任务完成、工作室记忆沉淀，复用成本越来越低，交付越来越快。', from: 'output' },
]

/* ─── 合作资源数据（面向 IDC/算力方） ─── */
const PARTNER_TYPES = [
  { icon: Server, label: 'IDC & 数据中心', desc: '将机柜、带宽、GPU 资源标准化产品化，进入 TokenOcean IDC Finder 目录。' },
  { icon: Cpu, label: '云计算 & GPU 资源方', desc: '将 GPU 算力包装为 AI 应用可消费的服务，接入 TokenOcean Cloud & GPU 平台。' },
  { icon: Globe, label: 'AI 应用 & Agent 企业', desc: '像 di-matrix 一样接入 TokenOcean 应用市场，获取全球算力与渠道支撑。' },
  { icon: Network, label: '海外区域渠道伙伴', desc: '成为 TokenOcean 区域交付节点，将本地需求导入全球算力与应用资源网络。' },
]

export default function EcosystemPage() {
  return (
    <div className="w-full bg-warm">

      {/* ═══ Hero ═══ */}
      <section className="relative overflow-hidden bg-dark text-white">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle, #5B5BD6 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        <div className="relative max-w-[1200px] mx-auto px-6 lg:px-16 py-24">
          <div className="flex items-center gap-3 mb-8">
            {/* di-matrix logo */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm">
              <div className="w-5 h-5 rounded bg-agent flex items-center justify-center">
                <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                  <path d="M2 10L6 2L10 10H8.5L6 5.5L3.5 10H2Z" fill="white" />
                </svg>
              </div>
              <span className="text-sm font-bold text-white">di-matrix</span>
            </div>
            <span className="text-white/30 text-xl">×</span>
            {/* TokenOcean logo */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm">
              <div className="w-5 h-5 rounded bg-sky-500 flex items-center justify-center">
                <Zap size={10} className="text-white" />
              </div>
              <span className="text-sm font-bold text-white">TokenOcean</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold tracking-widest text-sky-400 uppercase mb-4">
                <ShieldCheck size={12} /> 生态合作伙伴
              </div>
              <h1 className="text-4xl xl:text-5xl font-display font-bold text-white leading-tight mb-5">
                AI 应用 <span className="text-agent">×</span><br />
                全球算力基础设施
              </h1>
              <p className="text-base text-white/60 leading-relaxed mb-8 max-w-lg">
                di-matrix 的出海数字员工运行在 <span className="text-sky-400 font-semibold">TokenOcean</span> 提供的全球 Token Gateway 与弹性算力网络之上。两者分工合作：你只需要提交任务，其余的让 Agent 和算力处理。
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/signup"
                  className="h-11 px-5 rounded-xl bg-agent text-white text-sm font-bold flex items-center gap-2 hover:bg-agent-deep transition-colors">
                  开始使用 di-matrix <ArrowRight size={14} />
                </Link>
                <a href="https://tokenocean.net" target="_blank" rel="noopener noreferrer"
                  className="h-11 px-5 rounded-xl border border-white/20 text-white text-sm font-semibold flex items-center gap-2 hover:bg-white/10 transition-colors">
                  了解 TokenOcean <ExternalLink size={13} />
                </a>
              </div>
            </div>

            {/* 右侧：架构示意 */}
            <div className="hidden lg:flex flex-col gap-3">
              {/* 用户层 */}
              <div className="rounded-xl border border-white/10 bg-white/5 p-4 flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400 text-sm font-bold shrink-0">🏢</div>
                <div>
                  <p className="text-xs font-semibold text-white">出海企业</p>
                  <p className="text-[10px] text-white/40">提交任务需求 · 接收交付成果</p>
                </div>
              </div>
              <div className="flex items-center justify-center text-white/20 text-xs gap-1">
                <div className="h-px flex-1 bg-white/10" /> 调用 Agent <div className="h-px flex-1 bg-white/10" />
              </div>
              {/* di-matrix 层 */}
              <div className="rounded-xl border border-agent/30 bg-agent/10 p-4 flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-agent flex items-center justify-center shrink-0">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 10L6 2L10 10H8.5L6 5.5L3.5 10H2Z" fill="white" /></svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">di-matrix 数字员工平台</p>
                  <p className="text-[10px] text-white/40">工作室 · Agent 调度 · 工作流执行</p>
                </div>
              </div>
              <div className="flex items-center justify-center text-white/20 text-xs gap-1">
                <div className="h-px flex-1 bg-white/10" /> 算力调用 <div className="h-px flex-1 bg-white/10" />
              </div>
              {/* TokenOcean 层 */}
              <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-4 flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-sky-500/20 flex items-center justify-center shrink-0">
                  <Zap size={14} className="text-sky-400" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">TokenOcean 算力基础设施</p>
                  <p className="text-[10px] text-white/40">Token Gateway · Cloud & GPU · IDC · Benchmarks</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 协作流程 ═══ */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-16">
          <div className="text-center mb-12">
            <div className="text-[11px] font-mono font-bold tracking-widest text-ink-muted uppercase mb-3">HOW IT WORKS</div>
            <h2 className="text-3xl font-display font-bold text-ink">从需求到交付，全链路一体协作</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map(({ step, title, desc, from }) => (
              <div key={step} className="relative">
                <div className={`h-1 w-12 rounded-full mb-4 ${
                  from === 'user' ? 'bg-amber-400' :
                  from === 'dimatrix' ? 'bg-agent' :
                  from === 'tokenocean' ? 'bg-sky-400' : 'bg-emerald-400'
                }`} />
                <div className="text-[10px] font-mono font-bold text-ink-muted mb-2">{step}</div>
                <h3 className="text-sm font-bold text-ink mb-2">{title}</h3>
                <p className="text-xs text-ink-muted leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ di-matrix 应用能力 ═══ */}
      <section className="py-20 bg-warm">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-16">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-6 w-6 rounded bg-agent flex items-center justify-center">
              <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M2 10L6 2L10 10H8.5L6 5.5L3.5 10H2Z" fill="white" /></svg>
            </div>
            <span className="text-[11px] font-mono font-bold tracking-widest text-ink-muted uppercase">di-matrix · AI Application Layer</span>
          </div>
          <h2 className="text-2xl font-display font-bold text-ink mb-2">出海数字员工，开箱即用</h2>
          <p className="text-sm text-ink-muted mb-8 max-w-xl">专为跨境出海企业设计的 AI 工作室体系，覆盖视觉处理、选品运营与内容本地化全流程。</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {DM_STUDIOS.map(s => (
              <div key={s.name} className="bg-white rounded-2xl border border-warm-soft p-6 hover:shadow-card transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">{s.emoji}</span>
                  <h3 className="text-sm font-bold text-ink">{s.name}</h3>
                </div>
                <p className="text-xs text-ink-muted leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="flex gap-3">
            <Link to="/studios" className="h-9 px-4 rounded-xl bg-agent text-white text-sm font-semibold hover:bg-agent-deep transition-colors flex items-center gap-2">
              浏览全部工作室 <ArrowRight size={13} />
            </Link>
            <Link to="/agents" className="h-9 px-4 rounded-xl border border-warm-soft text-sm font-semibold text-ink-soft hover:border-agent/30 hover:text-agent transition-colors flex items-center gap-1.5">
              查看数字员工目录 <ChevronRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ TokenOcean 算力能力 ═══ */}
      <section className="py-20 bg-[#0A1628] text-white">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-16">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-6 w-6 rounded bg-sky-500 flex items-center justify-center">
              <Zap size={10} className="text-white" />
            </div>
            <span className="text-[11px] font-mono font-bold tracking-widest text-sky-400/80 uppercase">TokenOcean · Global Compute Infrastructure</span>
          </div>
          <h2 className="text-2xl font-display font-bold text-white mb-2">全球算力基础设施，驱动 AI 应用交付</h2>
          <p className="text-sm text-white/50 mb-8 max-w-xl">
            TokenOcean 连接中国算力供给与全球 AI 需求，提供 Token Gateway、弹性 GPU 算力、IDC 资源与评测体系。
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {TO_PRODUCTS.map(p => (
              <div key={p.name} className="rounded-2xl border border-white/10 bg-white/5 p-5 hover:bg-white/8 transition-colors">
                <div className="inline-flex items-center justify-center h-8 px-2.5 rounded-lg text-[10px] font-mono font-bold mb-4"
                  style={{ backgroundColor: `${p.color}25`, color: p.color }}>
                  {p.badge}
                </div>
                <h3 className="text-sm font-bold text-white mb-2">{p.name}</h3>
                <p className="text-xs text-white/40 leading-relaxed mb-3">{p.desc}</p>
                <div className="flex flex-wrap gap-1">
                  {p.tags.map(t => (
                    <span key={t} className="text-[9px] px-2 py-0.5 rounded-full border border-white/10 text-white/40">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <a href="https://tokenocean.net" target="_blank" rel="noopener noreferrer"
              className="h-9 px-4 rounded-xl bg-sky-500 text-white text-sm font-semibold hover:bg-sky-400 transition-colors flex items-center gap-2">
              访问 TokenOcean <ExternalLink size={13} />
            </a>
            <a href="https://suanlihaiyang.com" target="_blank" rel="noopener noreferrer"
              className="h-9 px-4 rounded-xl border border-white/20 text-white/70 text-sm font-semibold hover:bg-white/10 transition-colors flex items-center gap-2">
              算力海洋（国内站）<ExternalLink size={13} />
            </a>
          </div>
        </div>
      </section>

      {/* ═══ 全球资源网络数据 ═══ */}
      <section className="py-16 bg-[#060F1E] text-white">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '30+', label: '全球合作节点' },
              { value: '5', label: '大洲覆盖方向' },
              { value: 'BGP', label: '多运营商网络' },
              { value: '4类', label: 'Token/Cloud/IDC/App' },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="text-3xl font-display font-bold text-sky-400 mb-1">{value}</div>
                <div className="text-xs text-white/40">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 面向算力/IDC 伙伴的入口 ═══ */}
      <section className="py-20 bg-warm">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-16">
          <div className="text-center mb-12">
            <div className="text-[11px] font-mono font-bold tracking-widest text-ink-muted uppercase mb-3">PARTNER NETWORK</div>
            <h2 className="text-2xl font-display font-bold text-ink">算力资源方与渠道伙伴入口</h2>
            <p className="text-sm text-ink-muted mt-2 max-w-lg mx-auto">
              如果你是 IDC、云计算、GPU 资源方或海外渠道，欢迎通过 TokenOcean 平台接入，与 di-matrix 应用生态形成资源协同。
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {PARTNER_TYPES.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="bg-white rounded-2xl border border-warm-soft p-5">
                <div className="h-9 w-9 rounded-xl bg-sky-50 flex items-center justify-center mb-4">
                  <Icon size={16} className="text-sky-500" />
                </div>
                <h3 className="text-sm font-bold text-ink mb-2">{label}</h3>
                <p className="text-xs text-ink-muted leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <a href="https://tokenocean.net" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-sky-500 text-white text-sm font-bold hover:bg-sky-400 transition-colors">
              进入 TokenOcean 合作入口 <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* ═══ 双向 CTA ═══ */}
      <section className="py-20 bg-dark text-white">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* di-matrix CTA */}
            <div className="rounded-2xl border border-agent/20 bg-agent/8 p-8">
              <div className="flex items-center gap-2 mb-5">
                <div className="h-6 w-6 rounded bg-agent flex items-center justify-center">
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M2 10L6 2L10 10H8.5L6 5.5L3.5 10H2Z" fill="white" /></svg>
                </div>
                <span className="text-sm font-bold text-white">di-matrix</span>
              </div>
              <h3 className="text-xl font-display font-bold text-white mb-3">出海企业，开始 14 天免费试用</h3>
              <p className="text-sm text-white/50 mb-6 leading-relaxed">使用视觉、选品、本地化三大工作室，立即体验 AI 数字员工如何把 5 小时工作压缩到 5 分钟。</p>
              <Link to="/signup"
                className="inline-flex items-center gap-2 h-10 px-5 rounded-xl bg-agent text-white text-sm font-bold hover:bg-agent-deep transition-colors">
                免费注册 <ArrowRight size={14} />
              </Link>
            </div>
            {/* TokenOcean CTA */}
            <div className="rounded-2xl border border-sky-500/20 bg-sky-500/8 p-8">
              <div className="flex items-center gap-2 mb-5">
                <div className="h-6 w-6 rounded bg-sky-500 flex items-center justify-center">
                  <Zap size={10} className="text-white" />
                </div>
                <span className="text-sm font-bold text-white">TokenOcean</span>
              </div>
              <h3 className="text-xl font-display font-bold text-white mb-3">算力与算网资源方，申请合作</h3>
              <p className="text-sm text-white/50 mb-6 leading-relaxed">将 IDC、云算力、GPU 和 AI 应用能力接入 TokenOcean 全球算力网络，与 di-matrix 等应用合作方共同服务出海客户。</p>
              <a href="https://tokenocean.net" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-10 px-5 rounded-xl bg-sky-500 text-white text-sm font-bold hover:bg-sky-400 transition-colors">
                提交合作申请 <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
