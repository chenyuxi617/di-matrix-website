import { Link } from 'react-router-dom'
import { MOCK_USER } from './DashboardLayout'
import {
  Activity,
  ArrowRight,
  BarChart3,
  ChevronRight,
  RefreshCw,
  Sparkles,
  Zap,
} from 'lucide-react'

const RUNNING_JOBS = [
  {
    id: 'RUN-2841',
    name: '日本亚马逊商品图本地化',
    studio: '跨境商品视觉工作室',
    progress: 72,
    state: 'running',
    eta: '18 分钟',
    owner: '小景 + 小译',
    credits: 96,
  },
  {
    id: 'RUN-2838',
    name: '瑜伽垫美国站选品判断',
    studio: '亚马逊选品运营工作室',
    progress: 100,
    state: 'done',
    eta: '已完成',
    owner: '小采 + 小报',
    credits: 42,
  },
  {
    id: 'RUN-2832',
    name: '东南亚竞品价格监控日报',
    studio: '市场监控实践',
    progress: 46,
    state: 'queued',
    eta: '排队中',
    owner: '小采',
    credits: 18,
  },
]

const QUICK_ACTIONS = [
  { title: '启动视觉工作室', desc: '批量处理商品图', icon: Sparkles, to: '/chat?studio=visual', color: '#2563EB' },
  { title: '创建实践流程', desc: '把稳定打法沉淀为自动任务', icon: RefreshCw, to: '/practice', color: '#059669' },
  { title: '查看用量明细', desc: '积分、任务与账单记录', icon: BarChart3, to: '/dashboard/usage', color: '#7C3AED' },
]

const ACTIVITY_LOG = [
  {
    id: 'LOG-20260624-001',
    time: '2026-06-24 13:12',
    actor: '跨境商品视觉工作室',
    action: '任务完成',
    object: '48 张商品图场景生成',
    result: '素材包已写入工作区',
    credits: 96,
    status: '成功',
  },
  {
    id: 'LOG-20260624-002',
    time: '2026-06-24 12:47',
    actor: '知识库',
    action: '规则同步',
    object: 'Amazon JP 图片规范',
    result: '同步至视觉工作室',
    credits: 0,
    status: '已同步',
  },
  {
    id: 'LOG-20260624-003',
    time: '2026-06-24 11:35',
    actor: '选品运营工作室',
    action: '报告生成',
    object: '瑜伽垫美国站机会判断',
    result: '报告已生成',
    credits: 42,
    status: '成功',
  },
  {
    id: 'LOG-20260624-004',
    time: '2026-06-24 10:02',
    actor: '品牌记忆',
    action: '记忆写入',
    object: '本地化视觉风格偏好',
    result: '下次任务自动引用',
    credits: 0,
    status: '已记录',
  },
]

const stateLabel = {
  running: '运行中',
  done: '已完成',
  queued: '排队中',
} as const

