import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Send } from 'lucide-react'
import { SKUS, SKU_KEYS, type SkuKey } from './data'
import { COLORS } from './tokens'

const EXAMPLE_PROMPTS = SKU_KEYS.map((k) => SKUS[k].prompt)

interface HeroChatEntryProps {
  onSubmit: (prompt: string) => void
  onSkuClick: (key: SkuKey) => void
}

export default function HeroChatEntry({ onSubmit, onSkuClick }: HeroChatEntryProps) {
  const [input, setInput] = useState('')
  const [placeholderIdx, setPlaceholderIdx] = useState(0)
  const [typing, setTyping] = useState('')
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // Rotating typing animation for the top display area
  useEffect(() => {
    const prompt = EXAMPLE_PROMPTS[placeholderIdx]
    let charIdx = 0
    setTyping('')

    intervalRef.current = setInterval(() => {
      charIdx++
      if (charIdx <= prompt.length) {
        setTyping(prompt.slice(0, charIdx))
      } else {
        if (charIdx > prompt.length + 40) {
          setPlaceholderIdx((prev) => (prev + 1) % EXAMPLE_PROMPTS.length)
        }
      }
    }, 55)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [placeholderIdx])

  const handleSubmit = () => {
    const prompt = input.trim() || EXAMPLE_PROMPTS[placeholderIdx]
    onSubmit(prompt)
    setInput('')
  }

  return (
    <section className="relative overflow-hidden pt-20 pb-16 md:pt-28 md:pb-20 bg-warm text-center">
      {/* Background glow effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-[-20%] left-[10%] w-[60%] h-[60%] rounded-full opacity-25 blur-[120px]"
          style={{ background: `radial-gradient(circle, ${COLORS.PURPLE} 0%, transparent 70%)` }}
        />
        <div
          className="absolute bottom-[-10%] right-[5%] w-[40%] h-[50%] rounded-full opacity-15 blur-[100px]"
          style={{ background: `radial-gradient(circle, ${COLORS.PARALLEL} 0%, transparent 70%)` }}
        />
      </div>
      <div className="relative mx-auto max-w-4xl px-6">

        {/* Headline — center, two lines */}
        <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-4">
          你负责说，
          <br />
          <span style={{ color: COLORS.PURPLE }}>AI 团队负责干。</span>
        </h1>

        {/* Sub-tagline */}
        <p className="text-sm md:text-base text-ink-muted mb-10">
          他们自己分工 · 自己干活 · 自己交付
        </p>

        {/* Chat Box */}
        <div className="mx-auto max-w-2xl rounded-2xl bg-white border border-warm-soft shadow-md overflow-hidden mb-8">
          {/* Top: typing display */}
          <div className="px-6 pt-5 pb-3 min-h-[72px] flex items-start">
            <p className="text-base md:text-lg text-ink-soft leading-relaxed text-left">
              {typing
                ? <>{typing}<span className="inline-block w-[2px] h-[1.1em] bg-ink-muted/50 align-middle ml-0.5 animate-pulse" /></>
                : <span className="text-ink-muted/40">说说你需要完成什么任务…</span>
              }
            </p>
          </div>

          {/* Bottom: input row */}
          <div className="px-5 py-3 border-t border-warm-soft/60 flex items-center gap-3">
            <span className="text-[11px] font-mono text-ink-muted/50 shrink-0 select-none">⌘K</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              className="flex-1 text-sm text-ink bg-transparent outline-none placeholder:text-ink-muted/40"
              placeholder="想让 AI 团队做什么，告诉小迪"
            />
            <button
              onClick={handleSubmit}
              className="flex items-center gap-1.5 px-4 h-9 rounded-xl text-white text-sm font-bold hover:opacity-90 transition-opacity shrink-0 cursor-pointer"
              style={{ backgroundColor: COLORS.PURPLE }}
            >
              <Send size={13} /> 启动协作
            </button>
          </div>
        </div>

        {/* SKU workflow cards — homepage agent-card style */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
          {SKU_KEYS.map((k) => {
            const sku = SKUS[k]
            return (
              <button
                key={k}
                onClick={() => onSkuClick(k)}
                className="group rounded-xl bg-white border border-warm-soft px-4 py-4 text-left hover:border-[#5B2C82]/30 hover:shadow-md transition-all cursor-pointer"
              >
                {/* Icon + name row */}
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className="h-9 w-9 rounded-full flex items-center justify-center text-[18px] shrink-0"
                    style={{ backgroundColor: `${COLORS.PURPLE}18` }}
                  >
                    {sku.emoji}
                  </div>
                  <div className="text-left">
                    <p className="text-[13px] font-bold text-ink group-hover:text-[#5B2C82] transition-colors leading-tight">
                      {sku.name}
                    </p>
                    <p className="text-[10px] text-ink-muted leading-tight">{sku.tag}</p>
                  </div>
                </div>
                {/* Feature bullets */}
                <p className="text-[11px] text-ink-muted leading-relaxed">
                  {sku.metrics.map((m) => m.value).join(' · ')}
                </p>
              </button>
            )
          })}
        </div>

        {/* Bottom link */}
        <Link
          to="/workflows"
          className="inline-flex items-center gap-1.5 text-sm font-semibold hover:underline"
          style={{ color: COLORS.PURPLE }}
        >
          查看更多工作流 <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  )
}
