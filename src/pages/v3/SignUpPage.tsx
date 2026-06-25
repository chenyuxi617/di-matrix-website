import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  Building2,
  Eye,
  EyeOff,
  Shield,
  Mail,
  RefreshCw,
  PartyPopper,
} from 'lucide-react'

const COMPANY_SIZES = ['1-9 人', '10-50 人', '51-200 人', '201-1000 人', '1000+ 人']
const REGIONS = ['东南亚(SEA)', '日韩(JPK)', '北美(NA)', '欧洲(EU)', '中东(MENA)', '拉美(LATAM)']

type AuthMode = 'signup' | 'login'
type SignupStep = 'info' | 'verify' | 'done'

export default function SignUpPage() {
  const navigate = useNavigate()
  const [mode, setMode] = useState<AuthMode>('signup')
  const [step, setStep] = useState<SignupStep>('info')

  // Step 1
  const [email, setEmail] = useState('')
  const [workspace, setWorkspace] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [companySize, setCompanySize] = useState('')
  const [region, setRegion] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [sending, setSending] = useState(false)

  // Step 2 – 验证码
  const [code, setCode] = useState(['', '', '', '', '', ''])
  const codeRefs = useRef<(HTMLInputElement | null)[]>([])
  const [countdown, setCountdown] = useState(0)
  const [verifying, setVerifying] = useState(false)
  const [codeError, setCodeError] = useState('')

  // 登录
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [showLoginPassword, setShowLoginPassword] = useState(false)

  /* 倒计时 */
  useEffect(() => {
    if (countdown <= 0) return
    const t = setTimeout(() => setCountdown(c => c - 1), 1000)
    return () => clearTimeout(t)
  }, [countdown])

  /* 验证码输入 – 自动跳格 */
  const handleCodeInput = (idx: number, val: string) => {
    if (!/^[0-9]?$/.test(val)) return
    const next = [...code]
    next[idx] = val
    setCode(next)
    setCodeError('')
    if (val && idx < 5) codeRefs.current[idx + 1]?.focus()
  }
  const handleCodeKeyDown = (idx: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !code[idx] && idx > 0) codeRefs.current[idx - 1]?.focus()
  }
  const handleCodePaste = (e: React.ClipboardEvent) => {
    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (text.length === 6) {
      setCode(text.split(''))
      codeRefs.current[5]?.focus()
    }
    e.preventDefault()
  }

  /* 发送验证码 */
  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    await new Promise(r => setTimeout(r, 800))
    setSending(false)
    setCountdown(60)
    setStep('verify')
    setTimeout(() => codeRefs.current[0]?.focus(), 100)
  }

  /* 重新发送 */
  const handleResend = async () => {
    setCountdown(60)
    setCode(['', '', '', '', '', ''])
    setCodeError('')
    await new Promise(r => setTimeout(r, 300))
    codeRefs.current[0]?.focus()
  }

  /* 验证 */
  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault()
    const fullCode = code.join('')
    if (fullCode.length < 6) { setCodeError('请输入完整的 6 位验证码'); return }
    setVerifying(true)
    await new Promise(r => setTimeout(r, 1000))
    setVerifying(false)
    // Mock: 任何 6 位数字均通过
    setStep('done')
  }

  /* 登录 */
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    navigate('/dashboard')
  }

  const inputCls = 'w-full h-11 rounded-lg border border-warm-soft bg-white px-4 text-sm text-ink placeholder:text-ink-muted/40 focus:border-agent/30 focus:ring-1 focus:ring-agent/20 focus:outline-none transition-all'

  return (
    <div className="w-full">
      <section className="min-h-[calc(100vh-68px)] flex">
        <div className="grid grid-cols-1 lg:grid-cols-2 w-full">

          {/* ═══ 左侧品牌区 ═══ */}
          <div className="hidden lg:flex flex-col justify-between bg-dark p-10 xl:p-14">
            <div>
              <div className="flex items-center gap-2 mb-12">
                <div className="w-[26px] h-[26px] rounded-[5px] bg-agent flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 12 12" fill="none"><path d="M2 10L6 2L10 10H8.5L6 5.5L3.5 10H2Z" fill="white" /></svg>
                </div>
                <span className="text-[16px] font-bold text-white">di-matrix</span>
                <span className="text-[12px] font-medium text-agent">.ai</span>
              </div>
              <h1 className="text-3xl xl:text-4xl font-display font-bold text-white leading-snug mb-4">
                让数字员工，<br /><span className="text-agent italic">为你上岗。</span>
              </h1>
              <p className="text-sm text-white/50 leading-relaxed max-w-sm">
                di-matrix 是面向出海企业的 AI 数字员工平台，帮你用 5 分钟完成原本 5 小时的工作。
              </p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-gradient-to-r from-agent/40 to-transparent" />
                <span className="text-[11px] font-semibold text-agent/80 tracking-wide">14 天免费试用包含</span>
                <div className="h-px flex-1 bg-gradient-to-l from-agent/40 to-transparent" />
              </div>
              {['3 个数字员工工位', '每日 500 积分（约 50 张图片翻译）', '全功能开放，无需信用卡'].map(item => (
                <div key={item} className="flex items-center gap-2.5">
                  <CheckCircle2 size={14} className="text-hk shrink-0" />
                  <span className="text-sm text-white/70">{item}</span>
                </div>
              ))}
            </div>
            <div className="space-y-5">
              <div className="border-t border-dark-line pt-5 flex items-center gap-3">
                <Building2 size={14} className="text-amber-400/70 shrink-0" />
                <span className="text-sm text-white/60">需要更多工位或私有部署？</span>
                <Link to="/contact?intent=enterprise" className="text-sm text-amber-400 font-semibold hover:text-amber-300 transition-colors inline-flex items-center gap-1">
                  联系销售 <ArrowRight size={12} />
                </Link>
              </div>
              <div className="flex items-center gap-4 text-[10px] text-white/30">
                <span className="inline-flex items-center gap-1"><Shield size={10} /> PDPO · GDPR</span>
                <span>TLS 1.3 · AES-256</span>
              </div>
            </div>
          </div>

          {/* ═══ 右侧表单区 ═══ */}
          <div className="flex items-start justify-center py-12 px-6 md:py-16 md:px-10">
            <div className="w-full max-w-[440px]">

              {/* 移动端 Logo */}
              <div className="flex items-center gap-2 mb-8 lg:hidden">
                <div className="w-[22px] h-[22px] rounded-[4px] bg-agent flex items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 10L6 2L10 10H8.5L6 5.5L3.5 10H2Z" fill="white" /></svg>
                </div>
                <span className="text-[15px] font-bold text-ink">di-matrix</span>
                <span className="text-[11px] font-medium text-agent">.ai</span>
              </div>

              {/* 模式切换（仅在非验证/完成步骤显示） */}
              {step === 'info' && (
                <div className="flex rounded-lg bg-warm-soft/50 p-1 mb-8">
                  {(['signup', 'login'] as const).map(m => (
                    <button key={m} onClick={() => setMode(m)}
                      className={`flex-1 py-2 rounded-md text-sm font-semibold transition-all ${
                        mode === m ? 'bg-white text-ink shadow-sm' : 'text-ink-muted hover:text-ink'
                      }`}>
                      {m === 'signup' ? '注册' : '登录'}
                    </button>
                  ))}
                </div>
              )}

              {/* ───── 注册：Step 1 信息收集 ───── */}
              {mode === 'signup' && step === 'info' && (
                <form onSubmit={handleSendCode} className="space-y-5">
                  <div>
                    <h2 className="text-xl font-display font-bold text-ink">开始 14 天免费试用</h2>
                    <p className="mt-1 text-sm text-ink-muted">不需要信用卡 · 不需要预约销售</p>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink mb-1.5">工作邮箱 *</label>
                    <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
                      placeholder="you@yourcompany.com" className={inputCls} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink mb-1.5">工作区名称 *</label>
                    <input type="text" required value={workspace} onChange={e => setWorkspace(e.target.value)}
                      placeholder="e.g. acme-global" className={inputCls} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink mb-1.5">密码 *</label>
                    <div className="relative">
                      <input type={showPassword ? 'text' : 'password'} required value={password}
                        onChange={e => setPassword(e.target.value)} placeholder="至少 8 位字符"
                        className={`${inputCls} pr-10`} />
                      <button type="button" onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted/50 hover:text-ink transition-colors">
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-ink mb-1.5">公司规模</label>
                      <select value={companySize} onChange={e => setCompanySize(e.target.value)}
                        className={`${inputCls} appearance-none`}>
                        <option value="">请选择</option>
                        {COMPANY_SIZES.map(s => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-ink mb-1.5">出海地区</label>
                      <select value={region} onChange={e => setRegion(e.target.value)}
                        className={`${inputCls} appearance-none`}>
                        <option value="">请选择</option>
                        {REGIONS.map(r => <option key={r}>{r}</option>)}
                      </select>
                    </div>
                  </div>
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-warm-soft text-agent focus:ring-agent/20" />
                    <span className="text-xs text-ink-soft leading-relaxed">
                      我同意 <span className="text-agent font-medium">服务条款</span> 和 <span className="text-agent font-medium">隐私政策</span>
                    </span>
                  </label>
                  <button type="submit" disabled={!agreed || !email || !workspace || !password || sending}
                    className="w-full h-12 rounded-xl bg-agent text-white text-sm font-bold flex items-center justify-center gap-2 hover:bg-agent-deep transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
                    {sending ? <><RefreshCw size={15} className="animate-spin" /> 发送验证码中…</> : <>创建账户 <ArrowRight size={15} /></>}
                  </button>
                </form>
              )}

              {/* ───── 注册：Step 2 验证码 ───── */}
              {mode === 'signup' && step === 'verify' && (
                <form onSubmit={handleVerify} className="space-y-6">
                  <div>
                    <h2 className="text-xl font-display font-bold text-ink">验证你的邮箱</h2>
                    <p className="mt-1.5 text-sm text-ink-muted">
                      验证码已发送至 <span className="font-semibold text-ink">{email}</span>
                    </p>
                  </div>

                  {/* 6 位验证码输入 */}
                  <div>
                    <label className="block text-xs font-semibold text-ink mb-3">输入 6 位验证码</label>
                    <div className="flex gap-2.5" onPaste={handleCodePaste}>
                      {code.map((digit, idx) => (
                        <input key={idx}
                          ref={el => { codeRefs.current[idx] = el }}
                          type="text" inputMode="numeric" maxLength={1} value={digit}
                          onChange={e => handleCodeInput(idx, e.target.value)}
                          onKeyDown={e => handleCodeKeyDown(idx, e)}
                          className={`w-12 h-14 text-center text-xl font-bold rounded-xl border-2 outline-none transition-all ${
                            codeError ? 'border-red-400 bg-red-50' :
                            digit ? 'border-agent bg-agent/5 text-agent' :
                            'border-warm-soft bg-white text-ink focus:border-agent/50 focus:bg-agent/3'
                          }`}
                        />
                      ))}
                    </div>
                    {codeError && <p className="mt-2 text-xs text-red-500">{codeError}</p>}
                  </div>

                  {/* 重新发送 */}
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-ink-muted">没收到？</span>
                    {countdown > 0 ? (
                      <span className="text-ink-muted">{countdown}s 后可重新发送</span>
                    ) : (
                      <button type="button" onClick={handleResend}
                        className="text-agent font-semibold hover:text-agent-deep transition-colors inline-flex items-center gap-1">
                        <RefreshCw size={12} /> 重新发送
                      </button>
                    )}
                  </div>

                  <button type="submit" disabled={code.join('').length < 6 || verifying}
                    className="w-full h-12 rounded-xl bg-agent text-white text-sm font-bold flex items-center justify-center gap-2 hover:bg-agent-deep transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
                    {verifying ? <><RefreshCw size={15} className="animate-spin" /> 验证中…</> : <>验证并完成注册 <ArrowRight size={15} /></>}
                  </button>

                  <button type="button" onClick={() => setStep('info')}
                    className="w-full text-center text-xs text-ink-muted hover:text-ink transition-colors">
                    ← 修改邮箱
                  </button>
                </form>
              )}

              {/* ───── 注册：Step 3 完成 ───── */}
              {mode === 'signup' && step === 'done' && (
                <div className="text-center space-y-6 py-6">
                  <div className="flex justify-center">
                    <div className="h-20 w-20 rounded-full bg-emerald-50 border-2 border-emerald-200 flex items-center justify-center">
                      <PartyPopper size={36} className="text-emerald-500" />
                    </div>
                  </div>
                  <div>
                    <h2 className="text-2xl font-display font-bold text-ink">注册成功！</h2>
                    <p className="mt-2 text-sm text-ink-muted">
                      欢迎加入 di-matrix，<span className="font-semibold text-ink">{workspace}</span> 工作区已准备就绪。
                    </p>
                    <p className="mt-1 text-xs text-ink-muted">你的 14 天免费试用已开始 · 今日剩余积分：500</p>
                  </div>
                  <div className="space-y-3">
                    <button onClick={() => navigate('/dashboard')}
                      className="w-full h-12 rounded-xl bg-agent text-white text-sm font-bold flex items-center justify-center gap-2 hover:bg-agent-deep transition-colors">
                      进入工作台 <ArrowRight size={15} />
                    </button>
                    <Link to="/studios"
                      className="w-full h-10 rounded-xl border border-warm-soft text-sm font-semibold text-ink-soft hover:border-agent/30 hover:text-agent transition-colors flex items-center justify-center gap-1.5">
                      浏览工作室
                    </Link>
                  </div>
                </div>
              )}

              {/* ───── 登录表单 ───── */}
              {mode === 'login' && (
                <form onSubmit={handleLogin} className="space-y-5">
                  <div>
                    <h2 className="text-xl font-display font-bold text-ink">欢迎回来</h2>
                    <p className="mt-1 text-sm text-ink-muted">登录你的工作区</p>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink mb-1.5">工作邮箱</label>
                    <input type="email" required value={loginEmail} onChange={e => setLoginEmail(e.target.value)}
                      placeholder="you@yourcompany.com" className={inputCls} />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-semibold text-ink">密码</label>
                      <Link to="/signup" className="text-[11px] text-agent font-medium hover:text-agent-deep transition-colors">忘记密码？</Link>
                    </div>
                    <div className="relative">
                      <input type={showLoginPassword ? 'text' : 'password'} required value={loginPassword}
                        onChange={e => setLoginPassword(e.target.value)} placeholder="输入密码"
                        className={`${inputCls} pr-10`} />
                      <button type="button" onClick={() => setShowLoginPassword(!showLoginPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted/50 hover:text-ink transition-colors">
                        {showLoginPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>
                  <button type="submit" disabled={!loginEmail || !loginPassword}
                    className="w-full h-12 rounded-xl bg-agent text-white text-sm font-bold flex items-center justify-center gap-2 hover:bg-agent-deep transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
                    登录 <ArrowRight size={16} />
                  </button>
                </form>
              )}

              {/* 底部链接 */}
              {step !== 'done' && (
                <div className="mt-6 pt-5 border-t border-warm-soft space-y-3">
                  {mode === 'signup' ? (
                    <p className="text-center text-xs text-ink-muted">
                      已有账户？ <button onClick={() => { setMode('login'); setStep('info') }}
                        className="text-agent font-semibold hover:text-agent-deep transition-colors">登录</button>
                    </p>
                  ) : (
                    <p className="text-center text-xs text-ink-muted">
                      还没有账户？ <button onClick={() => setMode('signup')}
                        className="text-agent font-semibold hover:text-agent-deep transition-colors">免费注册</button>
                    </p>
                  )}
                  <Link to="/" className="block text-center text-xs text-ink-muted/50 hover:text-ink-muted transition-colors">← 返回首页</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