export default function DashboardPage() {
  const { creditsTotal, creditsUsed, creditsPercent, plan, trialDaysLeft, username } = MOCK_USER

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <h1 className="text-2xl font-display font-bold text-ink">欢迎回来，{username}</h1>
        {plan === 'trial' && (
          <Link
            to="/checkout?plan=pro"
            className="inline-flex h-10 w-fit items-center gap-2 rounded-xl bg-ink px-4 text-sm font-semibold text-white transition-colors hover:bg-agent"
          >
            试用剩余 {trialDaysLeft} 天
            <ArrowRight size={14} />
          </Link>
        )}
      </div>

      <section className="mb-6 overflow-hidden rounded-3xl border border-warm-soft bg-white shadow-sm">
        <div className="grid gap-0 lg:grid-cols-[1.45fr_0.9fr]">
          <div className="relative p-6 lg:p-7">
            <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-full bg-agent/10 blur-3xl" />
            <div className="relative">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-base font-bold text-ink">积分用量</h2>
                  <p className="mt-1 text-xs text-ink-muted">本月任务累计消耗</p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-agent/8 text-agent">
                  <Zap size={18} />
                </div>
              </div>

              <div className="flex flex-wrap items-end gap-x-4 gap-y-2">
                <div className="font-display text-4xl font-extrabold text-ink">{creditsUsed.toLocaleString()}</div>
                <div className="pb-1">
                  <p className="text-xs font-semibold text-ink-muted">已用积分</p>
                  <p className="mt-0.5 text-[11px] text-ink-muted">
                    总额度 {creditsTotal.toLocaleString()} · 使用率 {creditsPercent}%
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="font-medium text-ink-muted">本月使用进度</span>
                  <span className="font-bold text-ink">{creditsPercent}%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-[#EEF2F7]">
                  <div className="h-full rounded-full bg-agent" style={{ width: `${creditsPercent}%` }} />
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-warm-soft bg-[#F8FAFC] p-6 lg:border-l lg:border-t-0 lg:p-7">
            <div className="grid h-full content-between gap-5">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-warm-soft bg-white p-4">
                  <p className="text-[11px] font-medium text-ink-muted">今日消耗</p>
                  <p className="mt-2 text-xl font-display font-extrabold text-ink">156</p>
                </div>
                <div className="rounded-2xl border border-warm-soft bg-white p-4">
                  <p className="text-[11px] font-medium text-ink-muted">剩余额度</p>
                  <p className="mt-2 text-xl font-display font-extrabold text-ink">2,153</p>
                </div>
              </div>
              <Link
                to="/dashboard/usage"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-warm-soft bg-white px-4 text-sm font-semibold text-ink transition-colors hover:border-agent/30 hover:text-agent"
              >
                查看用量明细
                <ChevronRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="mb-6 grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <section className="rounded-2xl border border-warm-soft bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-warm-soft px-5 py-4">
            <div>
              <h2 className="text-sm font-bold text-ink">运行队列</h2>
              <p className="mt-0.5 text-xs text-ink-muted">当前工作室与实践流程的处理状态</p>
            </div>
            <Link to="/dashboard/usage" className="inline-flex items-center gap-1 text-xs font-semibold text-agent hover:text-agent-deep">
              全部记录 <ChevronRight size={12} />
            </Link>
          </div>
          <div className="divide-y divide-warm-soft">
            {RUNNING_JOBS.map((job) => (
              <div key={job.id} className="px-5 py-4">
                <div className="mb-3 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="mb-1 flex items-center gap-2">
                      <span className="font-mono text-[10px] font-bold text-ink-muted">{job.id}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          job.state === 'running'
                            ? 'bg-blue-50 text-agent'
                            : job.state === 'done'
                              ? 'bg-emerald-50 text-emerald-600'
                              : 'bg-amber-50 text-amber-600'
                        }`}
                      >
                        {stateLabel[job.state as keyof typeof stateLabel]}
                      </span>
                    </div>
                    <p className="truncate text-sm font-bold text-ink">{job.name}</p>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      {job.studio} · {job.owner}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-sm font-bold text-ink">{job.progress}%</p>
                    <p className="text-[11px] text-ink-muted">{job.eta}</p>
                  </div>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-warm-soft">
                  <div className="h-full rounded-full bg-agent transition-all" style={{ width: `${job.progress}%` }} />
                </div>
                <div className="mt-2 flex items-center gap-2 text-[11px] text-ink-muted">
                  <Zap size={12} />
                  预计消耗 {job.credits} 积分
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-bold text-ink">快捷操作</h2>
            <span className="text-xs text-ink-muted">常用入口</span>
          </div>
          <div className="grid gap-3">
            {QUICK_ACTIONS.map(({ title, desc, icon: Icon, to, color }) => (
              <Link
                key={title}
                to={to}
                className="group flex items-center gap-4 rounded-2xl border border-warm-soft bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-card"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl" style={{ backgroundColor: `${color}12`, color }}>
                  <Icon size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-ink group-hover:text-agent">{title}</p>
                  <p className="text-xs text-ink-muted">{desc}</p>
                </div>
                <ArrowRight size={14} className="text-ink-muted group-hover:text-agent" />
              </Link>
            ))}
          </div>
        </section>
      </div>

      <section className="rounded-2xl border border-warm-soft bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-warm-soft px-5 py-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-sm font-bold text-ink">活动日志</h2>
            <p className="mt-0.5 text-xs text-ink-muted">按操作行为、对象、时间、积分消耗和结果状态写入，方便后端直接落库。</p>
          </div>
          <Activity size={16} className="text-agent" />
        </div>

        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="bg-[#F8FAFC] text-[11px] font-bold uppercase tracking-wide text-ink-muted">
              <tr>
                <th className="px-5 py-3">时间</th>
                <th className="px-5 py-3">行为</th>
                <th className="px-5 py-3">对象</th>
                <th className="px-5 py-3">来源</th>
                <th className="px-5 py-3 text-right">积分</th>
                <th className="px-5 py-3">状态</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-warm-soft">
              {ACTIVITY_LOG.map((item) => (
                <tr key={item.id} className="align-top">
                  <td className="whitespace-nowrap px-5 py-4 font-mono text-xs text-ink-muted">{item.time}</td>
                  <td className="px-5 py-4 font-semibold text-ink">{item.action}</td>
                  <td className="px-5 py-4">
                    <p className="font-medium text-ink">{item.object}</p>
                    <p className="mt-0.5 text-xs text-ink-muted">{item.result}</p>
                  </td>
                  <td className="px-5 py-4 text-ink-muted">{item.actor}</td>
                  <td className="px-5 py-4 text-right font-semibold text-ink">{item.credits}</td>
                  <td className="px-5 py-4">
                    <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-600">
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="divide-y divide-warm-soft md:hidden">
          {ACTIVITY_LOG.map((item) => (
            <div key={item.id} className="p-5">
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-ink-muted">{item.time}</span>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-600">{item.status}</span>
              </div>
              <p className="font-semibold text-ink">{item.action} · {item.object}</p>
              <p className="mt-1 text-xs text-ink-muted">{item.actor} · {item.result}</p>
              <p className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-ink">
                <Zap size={12} />
                {item.credits} 积分
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
