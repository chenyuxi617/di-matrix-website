import {
  ArrowRight,
  BadgeCheck,
  BookOpenCheck,
  Boxes,
  Building2,
  CheckCircle2,
  Code2,
  FileText,
  Handshake,
  Layers3,
  Mail,
  Megaphone,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'

const PARTNER_TYPES = [
  { title: '垂直数据服务商', desc: '把市场数据、商品情报、平台规则等能力封装成可被数字员工调用的 Agent。' },
  { title: '语言与本地化团队', desc: '提供特定语种、市场文化、合规审核和本地化交付能力。' },
  { title: '出海服务商 / 代理商', desc: '把成熟服务流程沉淀为工作室模板，帮助更多客户快速复用。' },
  { title: 'SaaS 与工具厂商', desc: '通过 API、Webhook 或 SDK，把工具能力接入 di-matrix 的任务网络。' },
]

const BUILD_WITH_US = [
  {
    icon: Code2,
    title: '共建 Agent',
    desc: '把你的专业能力封装成数字员工，进入平台可调用的垂直能力池。',
    status: '首批开放',
  },
  {
    icon: Building2,
    title: '开放 Studio 模板',
    desc: '和伙伴共建面向行业、市场和流程的工作室模板。',
    status: '下一阶段',
  },
  {
    icon: FileText,
    title: '开放实践案例投稿',
    desc: '把真实跑通的业务打法沉淀为 Practice 案例。',
    status: '持续招募',
  },
]

const PARTNER_VALUE = [
  {
    icon: Users,
    title: '触达真实业务需求',
    desc: '你的能力会进入 di-matrix 的员工目录、工作室和场景实践，被有出海需求的客户发现和调用。',
  },
  {
    icon: Sparkles,
    title: '从服务变成可复用产品',
    desc: '把原本依赖人力交付的知识、数据和流程，沉淀为可持续运行的 Agent 或模板。',
  },
  {
    icon: Megaphone,
    title: '联合展示与客户转化',
    desc: '认证伙伴可获得案例共创、内容展示、销售线索转介和联合 Demo 机会。',
  },
  {
    icon: ShieldCheck,
    title: '平台级质量与安全背书',
    desc: 'di-matrix 提供运行时、权限、审计、测试沙箱和质量审核，降低客户采用门槛。',
  },
]

const JOIN_STEPS = [
  { step: '01', title: '提交合作意向', desc: '告诉我们你的能力类型、服务客户、可开放的数据或工具边界。' },
  { step: '02', title: '共创一个试点 Agent', desc: '先选一个清晰场景验证价值，例如合规审核、销量数据、标题本地化。' },
  { step: '03', title: '进入伙伴候补计划', desc: '通过测试后进入认证伙伴池，逐步参与 Studio 和 Practice 共建。' },
]

export default function PlatformPage() {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden bg-[#F8FAFC] pb-16 pt-20 md:pb-20 md:pt-28">
        <div className="pointer-events-none absolute inset-0 opacity-[0.55] [background-image:linear-gradient(#E5EAF2_1px,transparent_1px),linear-gradient(90deg,#E5EAF2_1px,transparent_1px)] [background-size:42px_42px]" />
        <div className="relative mx-auto grid max-w-5xl gap-10 px-6 lg:grid-cols-[1.28fr_0.72fr] lg:items-center">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-agent/15 bg-white px-3 py-1.5 text-xs font-semibold text-agent shadow-sm">
              <Handshake size={13} />
              Partner Platform · 合作伙伴共建计划
            </div>
            <h1 className="max-w-[640px] text-3xl font-display font-extrabold leading-tight tracking-tight text-ink md:text-[2.5rem] xl:text-[2.65rem]">
              把你的专业能力，<br />
              变成客户可调用的数字员工。
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-ink-soft">
              di-matrix 正在邀请数据服务商、工具厂商、本地化团队和出海服务商共建 Agent 生态。我们会先开放 Agent 共建，再开放 Studio 模板和实践案例，让伙伴的能力进入真实业务场景。
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/contact?intent=partner"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-agent px-7 text-sm font-semibold text-white transition-colors hover:bg-agent-deep"
              >
                申请成为合作伙伴 <ArrowRight size={14} />
              </a>
              <a
                href="/contact?intent=partner"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-warm-soft bg-white/70 px-5 text-sm font-semibold text-ink-soft transition-colors hover:border-agent/30 hover:text-agent"
              >
                <Mail size={14} />
                联系平台团队
              </a>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-warm-soft bg-white p-5 shadow-sm">
            <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-agent/10 blur-3xl" />
            <div className="relative mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-display font-bold text-ink">共建路径</h2>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-agent/8 text-agent">
                <Layers3 size={19} />
              </div>
            </div>
            <div className="relative space-y-3">
              {BUILD_WITH_US.map((item, index) => (
                <div key={item.title} className="group grid grid-cols-[40px_1fr] gap-3 rounded-2xl border border-warm-soft bg-[#FBFCFE] p-3.5 transition-colors hover:border-agent/25 hover:bg-white">
                  <div className="flex flex-col items-center">
                    <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-white text-sm font-extrabold text-agent shadow-sm">
                      {index + 1}
                    </span>
                    {index < BUILD_WITH_US.length - 1 && <span className="mt-1.5 h-6 w-px bg-warm-soft" />}
                  </div>
                  <div className="min-w-0">
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <p className="text-sm font-bold text-ink">{item.title}</p>
                      <span className="shrink-0 rounded-full bg-agent/8 px-2 py-1 text-[10px] font-bold text-agent">{item.status}</span>
                    </div>
                    <p className="text-xs leading-5 text-ink-muted">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
            <p className="mb-2 text-[10px] font-mono font-bold uppercase tracking-widest text-ink-muted">Who We Invite</p>
            <h2 className="text-2xl font-display font-bold text-ink md:text-3xl">我们在寻找这样的伙伴</h2>
            </div>
            <p className="text-sm leading-6 text-ink-soft lg:text-right">
              你不一定要是 AI 公司。只要你拥有能提升出海效率的专业知识、数据、工具或交付经验，都可以成为 di-matrix 的共建伙伴。
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-4">
            {PARTNER_TYPES.map((item) => (
              <div key={item.title} className="rounded-3xl border border-warm-soft bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-card">
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-2xl bg-agent/8 text-agent">
                  <CheckCircle2 size={17} />
                </div>
                <h3 className="text-sm font-bold text-ink">{item.title}</h3>
                <p className="mt-3 text-xs leading-5 text-ink-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-warm-soft/30 py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-10">
            <p className="mb-2 text-[10px] font-mono font-bold uppercase tracking-widest text-ink-muted">Partner Value</p>
            <h2 className="text-2xl font-display font-bold text-ink md:text-3xl">为什么值得一起做</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-ink-soft">
              我们希望把伙伴的能力产品化、标准化，并放进客户每天使用的工作流里，而不是只停留在一次性项目合作。
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {PARTNER_VALUE.map((item) => (
              <div key={item.title} className="flex items-start gap-4 rounded-3xl border border-warm-soft bg-white p-6 shadow-sm">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-agent/8 text-agent">
                  <item.icon size={19} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 text-xs leading-5 text-ink-muted">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-10">
            <p className="mb-2 text-[10px] font-mono font-bold uppercase tracking-widest text-ink-muted">How It Works</p>
            <h2 className="text-2xl font-display font-bold text-ink md:text-3xl">先跑通一个 Agent，再扩展成生态</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {JOIN_STEPS.map((item) => (
              <div key={item.step} className="rounded-3xl border border-warm-soft bg-white p-6 shadow-sm">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-agent text-xs font-bold text-white">{item.step}</span>
                <h3 className="mt-5 text-sm font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-xs leading-5 text-ink-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#10151F] py-16 text-white md:py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
            <BookOpenCheck size={22} className="text-agent" />
          </div>
          <h2 className="text-2xl font-display font-bold md:text-3xl">成为 di-matrix 的早期共建伙伴</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-white/62">
            如果你已经服务出海客户，或拥有某个垂直领域的工具、数据和专业知识，我们希望先和你共创一个能被客户真实使用的 Agent。
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="/contact?intent=partner"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-agent px-7 text-sm font-semibold text-white transition-colors hover:bg-agent-deep"
            >
              申请共建 <ArrowRight size={14} />
            </a>
            <a
              href="/contact?intent=partner"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-7 text-sm font-semibold text-white/86 transition-colors hover:bg-white/8"
            >
              联系平台团队
            </a>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3 text-xs text-white/42">
            <span className="inline-flex items-center gap-1"><BadgeCheck size={13} /> 认证伙伴优先</span>
            <span className="inline-flex items-center gap-1"><ShieldCheck size={13} /> 质量审核</span>
            <span className="inline-flex items-center gap-1"><Boxes size={13} /> Agent 先行</span>
          </div>
        </div>
      </section>
    </div>
  )
}
