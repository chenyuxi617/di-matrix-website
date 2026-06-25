import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Languages, ArrowLeft, Upload, Send } from 'lucide-react'

/* ─── 模拟对话数据（逐步展示） ─── */
interface ChatMessage {
  id: number
  role: 'user' | 'assistant' | 'system'
  type: 'text' | 'image' | 'progress' | 'cta'
  content: string
  delay: number // 从上一条消息后等待多久(ms)再显示这条
}

const DEMO_MESSAGES: ChatMessage[] = [
  {
    id: 1,
    role: 'user',
    type: 'image',
    content: 'product-original',
    delay: 800,
  },
  {
    id: 2,
    role: 'user',
    type: 'text',
    content: '小迪，帮我把这张商品图翻译成俄语。',
    delay: 600,
  },
  {
    id: 3,
    role: 'assistant',
    type: 'text',
    content: '收到！正在识别图片中的文字并翻译为俄语，请稍等片刻…',
    delay: 1200,
  },
  {
    id: 4,
    role: 'assistant',
    type: 'progress',
    content: 'translating',
    delay: 2000,
  },
  {
    id: 5,
    role: 'assistant',
    type: 'text',
    content: '翻译完成！已将所有文案翻译为俄语，并保留了原始排版和设计元素。请查看成品：',
    delay: 1500,
  },
  {
    id: 6,
    role: 'assistant',
    type: 'image',
    content: 'product-translated',
    delay: 800,
  },
  {
    id: 7,
    role: 'assistant',
    type: 'cta',
    content: '效果还满意吗？您要不要自己上传一张图片试试？',
    delay: 1200,
  },
]

/* ─── 模拟商品图（SVG 占位） ─── */
function ProductImageOriginal() {
  return (
    <div className="relative w-full max-w-[280px] rounded-xl overflow-hidden border border-warm-soft shadow-sm">
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-5 aspect-[4/3] flex flex-col items-center justify-center gap-3">
        <div className="w-16 h-16 rounded-xl bg-white shadow-sm flex items-center justify-center">
          <span className="text-3xl">👟</span>
        </div>
        <div className="text-center space-y-1">
          <p className="text-xs font-bold text-gray-800">Ultra Comfort Running Shoes</p>
          <p className="text-[10px] text-gray-500">Lightweight · Breathable · All-Day Support</p>
          <p className="text-sm font-bold text-indigo-600 mt-1">$89.99</p>
        </div>
        <div className="flex gap-1 mt-1">
          <span className="px-2 py-0.5 bg-white rounded text-[9px] text-gray-600 shadow-sm">Free Shipping</span>
          <span className="px-2 py-0.5 bg-white rounded text-[9px] text-gray-600 shadow-sm">30-Day Return</span>
        </div>
      </div>
      <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-black/60 text-[9px] text-white font-mono">
        EN
      </div>
    </div>
  )
}

function ProductImageTranslated() {
  return (
    <div className="relative w-full max-w-[280px] rounded-xl overflow-hidden border border-warm-soft shadow-sm">
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-5 aspect-[4/3] flex flex-col items-center justify-center gap-3">
        <div className="w-16 h-16 rounded-xl bg-white shadow-sm flex items-center justify-center">
          <span className="text-3xl">👟</span>
        </div>
        <div className="text-center space-y-1">
          <p className="text-xs font-bold text-gray-800">Кроссовки Ультра Комфорт</p>
          <p className="text-[10px] text-gray-500">Лёгкие · Дышащие · Поддержка весь день</p>
          <p className="text-sm font-bold text-indigo-600 mt-1">$89.99</p>
        </div>
        <div className="flex gap-1 mt-1">
          <span className="px-2 py-0.5 bg-white rounded text-[9px] text-gray-600 shadow-sm">Бесплатная доставка</span>
          <span className="px-2 py-0.5 bg-white rounded text-[9px] text-gray-600 shadow-sm">Возврат 30 дней</span>
        </div>
      </div>
      <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-black/60 text-[9px] text-white font-mono">
        RU
      </div>
    </div>
  )
}

/* ─── 打字动画指示器 ─── */
function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 py-2 px-1">
      <span className="h-2 w-2 rounded-full bg-ink-muted/40 animate-bounce [animation-delay:0ms]" />
      <span className="h-2 w-2 rounded-full bg-ink-muted/40 animate-bounce [animation-delay:150ms]" />
      <span className="h-2 w-2 rounded-full bg-ink-muted/40 animate-bounce [animation-delay:300ms]" />
    </div>
  )
}

/* ─── 进度条动画 ─── */
function ProgressBar() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(timer); return 100 }
        return p + 4
      })
    }, 60)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="w-full max-w-[240px] space-y-1.5">
      <div className="flex items-center justify-between text-[10px] text-ink-muted">
        <span>正在翻译 + 排版还原…</span>
        <span className="font-mono">{Math.min(progress, 100)}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-warm-soft overflow-hidden">
        <div
          className="h-full rounded-full bg-amber-500 transition-all duration-100"
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
      {progress >= 100 && (
        <p className="text-[10px] text-hk font-medium">✓ 翻译完成</p>
      )}
    </div>
  )
}

