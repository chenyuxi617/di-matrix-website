import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  Briefcase,
  CheckCircle2,
  HelpCircle,
  Mail,
  MessageSquare,
  Phone,
  Send,
  Shield,
  Users,
} from 'lucide-react'

const INTENTS = [
  { id: 'demo', label: '预约演示', icon: MessageSquare },
  { id: 'poc', label: '申请 POC', icon: Briefcase },
  { id: 'partner', label: '商务合作', icon: Users },
  { id: 'support', label: '技术支持', icon: Shield },
  { id: 'other', label: '其他', icon: HelpCircle },
]

const INFO_HINTS = [
  { label: '业务场景', text: '例如商品上架、素材处理、选品报告、客服分流。' },
  { label: '当前流程', text: '现在由谁处理、用哪些系统、哪些步骤最耗时。' },
  { label: '期望结果', text: '希望最终拿到报告、草稿、素材包，还是自动写回系统。' },
]

const CONTACT_METHODS = [
  { label: '邮箱', value: 'hello@di-matrix.ai', href: 'mailto:hello@di-matrix.ai', icon: Mail },
  { label: '售前电话', value: '400-088-1024', href: 'tel:4000881024', icon: Phone },
  { label: '企业微信', value: 'di-matrix-sales', href: 'mailto:hello@di-matrix.ai', icon: MessageSquare },
]

export default function ContactPageV3() {
  const [searchParams] = useSearchParams()
  const initialIntent = (() => {
    const fromUrl = searchParams.get('intent')
    if (fromUrl && INTENTS.some((item) => item.id === fromUrl)) return fromUrl
    return 'demo'
  })()
  const [selectedIntent, setSelectedIntent] = useState(initialIntent)
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return (
      <div className="w-full pb-24 pt-32">
        <div className="mx-auto max-w-md space-y-6 px-6 text-center">
          <CheckCircle2 size={48} className="mx-auto text-hk" />
          <h2 className="text-2xl font-display font-bold text-ink">提交成功</h2>
          <p className="text-sm text-ink-soft">我们已经收到你的信息，会尽快与你联系。</p>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full">
      <section className="pb-8 pt-20 md:pb-12 md:pt-28">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h1 className="mb-4 text-3xl font-display font-bold text-ink md:text-5xl">联系我们</h1>
          <p className="mx-auto max-w-xl text-base text-ink-soft">
            无论是想了解产品、申请试用还是探讨合作，我们都乐于倾听。
          </p>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 px-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="mb-8 flex flex-wrap gap-2">
              {INTENTS.map((intent) => (
                <button
                  key={intent.id}
                  onClick={() => setSelectedIntent(intent.id)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    selectedIntent === intent.id
                      ? 'bg-agent text-white'
                      : 'bg-warm-soft text-ink-soft hover:bg-warm-muted'
                  }`}
                >
                  <intent.icon size={14} />
                  {intent.label}
                </button>
              ))}
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault()
                setSubmitted(true)
              }}
              className="space-y-5"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-ink">姓名 *</label>
                  <input
                    type="text"
                    required
                    className="h-10 w-full rounded-lg border border-warm-soft px-3 text-sm text-ink outline-none transition-colors focus:border-agent focus:ring-1 focus:ring-agent/20"
                    placeholder="你的名字"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-ink">公司名称</label>
                  <input
                    type="text"
                    className="h-10 w-full rounded-lg border border-warm-soft px-3 text-sm text-ink outline-none transition-colors focus:border-agent focus:ring-1 focus:ring-agent/20"
                    placeholder="你的公司"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-ink">邮箱 *</label>
                <input
                  type="email"
                  required
                  className="h-10 w-full rounded-lg border border-warm-soft px-3 text-sm text-ink outline-none transition-colors focus:border-agent focus:ring-1 focus:ring-agent/20"
                  placeholder="your@company.com"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-ink">描述你的需求</label>
                <textarea
                  rows={8}
                  className="min-h-[220px] w-full resize-none rounded-lg border border-warm-soft px-3 py-2.5 text-sm text-ink outline-none transition-colors focus:border-agent focus:ring-1 focus:ring-agent/20"
                  placeholder="告诉我们你想解决什么问题..."
                />
              </div>

              <button
                type="submit"
                className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg bg-agent px-8 text-sm font-semibold text-white transition-colors hover:bg-agent-deep"
              >
                <Send size={14} />
                提交
              </button>

              <p className="mx-auto flex max-w-lg items-start justify-center gap-2 rounded-xl bg-warm-soft/50 px-4 py-3 text-center text-xs leading-relaxed text-ink-muted">
                <Shield size={12} className="mt-0.5 shrink-0 text-hk" />
                <span>你的信息仅用于回复咨询。我们不会将你的信息分享给第三方，也不会发送营销邮件。</span>
              </p>
            </form>
          </div>

          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl border border-warm-soft bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-sm font-semibold text-ink">你可以简单写清楚</h3>
              <div className="space-y-4">
                {INFO_HINTS.map((item) => (
                  <div key={item.label}>
                    <p className="text-sm font-semibold text-ink">{item.label}</p>
                    <p className="mt-1 text-xs leading-5 text-ink-muted">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-warm-soft bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-sm font-semibold text-ink">直接联系</h3>
              <div className="space-y-3">
                {CONTACT_METHODS.map(({ label, value, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    className="flex items-center gap-3 rounded-xl bg-[#F8FAFC] px-3 py-3 transition-colors hover:bg-agent/5"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-agent">
                      <Icon size={15} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-ink-muted">{label}</span>
                      <span className="block truncate text-sm font-semibold text-ink">{value}</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
