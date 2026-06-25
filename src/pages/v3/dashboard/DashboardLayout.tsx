import { Link, NavLink, Outlet } from 'react-router-dom'
import { BarChart3, CreditCard, LayoutDashboard, LogOut, Settings } from 'lucide-react'

const NAV_ITEMS = [
  { to: '/dashboard', label: '总览', icon: LayoutDashboard, end: true },
  { to: '/dashboard/usage', label: '用量统计', icon: BarChart3 },
  { to: '/dashboard/billing', label: '费用与账单', icon: CreditCard },
  { to: '/dashboard/account', label: '账户设置', icon: Settings },
]

export const MOCK_USER = {
  name: '陈宇希',
  username: 'chenyuxi',
  email: 'chenyx@acme.com',
  company: '上海鼎茂信息技术有限公司',
  workspace: 'ACME 出海工作室',
  role: '管理员',
  plan: 'trial' as 'trial' | 'lite' | 'pro' | 'enterprise',
  trialDaysLeft: 11,
  creditsTotal: 3000,
  creditsUsed: 847,
  creditsPercent: 28,
}

export default function DashboardLayout() {
  const planLabel = {
    trial: 'Teams',
    lite: 'Lite',
    pro: 'Pro',
    enterprise: 'Enterprise',
  }[MOCK_USER.plan]

  return (
    <div className="flex min-h-screen bg-[#F6F7F9]">
      <aside className="sticky top-0 flex h-screen w-[248px] shrink-0 flex-col border-r border-white/10 bg-[#10151F] text-white">
        <div className="border-b border-white/10 px-5 py-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-agent">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M2 10L6 2L10 10H8.5L6 5.5L3.5 10H2Z" fill="white" />
              </svg>
            </div>
            <span className="text-sm font-bold text-white">di-matrix</span>
            <span className="ml-auto rounded-full bg-emerald-400/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
              Live
            </span>
          </Link>
        </div>

        <div className="px-4 py-4">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-ink">
              {MOCK_USER.name[0]}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex min-w-0 items-center gap-1.5">
                  <p className="truncate text-sm font-semibold text-white">{MOCK_USER.name}</p>
                  <span className="shrink-0 rounded-md bg-emerald-400/10 px-1.5 py-0.5 text-[10px] font-bold text-emerald-300">
                    {planLabel}
                  </span>
                  <span className="shrink-0 rounded-md border border-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-white/55">
                    {MOCK_USER.role}
                  </span>
                </div>
                <p className="mt-1 truncate text-[11px] text-white/45">{MOCK_USER.company} · {MOCK_USER.username}</p>
                <p className="mt-0.5 truncate text-[10px] text-white/35">{MOCK_USER.email}</p>
              </div>
              <button className="mt-1 text-white/35 transition-colors hover:text-white" aria-label="退出登录">
                <LogOut size={14} />
              </button>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-2">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all ${
                  isActive
                    ? 'bg-white text-ink font-semibold shadow-sm'
                    : 'text-white/58 hover:bg-white/8 hover:text-white'
                }`
              }
            >
              <Icon size={15} />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="min-w-0 flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  )
}
