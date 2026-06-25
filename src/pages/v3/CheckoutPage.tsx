import { useState } from 'react'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Shield, ChevronRight, RefreshCw, PartyPopper, Check, Lock } from 'lucide-react'

const PLANS = {
  lite: {
    name: '轻量版',
    price: 99,
    cycle: '月',
    color: '#059669',
    features: [
      '1 个数字员工工位',
      '每月 10,000 积分',
      '2 个并行任务',
      '基础电商对接（Shopify / Amazon）',
      '社群支持',
    ],
  },
  pro: {
    name: '专业版',
    price: 599,
    cycle: '月',
    color: '#5B5BD6',
    features: [
      '5 个数字员工工位',
      '每月 40,000 积分',
      '5 个并行任务',
      '优先算力队列',
      '电商对接 + 工作流编排',
      '新数字员工上线优先体验资格',
      '专属客户成功经理',
    ],
  },
  topup: {
    name: '积分加量包',
    price: 99,
    cycle: '次',
    color: '#D97706',
    features: [
      '一次性充值 5,000 积分',
      '永久有效（不过期）',
      '立即到账，实时使用',
    ],
  },
}

type PayMethod = 'wechat' | 'alipay' | 'card'

const PAY_METHODS = [
  { id: 'wechat' as PayMethod, label: '微信支付', icon: '💚', desc: '推荐 · 扫码即付' },
  { id: 'alipay' as PayMethod, label: '支付宝', icon: '💙', desc: '实名认证账号' },
  { id: 'card' as PayMethod, label: '银行卡', icon: '💳', desc: 'Visa / MasterCard / 银联' },
]

type CheckoutStep = 'review' | 'pay' | 'success'

