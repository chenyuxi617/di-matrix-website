import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Clock, RotateCcw } from 'lucide-react'
import { SKUS, SKU_KEYS, type SkuKey } from './data'
import { COLORS, MODE_META } from './tokens'
import { usePipelineClock } from './hooks/usePipelineClock'
import { useReducedMotion } from './hooks/useReducedMotion'

interface LiveOrchestrationDemoProps {
  initialSku?: SkuKey
  triggerPrompt?: string | null
}

export default function LiveOrchestrationDemo({ initialSku = 'oversea', triggerPrompt }: LiveOrchestrationDemoProps) {
  const [activeSku, setActiveSku] = useState<SkuKey>(initialSku)
  const [playing, setPlaying] = useState(false)
  const reducedMotion = useReducedMotion()
  const sectionRef = useRef<HTMLDivElement>(null)
  const hasAutoPlayed = useRef(false)

  const { stage, reset } = usePipelineClock({ playing, reducedMotion })
  const sku = SKUS[activeSku]

  // Auto-play when entering viewport
  useEffect(() => {
    if (!sectionRef.current || hasAutoPlayed.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAutoPlayed.current) {
          hasAutoPlayed.current = true
          setPlaying(true)
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  // Trigger from hero submit
  useEffect(() => {
    if (triggerPrompt) {
      // match prompt to sku
      const matched = SKU_KEYS.find((k) =>
        triggerPrompt.includes(SKUS[k].name) || triggerPrompt.includes(SKUS[k].emoji)
      )
      if (matched) setActiveSku(matched)
      reset()
      setPlaying(true)
      hasAutoPlayed.current = true
    }
  }, [triggerPrompt, reset])

  // Pause when out of viewport
  useEffect(() => {
    if (!sectionRef.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && playing) {
          setPlaying(false)
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [playing])

  const handleSkuChange = (key: SkuKey) => {
    setActiveSku(key)
    reset()
    setPlaying(true)
  }

  const handleReplay = () => {
    reset()
    setPlaying(true)
  }

  const stageIdx = stage.index
  const stageProgress = stage.progress

  return (
    <section ref={sectionRef} className="py-14 md:py-20 bg-[#FAFAF7]" id="live-demo">
      <div className="mx-auto max-w-5xl px-6">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
          <div>
            <h2 className="text-2xl md:text-[2rem] font-display font-bold text-ink leading-snug">
              看见编排，亲眼发生。
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {playing && (
              <span className="flex items-center gap-1.5 text-[10px] font-mono text-[#10B981]">
                <span className="h-2 w-2 rounded-full bg-[#10B981] animate-pulse" />
                LIVE
              </span>
            )}
            <button
              onClick={handleReplay}
              className="h-8 px-3 rounded-lg border border-warm-soft text-xs font-mono text-ink-muted hover:border-[#5B2C82]/40 hover:text-[#5B2C82] transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw size={12} /> Replay
            </button>
          </div>
        </div>

        {/* SKU Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          {SKU_KEYS.map((k) => {
            const s = SKUS[k]
            const active = activeSku === k
            return (
              <button
                key={k}
                onClick={() => handleSkuChange(k)}
                className={`shrink-0 px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                  active
                    ? 'bg-[#5B2C82] text-white shadow-md'
                    : 'bg-white border border-warm-soft text-ink-soft hover:border-[#5B2C82]/30'
                }`}
              >
                <span>{s.emoji}</span> {s.name}
              </button>
            )
          })}
        </div>

        {/* Demo Container — 固定高度防止布局跳动 */}
        <div className="rounded-2xl bg-white border border-[#5B2C82]/15 shadow-lg overflow-hidden">
          {/* Top bar */}
          <div className="px-5 py-3 border-b border-[#5B2C82]/10 bg-gradient-to-r from-[#5B2C82]/[0.04] to-transparent flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold tracking-wider" style={{ color: COLORS.PURPLE }}>
              // ORCHESTRATION PIPELINE · {sku.tag}
            </span>
            <span className="text-[10px] font-mono text-ink-muted">
              {sku.team.length} AGENTS · STAGE {stageIdx + 1}/6
            </span>
          </div>

          {/* 固定高度内容区：两个 stage 叠放在同一容器内，不改变外部布局 */}
          <div className="relative min-h-[380px] md:h-[420px] md:overflow-hidden">
            <AnimatePresence mode="wait">
              {stageIdx <= 2 ? (
                <motion.div
                  key="conversation"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="md:absolute md:inset-0 px-5 md:px-6 py-8 flex flex-col justify-center space-y-4"
                >
                  {/* User bubble */}
                  {stageIdx >= 0 && (
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.4 }}
                      className="flex items-start gap-3"
                    >
                      <div className="h-8 w-8 rounded-full bg-ink text-white text-xs font-bold flex items-center justify-center shrink-0">U</div>
                      <div className="rounded-2xl rounded-tl-sm bg-warm-soft px-4 py-2.5 text-sm text-ink max-w-md">
                        {triggerPrompt || sku.prompt}
                      </div>
                    </motion.div>
                  )}

                  {/* Dee thinking / response */}
                  {stageIdx >= 1 && (
                    <motion.div
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.3, delay: 0.2 }}
                      className="flex items-start gap-3"
                    >
                      <div className="h-8 w-8 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0" style={{ backgroundColor: COLORS.PURPLE }}>迪</div>
                      <div className="rounded-2xl rounded-tl-sm bg-[#5B2C82]/[0.06] px-4 py-2.5 text-sm text-ink-soft max-w-md">
                        {stageIdx === 1 && stageProgress < 0.8 ? (
                          <span className="inline-flex items-center gap-1">
                            <span className="animate-pulse">分析中</span>
                            <span className="animate-bounce inline-block" style={{ animationDelay: '0.1s' }}>.</span>
                            <span className="animate-bounce inline-block" style={{ animationDelay: '0.2s' }}>.</span>
                            <span className="animate-bounce inline-block" style={{ animationDelay: '0.3s' }}>.</span>
                          </span>
                        ) : (
                          <>
                            这是个复合任务。我编排 <span className="font-semibold text-ink">{sku.team.length} 位同事</span>组成临时团队，
                            <span className="font-semibold" style={{ color: COLORS.PURPLE }}>
                              {sku.team.map((t) => `${t.name}(${MODE_META[t.mode].tag})`).join(' · ')}
                            </span>
                          </>
                        )}
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="pipeline"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="md:absolute md:inset-0 md:overflow-y-auto px-5 md:px-6 py-5"
                >
                  {/* Pipeline cards - horizontal on desktop, vertical on mobile */}
                  <div className="flex flex-col md:flex-row items-stretch gap-3 md:gap-2">
                    {sku.team.map((t, i) => {
                      const meta = MODE_META[t.mode]
                      const isStandby = t.mode === '备'
                      const cardVisible = stageIdx >= 3 && (stageIdx > 3 || stageProgress > i * 0.25)
                      const showProgress = stageIdx >= 5
                      const progressValue = showProgress
                        ? isStandby
                          ? 0
                          : t.mode === '串'
                            ? Math.min(stageProgress * (i === 0 ? 1 : (stageProgress > 0.5 ? (stageProgress - 0.5) * 2 : 0)), 1)
                            : stageProgress
                        : 0

                      if (!cardVisible) return null

                      return (
                        <div key={t.name} className="flex flex-col md:flex-row items-center gap-2 md:gap-1">
                          <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: isStandby ? 0.75 : 1 }}
                            transition={{ duration: 0.3, delay: i * 0.15 }}
                            className={`w-full md:w-[170px] rounded-xl overflow-hidden flex flex-col ${
                              isStandby
                                ? 'border border-dashed border-[#A89A85]/50'
                                : 'border border-warm-soft shadow-sm'
                            }`}
                          >
                            <div className="h-1" style={{ background: meta.color }} />
                            <div className="p-3.5 flex flex-col gap-2">
                              <div className="flex items-center gap-2.5">
                                <div
                                  className="w-9 h-9 rounded-full flex items-center justify-center text-[18px] shrink-0"
                                  style={{ background: meta.color }}
                                >
                                  {t.emoji}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-[9px] font-mono font-bold tracking-wider" style={{ color: meta.color }}>
                                    STEP {i + 1} · {meta.tag}
                                  </p>
                                  <p className="text-[14px] font-bold text-ink leading-tight truncate">{t.name}</p>
                                </div>
                              </div>
                              <p className="text-[11px] text-ink-soft leading-snug">{t.role}</p>
                              {showProgress && (
                                <div className="h-1.5 rounded-full bg-warm-soft/70 overflow-hidden">
                                  <motion.div
                                    className="h-full rounded-full"
                                    style={{ backgroundColor: meta.color }}
                                    initial={{ width: '0%' }}
                                    animate={{ width: `${progressValue * 100}%` }}
                                    transition={{ duration: 2, ease: 'easeOut' }}
                                  />
                                </div>
                              )}
                              {isStandby && (
                                <div className="flex items-center gap-1 text-[9px] font-mono text-ink-muted pt-1 border-t border-dashed border-warm-soft">
                                  <Clock size={10} /> 主流程交付后启动
                                </div>
                              )}
                            </div>
                          </motion.div>

                          {/* Arrow */}
                          {i < sku.team.length - 1 && (
                            <div className="hidden md:flex items-center px-0.5 shrink-0" aria-hidden>
                              <svg width="20" height="30" viewBox="0 0 20 30">
                                <line x1="2" y1="15" x2="14" y2="15" stroke={COLORS.PURPLE} strokeWidth="1.5"
                                  strokeDasharray={meta.dashed ? '3 2' : undefined}
                                  style={{ opacity: stageIdx >= 4 ? 1 : 0.3, transition: 'opacity 0.5s' }}
                                />
                                <polyline points="10,11 16,15 10,19" stroke={COLORS.PURPLE} strokeWidth="1.5" fill="none"
                                  strokeLinecap="round" strokeLinejoin="round"
                                  style={{ opacity: stageIdx >= 4 ? 1 : 0.3, transition: 'opacity 0.5s' }}
                                />
                              </svg>
                            </div>
                          )}
                          {i < sku.team.length - 1 && (
                            <div className="md:hidden flex justify-center py-1" aria-hidden>
                              <svg width="30" height="20" viewBox="0 0 30 20">
                                <line x1="15" y1="2" x2="15" y2="14" stroke={COLORS.PURPLE} strokeWidth="1.5"
                                  strokeDasharray={meta.dashed ? '3 2' : undefined}
                                />
                                <polyline points="11,10 15,16 19,10" stroke={COLORS.PURPLE} strokeWidth="1.5" fill="none"
                                  strokeLinecap="round" strokeLinejoin="round"
                                />
                              </svg>
                            </div>
                          )}
                        </div>
                      )
                    })}

                    {/* FINAL DELIVER card */}
                    {stageIdx >= 5 && stageProgress > 0.6 && (
                      <>
                        <div className="hidden md:flex items-center px-0.5 shrink-0" aria-hidden>
                          <svg width="20" height="30" viewBox="0 0 20 30">
                            <line x1="2" y1="15" x2="14" y2="15" stroke={COLORS.DELIVER} strokeWidth="1.5" />
                            <polyline points="10,11 16,15 10,19" stroke={COLORS.DELIVER} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                        <div className="md:hidden flex justify-center py-1" aria-hidden>
                          <svg width="30" height="20" viewBox="0 0 30 20">
                            <line x1="15" y1="2" x2="15" y2="14" stroke={COLORS.DELIVER} strokeWidth="1.5" />
                            <polyline points="11,10 15,16 19,10" stroke={COLORS.DELIVER} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                        <motion.div
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.4 }}
                          className="w-full md:w-[180px] rounded-xl bg-gradient-to-br from-[#10B981]/[0.08] to-white border-2 border-[#10B981] overflow-hidden flex flex-col shadow-sm"
                        >
                          <div className="h-1 bg-[#10B981]" />
                          <div className="p-3.5 flex flex-col gap-2">
                            <div className="flex items-center gap-2.5">
                              <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold bg-[#10B981] shrink-0">✓</div>
                              <div>
                                <p className="text-[9px] font-mono font-bold tracking-wider text-[#10B981]">FINAL · DELIVER</p>
                                <p className="text-[14px] font-bold text-ink">最终交付</p>
                              </div>
                            </div>
                            <p className="text-[11px] text-ink-soft">{sku.desc}</p>
                          </div>
                        </motion.div>
                      </>
                    )}
                  </div>

                  {/* EXPECTED OUTCOME */}
                  {stageIdx >= 5 && stageProgress > 0.8 && (
                    <motion.div
                      initial={{ y: 15, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.5 }}
                      className="mt-5 rounded-xl bg-white border border-warm-soft overflow-hidden"
                    >
                      <div className="grid grid-cols-3 divide-x divide-warm-soft">
                        {sku.metrics.map((m) => (
                          <div key={m.label} className="px-4 py-4 text-center">
                            <p className="text-xl md:text-2xl font-display font-bold leading-tight" style={{ color: COLORS.PURPLE }}>
                              {m.value}
                            </p>
                            <p className="text-[10px] mt-1 text-ink-muted">{m.label}</p>
                          </div>
                        ))}
                      </div>
                      <div className="px-4 py-3 border-t border-warm-soft bg-warm/40 flex items-start gap-2.5">
                        <span className="h-1.5 w-1.5 mt-[5px] rounded-full bg-[#10B981] shrink-0" />
                        <p className="text-[11px] text-ink-soft italic leading-relaxed">
                          「{sku.customer.quote}」
                          <span className="not-italic font-semibold text-ink-muted ml-1">— {sku.customer.name}</span>
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {/* Legend */}
                  <div className="mt-4 flex items-center gap-3 flex-wrap text-[10px] font-mono text-ink-muted">
                    <span className="flex items-center gap-1.5">
                      <span className="inline-block w-2 h-2 rounded-full" style={{ backgroundColor: COLORS.SERIAL }} />MAIN
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="inline-block w-2 h-2 rounded-full" style={{ backgroundColor: COLORS.PARALLEL }} />PARALLEL
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="inline-block w-2 h-2 rounded-full" style={{ backgroundColor: COLORS.STANDBY }} />STANDBY
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="inline-block w-2 h-2 rounded-full" style={{ backgroundColor: COLORS.DELIVER }} />DELIVER
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
