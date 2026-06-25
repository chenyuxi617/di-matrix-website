import { useState, useCallback, useRef } from 'react'
import HeroChatEntry from './workflows-overview/HeroChatEntry'
import LiveOrchestrationDemo from './workflows-overview/LiveOrchestrationDemo'
import BeforeAfterSplit from './workflows-overview/BeforeAfterSplit'
import DualCTA from './workflows-overview/DualCTA'
import FaqSlim from './workflows-overview/FaqSlim'
import { SKUS, SKU_KEYS, type SkuKey } from './workflows-overview/data'

export default function WorkflowsOverviewPageV2() {
  // activeSku + demoKey 组合做 key，每次切换/提交都强制 demo 重载播放
  const [activeSku, setActiveSku] = useState<SkuKey>('oversea')
  const [demoKey, setDemoKey] = useState(0)
  const [triggerPrompt, setTriggerPrompt] = useState<string | null>(null)
  const demoRef = useRef<HTMLDivElement>(null)

  const scrollToDemo = () => {
    setTimeout(() => {
      demoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 50)
  }

  const handleHeroSubmit = useCallback((prompt: string) => {
    const matched = SKU_KEYS.find((k) =>
      prompt.includes(SKUS[k].name) || prompt.includes(SKUS[k].emoji)
    ) ?? 'oversea'
    setActiveSku(matched)
    setTriggerPrompt(prompt)
    setDemoKey((n) => n + 1)
    scrollToDemo()
  }, [])

  const handleSkuClick = useCallback((key: SkuKey) => {
    setActiveSku(key)
    setTriggerPrompt(null)
    setDemoKey((n) => n + 1)
    scrollToDemo()
  }, [])

  return (
    <div className="overflow-x-hidden">
      {/* §1 Hero — Promise + ChatBox + SKU cards */}
      <HeroChatEntry onSubmit={handleHeroSubmit} onSkuClick={handleSkuClick} />

      {/* §2 Live Orchestration Demo — 常驻内联，进入视口自动播放 */}
      <div ref={demoRef}>
        <LiveOrchestrationDemo
          key={`${activeSku}-${demoKey}`}
          initialSku={activeSku}
          triggerPrompt={triggerPrompt}
        />
      </div>

      {/* §3 Before → After */}
      <BeforeAfterSplit />

      {/* §4 Dual CTA */}
      <DualCTA />

      {/* §5 FAQ */}
      <FaqSlim />
    </div>
  )
}