export default function CheckoutPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const planKey = (params.get('plan') ?? 'pro') as keyof typeof PLANS
  const plan = PLANS[planKey] ?? PLANS.pro

  const [step, setStep] = useState<CheckoutStep>('review')
  const [payMethod, setPayMethod] = useState<PayMethod>('wechat')
  const [promo, setPromo] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)
  const [promoError, setPromoError] = useState('')
  const [paying, setPaying] = useState(false)

  const discount = promoApplied ? Math.round(plan.price * 0.1) : 0
  const finalPrice = plan.price - discount

  const handleApplyPromo = () => {
    if (promo.toUpperCase() === 'DI10') {
      setPromoApplied(true)
      setPromoError('')
    } else {
      setPromoError('优惠码无效或已过期')
      setPromoApplied(false)
    }
  }

  const handlePay = async () => {
    setPaying(true)
    await new Promise(r => setTimeout(r, 1500))
    setPaying(false)
    setStep('success')
  }

  return (
    <div className="min-h-screen bg-warm flex flex-col">
      {/* 顶部导航 */}
      <header className="bg-white border-b border-warm-soft px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-[22px] h-[22px] rounded-[4px] bg-agent flex items-center justify-center">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 10L6 2L10 10H8.5L6 5.5L3.5 10H2Z" fill="white" />
              </svg>
            </div>
            <span className="text-[14px] font-bold text-ink">di-matrix</span>
          </Link>
          {/* 步骤指示器 */}
          <div className="flex items-center gap-2 text-xs">
            {(['review', 'pay', 'success'] as const).map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                {i > 0 && <ChevronRight size={12} className="text-ink-muted/40" />}
                <span className={`flex items-center gap-1 font-semibold transition-colors ${
                  step === s ? 'text-agent' : s === 'success' && step === 'success' ? 'text-emerald-500' : 'text-ink-muted/40'
                }`}>
                  <span className={`h-5 w-5 rounded-full flex items-center justify-center text-[10px] ${
                    step === s ? 'bg-agent text-white' : 'bg-warm-soft text-ink-muted'
                  }`}>{i + 1}</span>
                  {s === 'review' ? '确认订单' : s === 'pay' ? '付款' : '完成'}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1.5 text-xs text-ink-muted">
            <Lock size={11} /> <span>SSL 安全支付</span>
          </div>
        </div>
      </header>

      <div className="flex-1 py-12 px-6">
        <div className="max-w-5xl mx-auto">

          {/* ─── Step 1: 确认订单 ─── */}
          {step === 'review' && (
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              {/* 左：套餐详情 */}
              <div className="lg:col-span-3 space-y-5">
                <h2 className="text-xl font-display font-bold text-ink">确认订单</h2>

                {/* 套餐卡片 */}
                <div className="bg-white rounded-2xl border-2 border-agent p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className="text-xs font-mono font-bold tracking-widest text-ink-muted uppercase">{plan.name}</span>
                      <div className="flex items-baseline gap-1 mt-1">
                        <span className="text-3xl font-display font-bold text-ink">¥{plan.price}</span>
                        <span className="text-sm text-ink-muted">/{plan.cycle}</span>
                      </div>
                    </div>
                    <span className="h-8 w-8 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${plan.color}15` }}>
                      <CheckCircle2 size={16} style={{ color: plan.color }} />
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {plan.features.map(f => (
                      <li key={f} className="flex items-start gap-2 text-sm text-ink-soft">
                        <CheckCircle2 size={14} className="shrink-0 mt-0.5" style={{ color: plan.color }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 优惠码 */}
                <div className="bg-white rounded-2xl border border-warm-soft p-5">
                  <label className="block text-xs font-semibold text-ink mb-2">优惠码</label>
                  <div className="flex gap-2">
                    <input value={promo} onChange={e => { setPromo(e.target.value.toUpperCase()); setPromoError(''); setPromoApplied(false) }}
                      placeholder="输入优惠码（试试 DI10）"
                      className="flex-1 h-10 rounded-lg border border-warm-soft bg-white px-3 text-sm text-ink placeholder:text-ink-muted/40 focus:border-agent/40 focus:ring-1 focus:ring-agent/20 focus:outline-none transition-all" />
                    <button onClick={handleApplyPromo}
                      className="h-10 px-4 rounded-lg bg-warm-soft text-sm font-semibold text-ink hover:bg-warm-muted transition-colors">
                      使用
                    </button>
                  </div>
                  {promoApplied && <p className="mt-1.5 text-xs text-emerald-600 flex items-center gap-1"><Check size={11} /> 已享受 9折 优惠</p>}
                  {promoError && <p className="mt-1.5 text-xs text-red-500">{promoError}</p>}
                </div>

                <button onClick={() => setStep('pay')}
                  className="w-full h-12 rounded-xl bg-agent text-white text-sm font-bold flex items-center justify-center gap-2 hover:bg-agent-deep transition-colors">
                  继续付款 <ArrowRight size={15} />
                </button>
              </div>

              {/* 右：订单摘要 */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl border border-warm-soft p-5 sticky top-6">
                  <h3 className="text-sm font-bold text-ink mb-4">订单摘要</h3>
                  <div className="space-y-2.5 text-sm pb-4 border-b border-warm-soft mb-4">
                    <div className="flex justify-between">
                      <span className="text-ink-muted">{plan.name}</span>
                      <span className="text-ink">¥{plan.price}</span>
                    </div>
                    {promoApplied && (
                      <div className="flex justify-between text-emerald-600">
                        <span>优惠码折扣 (9折)</span>
                        <span>-¥{discount}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex justify-between text-base font-bold text-ink mb-4">
                    <span>合计</span>
                    <span>¥{finalPrice}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-ink-muted">
                    <Shield size={10} />
                    <span>支付安全加密 · 随时可取消订阅</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ─── Step 2: 付款 ─── */}
          {step === 'pay' && (
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              <div className="lg:col-span-3 space-y-5">
                <h2 className="text-xl font-display font-bold text-ink">选择付款方式</h2>

                <div className="space-y-2.5">
                  {PAY_METHODS.map(m => (
                    <label key={m.id}
                      className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        payMethod === m.id ? 'border-agent bg-agent/4' : 'border-warm-soft bg-white hover:border-agent/30'
                      }`}>
                      <input type="radio" name="pay" value={m.id} checked={payMethod === m.id}
                        onChange={() => setPayMethod(m.id)} className="accent-agent" />
                      <span className="text-2xl">{m.icon}</span>
                      <div>
                        <p className="text-sm font-semibold text-ink">{m.label}</p>
                        <p className="text-xs text-ink-muted">{m.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>

                {/* 微信/支付宝：模拟二维码 */}
                {(payMethod === 'wechat' || payMethod === 'alipay') && (
                  <div className="bg-white rounded-2xl border border-warm-soft p-6 text-center">
                    <p className="text-xs text-ink-muted mb-4">
                      使用{payMethod === 'wechat' ? '微信' : '支付宝'} 扫描下方二维码完成支付
                    </p>
                    <div className="inline-flex items-center justify-center h-36 w-36 rounded-2xl bg-warm-soft/60 mx-auto mb-3">
                      <div className="grid grid-cols-6 gap-0.5 opacity-30">
                        {Array.from({ length: 36 }).map((_, i) => (
                          <div key={i} className={`h-3 w-3 rounded-[1px] ${Math.random() > 0.4 ? 'bg-ink' : 'bg-transparent'}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-ink-muted">二维码有效期 5 分钟</p>
                  </div>
                )}

                {/* 银行卡：模拟表单 */}
                {payMethod === 'card' && (
                  <div className="bg-white rounded-2xl border border-warm-soft p-5 space-y-3">
                    <div>
                      <label className="block text-xs font-semibold text-ink mb-1.5">卡号</label>
                      <input placeholder="1234 5678 9012 3456"
                        className="w-full h-10 rounded-lg border border-warm-soft bg-white px-3 text-sm text-ink placeholder:text-ink-muted/40 focus:border-agent/40 focus:ring-1 focus:ring-agent/20 focus:outline-none transition-all" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-ink mb-1.5">有效期</label>
                        <input placeholder="MM / YY"
                          className="w-full h-10 rounded-lg border border-warm-soft bg-white px-3 text-sm text-ink placeholder:text-ink-muted/40 focus:border-agent/40 focus:ring-1 focus:ring-agent/20 focus:outline-none transition-all" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-ink mb-1.5">CVV</label>
                        <input placeholder="123"
                          className="w-full h-10 rounded-lg border border-warm-soft bg-white px-3 text-sm text-ink placeholder:text-ink-muted/40 focus:border-agent/40 focus:ring-1 focus:ring-agent/20 focus:outline-none transition-all" />
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex gap-3">
                  <button onClick={() => setStep('review')}
                    className="h-12 px-5 rounded-xl border border-warm-soft text-sm font-semibold text-ink-soft hover:border-agent/30 hover:text-agent transition-colors">
                    上一步
                  </button>
                  <button onClick={handlePay} disabled={paying}
                    className="flex-1 h-12 rounded-xl bg-agent text-white text-sm font-bold flex items-center justify-center gap-2 hover:bg-agent-deep transition-colors disabled:opacity-60">
                    {paying
                      ? <><RefreshCw size={15} className="animate-spin" /> 支付处理中…</>
                      : <><Lock size={14} /> 确认支付 ¥{finalPrice}</>
                    }
                  </button>
                </div>
              </div>

              {/* 右：订单摘要 */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl border border-warm-soft p-5 sticky top-6">
                  <h3 className="text-sm font-bold text-ink mb-4">订单摘要</h3>
                  <div className="space-y-2.5 text-sm pb-4 border-b border-warm-soft mb-4">
                    <div className="flex justify-between">
                      <span className="text-ink-muted">{plan.name}</span>
                      <span className="text-ink">¥{plan.price}</span>
                    </div>
                    {promoApplied && (
                      <div className="flex justify-between text-emerald-600">
                        <span>优惠折扣</span>
                        <span>-¥{discount}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex justify-between text-base font-bold text-ink mb-4">
                    <span>合计</span>
                    <span>¥{finalPrice}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-ink-muted">
                    <Shield size={10} />
                    <span>TLS 1.3 · AES-256 加密传输</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ─── Step 3: 支付成功 ─── */}
          {step === 'success' && (
            <div className="max-w-lg mx-auto text-center space-y-6 py-12">
              <div className="flex justify-center">
                <div className="h-24 w-24 rounded-full bg-emerald-50 border-2 border-emerald-200 flex items-center justify-center">
                  <PartyPopper size={40} className="text-emerald-500" />
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-display font-bold text-ink">支付成功！</h2>
                <p className="mt-2 text-sm text-ink-muted">
                  你已成功订阅 <strong className="text-ink">{plan.name}</strong>，每日积分已刷新，随时可以开始工作。
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-warm-soft p-5 text-left space-y-2.5">
                <div className="flex justify-between text-sm">
                  <span className="text-ink-muted">套餐</span>
                  <span className="font-semibold text-ink">{plan.name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-ink-muted">金额</span>
                  <span className="font-semibold text-ink">¥{finalPrice}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-ink-muted">支付方式</span>
                  <span className="font-semibold text-ink">{PAY_METHODS.find(m => m.id === payMethod)?.label}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-ink-muted">订单编号</span>
                  <span className="font-mono text-xs text-ink-muted">ORD-{Date.now().toString().slice(-8)}</span>
                </div>
              </div>
              <div className="flex gap-3">
                <Link to="/dashboard"
                  className="flex-1 h-12 rounded-xl bg-agent text-white text-sm font-bold flex items-center justify-center gap-2 hover:bg-agent-deep transition-colors">
                  进入工作台 <ArrowRight size={15} />
                </Link>
                <Link to="/dashboard/billing"
                  className="flex-1 h-12 rounded-xl border border-warm-soft text-sm font-semibold text-ink-soft hover:border-agent/30 hover:text-agent transition-colors flex items-center justify-center">
                  查看账单
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