export default function AgentXiaoyiTryPage() {
  const [visibleMessages, setVisibleMessages] = useState<ChatMessage[]>([])
  const [isTyping, setIsTyping] = useState(false)
  const [demoComplete, setDemoComplete] = useState(false)
  const chatEndRef = useRef<HTMLDivElement>(null)
  const hasStarted = useRef(false)

  // 逐步展示消息
  useEffect(() => {
    if (hasStarted.current) return
    hasStarted.current = true

    let currentIndex = 0
    const showNext = () => {
      if (currentIndex >= DEMO_MESSAGES.length) {
        setDemoComplete(true)
        return
      }
      const msg = DEMO_MESSAGES[currentIndex]
      // 显示打字中（仅 assistant 消息）
      if (msg.role === 'assistant') {
        setIsTyping(true)
        setTimeout(() => {
          setIsTyping(false)
          setVisibleMessages((prev) => [...prev, msg])
          currentIndex++
          setTimeout(showNext, msg.delay)
        }, 800)
      } else {
        setVisibleMessages((prev) => [...prev, msg])
        currentIndex++
        setTimeout(showNext, msg.delay)
      }
    }

    setTimeout(showNext, 1000)
  }, [])

  // 自动滚动到底部
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [visibleMessages, isTyping])

  return (
    <div className="w-full h-[calc(100vh-64px)] flex flex-col bg-[#FAFAF8]">
      {/* 顶栏 */}
      <div className="shrink-0 flex items-center justify-between px-4 md:px-6 py-3 border-b border-warm-soft bg-white">
        <div className="flex items-center gap-3">
          <Link
            to="/agents/xiaoyi"
            className="flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink transition-colors"
          >
            <ArrowLeft size={16} />
            <span className="hidden sm:inline">返回</span>
          </Link>
          <div className="h-4 w-px bg-warm-soft" />
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center">
              <Languages size={16} className="text-amber-600" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-ink leading-tight">小译 · 电商图文翻译</h1>
              <p className="text-[10px] text-ink-muted">Demo 演示 — 免费体验</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-hk animate-pulse" />
          <span className="text-[11px] text-hk font-medium">在线</span>
        </div>
      </div>

      {/* 对话区域 */}
      <div className="flex-1 overflow-y-auto px-4 md:px-6 py-6">
        <div className="mx-auto max-w-2xl space-y-4">
          {/* 系统提示 */}
          <div className="text-center">
            <span className="inline-block px-3 py-1.5 rounded-full bg-warm-soft text-[11px] text-ink-muted">
              小迪已为您接入「小译」— 电商图文翻译专员
            </span>
          </div>

          {/* 消息列表 */}
          {visibleMessages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300 ${
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {/* assistant 头像 */}
              {msg.role === 'assistant' && (
                <div className="h-8 w-8 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center shrink-0 mt-0.5">
                  <Languages size={14} className="text-amber-600" />
                </div>
              )}

              {/* 消息内容 */}
              <div
                className={`max-w-[75%] ${
                  msg.role === 'user'
                    ? 'rounded-2xl rounded-tr-md bg-agent text-white px-4 py-3'
                    : 'rounded-2xl rounded-tl-md bg-white border border-warm-soft px-4 py-3 shadow-sm'
                }`}
              >
                {msg.type === 'text' && (
                  <p className={`text-sm leading-relaxed ${msg.role === 'user' ? 'text-white' : 'text-ink-soft'}`}>
                    {msg.content}
                  </p>
                )}
                {msg.type === 'image' && msg.content === 'product-original' && (
                  <ProductImageOriginal />
                )}
                {msg.type === 'image' && msg.content === 'product-translated' && (
                  <ProductImageTranslated />
                )}
                {msg.type === 'progress' && <ProgressBar />}
                {msg.type === 'cta' && (
                  <div className="space-y-3">
                    <p className="text-sm text-ink-soft leading-relaxed">{msg.content}</p>
                    <div className="flex flex-wrap gap-2">
                      <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-500 text-white text-xs font-semibold hover:bg-amber-600 transition-colors shadow-sm">
                        <Upload size={12} />
                        上传图片试试
                      </button>
                      <Link
                        to="/agents/xiaoyi"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-warm-soft text-xs font-semibold text-ink-soft hover:bg-warm-soft transition-colors"
                      >
                        了解更多
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* user 头像 */}
              {msg.role === 'user' && (
                <div className="h-8 w-8 rounded-lg bg-agent/10 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-xs font-bold text-agent">你</span>
                </div>
              )}
            </div>
          ))}

          {/* 打字指示器 */}
          {isTyping && (
            <div className="flex gap-3 animate-in fade-in duration-200">
              <div className="h-8 w-8 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center shrink-0">
                <Languages size={14} className="text-amber-600" />
              </div>
              <div className="rounded-2xl rounded-tl-md bg-white border border-warm-soft px-4 py-3 shadow-sm">
                <TypingIndicator />
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>
      </div>

      {/* 底部输入框（演示模式） */}
      <div className="shrink-0 border-t border-warm-soft bg-white px-4 md:px-6 py-3">
        <div className="mx-auto max-w-2xl">
          <div className="flex items-center gap-3 rounded-xl border border-warm-soft bg-warm-soft/30 px-4 py-3">
            <button className="text-ink-muted hover:text-ink transition-colors">
              <Upload size={18} />
            </button>
            <input
              type="text"
              placeholder={demoComplete ? '上传图片或输入翻译需求…' : '演示进行中，请稍等…'}
              disabled={!demoComplete}
              className="flex-1 bg-transparent text-sm text-ink placeholder:text-ink-muted/50 focus:outline-none disabled:cursor-not-allowed"
            />
            <button
              disabled={!demoComplete}
              className="h-8 w-8 rounded-lg bg-agent flex items-center justify-center text-white disabled:opacity-40 hover:bg-agent-deep transition-colors"
            >
              <Send size={14} />
            </button>
          </div>
          <p className="text-center text-[10px] text-ink-muted mt-2">
            这是一个演示页面 · 注册后即可真正使用小译处理您的商品图
          </p>
        </div>
      </div>
    </div>
  )
}
