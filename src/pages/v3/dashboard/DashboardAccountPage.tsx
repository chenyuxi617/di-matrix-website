import { type FormEvent, useState } from 'react'
import { MOCK_USER } from './DashboardLayout'
import {
  AlertTriangle,
  Building2,
  Camera,
  Check,
  Eye,
  EyeOff,
  Globe,
  KeyRound,
  Mail,
  Save,
  ShieldCheck,
  User,
} from 'lucide-react'

const inputCls =
  'h-10 w-full rounded-xl border border-warm-soft bg-white px-3.5 text-sm text-ink outline-none transition-all placeholder:text-ink-muted/40 focus:border-agent/40 focus:ring-2 focus:ring-agent/10'

const fieldLabelCls = 'mb-1.5 block text-xs font-semibold text-ink'

function SectionHeader({ title, desc }: { title: string; desc: string }) {
  return (
    <div>
      <h2 className="text-sm font-bold text-ink">{title}</h2>
      <p className="mt-0.5 text-xs text-ink-muted">{desc}</p>
    </div>
  )
}

export default function DashboardAccountPage() {
  const [name, setName] = useState(MOCK_USER.name)
  const [username, setUsername] = useState(MOCK_USER.username)
  const [company, setCompany] = useState(MOCK_USER.company)
  const [region, setRegion] = useState('日韩')
  const [language, setLanguage] = useState('简体中文')
  const [saved, setSaved] = useState(false)

  const [oldPwd, setOldPwd] = useState('')
  const [newPwd, setNewPwd] = useState('')
  const [confirmPwd, setConfirmPwd] = useState('')
  const [showOld, setShowOld] = useState(false)
  const [showNew, setShowNew] = useState(false)
  const [pwdSaved, setPwdSaved] = useState(false)

  const handleSaveProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSaved(true)
    window.setTimeout(() => setSaved(false), 2200)
  }

  const handleChangePwd = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setPwdSaved(true)
    setOldPwd('')
    setNewPwd('')
    setConfirmPwd('')
    window.setTimeout(() => setPwdSaved(false), 2200)
  }

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-xl font-display font-bold text-ink">账户设置</h1>
        <p className="mt-0.5 text-sm text-ink-muted">管理个人资料、企业信息和账户安全</p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.75fr_1.25fr]">
        <aside className="space-y-6">
          <section className="rounded-3xl border border-warm-soft bg-white p-6 shadow-sm">
            <div className="flex flex-col items-center text-center">
              <div className="relative">
                <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-agent/10 text-3xl font-bold text-agent">
                  {name[0]}
                </div>
                <button
                  className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border border-warm-soft bg-white text-ink-muted shadow-sm transition-colors hover:text-agent"
                  aria-label="更换头像"
                >
                  <Camera size={14} />
                </button>
              </div>
              <h2 className="mt-4 text-base font-bold text-ink">{name}</h2>
              <p className="mt-1 text-xs text-ink-muted">{MOCK_USER.email}</p>
              <span className="mt-4 max-w-full truncate rounded-full bg-agent/10 px-3 py-1 text-[11px] font-bold text-agent">
                {company}
              </span>
            </div>
          </section>

          <section className="rounded-3xl border border-warm-soft bg-white p-6 shadow-sm">
            <SectionHeader title="安全状态" desc="当前账户保护状态" />
            <div className="mt-5 space-y-3">
              {[
                { label: '登录密码', value: '已设置' },
                { label: '邮箱验证', value: '已验证' },
                { label: '最近登录', value: '今天 10:24' },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between rounded-2xl bg-[#F8FAFC] px-4 py-3">
                  <span className="text-xs text-ink-muted">{item.label}</span>
                  <span className="text-xs font-semibold text-ink">{item.value}</span>
                </div>
              ))}
            </div>
          </section>
        </aside>

        <main className="space-y-6">
          <section className="rounded-3xl border border-warm-soft bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-warm-soft px-6 py-4">
              <SectionHeader title="基本信息" desc="用于账户展示、任务通知和默认业务区域" />
              <User size={16} className="text-agent" />
            </div>

            <form onSubmit={handleSaveProfile} className="p-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className={fieldLabelCls}>姓名</label>
                  <div className="relative">
                    <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted/50" />
                    <input value={name} onChange={(event) => setName(event.target.value)} className={`${inputCls} pl-9`} />
                  </div>
                </div>
                <div>
                  <label className={fieldLabelCls}>用户名</label>
                  <div className="relative">
                    <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted/50" />
                    <input value={username} onChange={(event) => setUsername(event.target.value)} className={`${inputCls} pl-9`} />
                  </div>
                </div>
                <div>
                  <label className={fieldLabelCls}>工作邮箱</label>
                  <div className="relative">
                    <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted/50" />
                    <input value={MOCK_USER.email} readOnly className={`${inputCls} cursor-not-allowed bg-[#F8FAFC] pl-9 text-ink-muted`} />
                  </div>
                </div>
                <div>
                  <label className={fieldLabelCls}>企业名称</label>
                  <div className="relative">
                    <Building2 size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted/50" />
                    <input value={company} onChange={(event) => setCompany(event.target.value)} className={`${inputCls} pl-9`} />
                  </div>
                </div>
                <div>
                  <label className={fieldLabelCls}>主要出海区域</label>
                  <div className="relative">
                    <Globe size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted/50" />
                    <select value={region} onChange={(event) => setRegion(event.target.value)} className={`${inputCls} appearance-none pl-9`}>
                      {['日韩', '东南亚', '北美', '欧洲', '中东'].map((item) => (
                        <option key={item}>{item}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className={fieldLabelCls}>界面语言</label>
                  <select value={language} onChange={(event) => setLanguage(event.target.value)} className={`${inputCls} appearance-none`}>
                    {['简体中文', 'English', '日本語'].map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="submit"
                  className={`inline-flex h-10 items-center gap-2 rounded-xl px-5 text-sm font-semibold text-white transition-all ${
                    saved ? 'bg-emerald-500' : 'bg-agent hover:bg-agent-deep'
                  }`}
                >
                  {saved ? <Check size={14} /> : <Save size={14} />}
                  {saved ? '已保存' : '保存修改'}
                </button>
              </div>
            </form>
          </section>

          <section className="rounded-3xl border border-warm-soft bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-warm-soft px-6 py-4">
              <SectionHeader title="安全设置" desc="定期更新密码，保护企业数据与任务记录" />
              <ShieldCheck size={16} className="text-agent" />
            </div>

            <form onSubmit={handleChangePwd} className="p-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="md:col-span-2">
                  <label className={fieldLabelCls}>当前密码</label>
                  <div className="relative">
                    <KeyRound size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted/50" />
                    <input
                      type={showOld ? 'text' : 'password'}
                      value={oldPwd}
                      onChange={(event) => setOldPwd(event.target.value)}
                      placeholder="输入当前密码"
                      className={`${inputCls} px-9`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowOld(!showOld)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted/50 hover:text-ink"
                      aria-label="显示或隐藏当前密码"
                    >
                      {showOld ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className={fieldLabelCls}>新密码</label>
                  <div className="relative">
                    <input
                      type={showNew ? 'text' : 'password'}
                      value={newPwd}
                      onChange={(event) => setNewPwd(event.target.value)}
                      placeholder="至少 8 位"
                      className={`${inputCls} pr-10`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowNew(!showNew)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted/50 hover:text-ink"
                      aria-label="显示或隐藏新密码"
                    >
                      {showNew ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className={fieldLabelCls}>确认新密码</label>
                  <input
                    type="password"
                    value={confirmPwd}
                    onChange={(event) => setConfirmPwd(event.target.value)}
                    placeholder="再次输入新密码"
                    className={inputCls}
                  />
                </div>
              </div>

              {confirmPwd && newPwd !== confirmPwd && (
                <p className="mt-3 text-xs font-semibold text-red-500">两次输入的密码不一致</p>
              )}

              <div className="mt-6 flex justify-end">
                <button
                  type="submit"
                  disabled={!oldPwd || !newPwd || newPwd !== confirmPwd}
                  className={`inline-flex h-10 items-center gap-2 rounded-xl px-5 text-sm font-semibold text-white transition-all disabled:cursor-not-allowed disabled:opacity-40 ${
                    pwdSaved ? 'bg-emerald-500' : 'bg-ink hover:bg-ink-soft'
                  }`}
                >
                  {pwdSaved ? <Check size={14} /> : <KeyRound size={14} />}
                  {pwdSaved ? '修改成功' : '修改密码'}
                </button>
              </div>
            </form>
          </section>

          <section className="rounded-3xl border border-red-100 bg-white p-6 shadow-sm">
            <div className="flex items-start gap-3">
              <AlertTriangle size={17} className="mt-0.5 shrink-0 text-red-500" />
              <div className="min-w-0 flex-1">
                <h2 className="text-sm font-bold text-red-600">危险操作</h2>
                <p className="mt-1 text-xs leading-5 text-ink-muted">
                  注销账户会永久删除任务历史、工作室记忆、知识库关联和剩余积分。该操作不可恢复。
                </p>
                <button className="mt-4 h-9 rounded-xl border border-red-200 px-4 text-xs font-semibold text-red-500 transition-colors hover:bg-red-50">
                  注销账户
                </button>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
