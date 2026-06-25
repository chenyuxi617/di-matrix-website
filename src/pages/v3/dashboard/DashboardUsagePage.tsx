import { useMemo, useState } from 'react'
import { BarChart3, CheckCircle2, ChevronLeft, ChevronRight, PieChart, Zap } from 'lucide-react'

const DAILY_DATA = [
  { date: '5/23', used: 95 },
  { date: '5/24', used: 185 },
  { date: '5/25', used: 130 },
  { date: '5/26', used: 270 },
  { date: '5/27', used: 345 },
  { date: '5/28', used: 155 },
  { date: '5/29', used: 80 },
  { date: '5/30', used: 205 },
  { date: '5/31', used: 320 },
  { date: '6/1', used: 425 },
  { date: '6/2', used: 240 },
  { date: '6/3', used: 390 },
  { date: '6/4', used: 170 },
  { date: '6/5', used: 50 },
]

const CREDIT_DISTRIBUTION = [
  { name: '背景生成', credits: 480, tasks: 12, color: '#2563EB' },
  { name: '选品报告', credits: 360, tasks: 6, color: '#059669' },
  { name: '智能抠图', credits: 320, tasks: 8, color: '#7C3AED' },
  { name: '市场采集', credits: 240, tasks: 5, color: '#D97706' },
  { name: '文案本地化', credits: 190, tasks: 4, color: '#EC4899' },
]

const SOURCE_OPTIONS = [
  '全部来源',
  '单员工对话',
  '工作室任务',
  'Practice 流程',
  '知识库/记忆',
  '系统 API',
]

const TYPE_OPTIONS = ['全部类型', ...CREDIT_DISTRIBUTION.map((item) => item.name), '规则校验', '记忆写入']
const PERIOD_OPTIONS = ['近 7 天', '近 14 天', '近 30 天']
const PAGE_SIZE_OPTIONS = [5, 10, 20]

const totalCredits = CREDIT_DISTRIBUTION.reduce((sum, item) => sum + item.credits, 0)

const pieGradient = CREDIT_DISTRIBUTION.reduce(
  (acc, item) => {
    const start = acc.offset
    const end = start + (item.credits / totalCredits) * 100
    return {
      offset: end,
      stops: [...acc.stops, `${item.color} ${start.toFixed(2)}% ${end.toFixed(2)}%`],
    }
  },
  { offset: 0, stops: [] as string[] },
).stops.join(', ')

const USAGE_LOG = [
  {
    id: 'U-20260624-001',
    time: '2026-06-24 11:23',
    source: '工作室任务',
    type: '背景生成',
    credits: 40,
    status: '已完成',
  },
  {
    id: 'U-20260623-004',
    time: '2026-06-23 14:30',
    source: '工作室任务',
    type: '选品报告',
    credits: 120,
    status: '已完成',
  },
  {
    id: 'U-20260623-002',
    time: '2026-06-23 09:10',
    source: '单员工对话',
    type: '智能抠图',
    credits: 80,
    status: '已完成',
  },
  {
    id: 'U-20260622-006',
    time: '2026-06-22 16:45',
    source: '单员工对话',
    type: '文案本地化',
    credits: 90,
    status: '已完成',
  },
  {
    id: 'U-20260621-003',
    time: '2026-06-21 10:20',
    source: 'Practice 流程',
    type: '背景生成',
    credits: 30,
    status: '已完成',
  },
  {
    id: 'U-20260620-005',
    time: '2026-06-20 13:55',
    source: 'Practice 流程',
    type: '市场采集',
    credits: 80,
    status: '已完成',
  },
  {
    id: 'U-20260620-001',
    time: '2026-06-20 09:18',
    source: '系统 API',
    type: '规则校验',
    credits: 36,
    status: '已完成',
  },
  {
    id: 'U-20260619-003',
    time: '2026-06-19 18:02',
    source: '知识库/记忆',
    type: '记忆写入',
    credits: 0,
    status: '已记录',
  },
  {
    id: 'U-20260619-001',
    time: '2026-06-19 10:40',
    source: '工作室任务',
    type: '背景生成',
    credits: 64,
    status: '已完成',
  },
  {
    id: 'U-20260618-002',
    time: '2026-06-18 15:16',
    source: '单员工对话',
    type: '市场采集',
    credits: 52,
    status: '已完成',
  },
  {
    id: 'U-20260618-001',
    time: '2026-06-18 09:25',
    source: 'Practice 流程',
    type: '选品报告',
    credits: 108,
    status: '已完成',
  },
]

export default function DashboardUsagePage() {
  const [period, setPeriod] = useState<'7d' | '14d' | '30d'>('14d')
  const [timeFilter, setTimeFilter] = useState(PERIOD_OPTIONS[1])
  const [typeFilter, setTypeFilter] = useState(TYPE_OPTIONS[0])
  const [pageSize, setPageSize] = useState(5)
  const [page, setPage] = useState(1)
  const maxVal = Math.max(...DAILY_DATA.map((item) => item.used))

  const filteredLogs = useMemo(() => {
    return USAGE_LOG.filter((log) => typeFilter === '全部类型' || log.type === typeFilter)
  }, [typeFilter])

  const pageCount = Math.max(1, Math.ceil(filteredLogs.length / pageSize))
  const currentPage = Math.min(page, pageCount)
  const pagedLogs = filteredLogs.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  const changeTypeFilter = (value: string) => {
    setTypeFilter(value)
    setPage(1)
  }

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-xl font-display font-bold text-ink">用量统计</h1>
        <p className="mt-0.5 text-sm text-ink-muted">积分消耗详情与任务明细</p>
      </div>

      <div className="mb-6 grid gap-4 md:grid-cols-2">
        {[
          { label: '本月总积分消耗', value: '2,060', icon: Zap, color: '#2563EB' },
          { label: '本月完成任务', value: '18', icon: CheckCircle2, color: '#059669' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="rounded-2xl border border-warm-soft bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-start justify-between">
              <span className="text-xs text-ink-muted">{label}</span>
              <div className="flex h-8 w-8 items-center justify-center rounded-xl" style={{ backgroundColor: `${color}14` }}>
                <Icon size={15} style={{ color }} />
              </div>
            </div>
            <div className="text-2xl font-display font-bold text-ink">{value}</div>
          </div>
        ))}
      </div>

      <div className="mb-6 grid gap-6">
        <section className="rounded-2xl border border-warm-soft bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-sm font-bold text-ink">每日积分用量</h3>
            <div className="flex rounded-lg bg-warm-soft/50 p-0.5 text-xs">
              {(['7d', '14d', '30d'] as const).map((value) => (
                <button
                  key={value}
                  onClick={() => setPeriod(value)}
                  className={`rounded-md px-3 py-1.5 font-semibold transition-all ${
                    period === value ? 'bg-white text-ink shadow-sm' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {value === '7d' ? '近 7 天' : value === '14d' ? '近 14 天' : '近 30 天'}
                </button>
              ))}
            </div>
          </div>

          <div className="flex h-36 items-end gap-1.5">
            {DAILY_DATA.map((item) => {
              const heightPct = maxVal > 0 ? (item.used / maxVal) * 100 : 0
              return (
                <div key={item.date} className="group flex flex-1 flex-col items-center gap-1">
                  <div className="flex h-[120px] w-full flex-col justify-end">
                    <div
                      className="w-full rounded-t-md bg-agent/65 transition-all group-hover:bg-agent"
                      style={{ height: `${heightPct}%`, minHeight: item.used > 0 ? '4px' : '0' }}
                      title={`${item.date}: ${item.used} 积分`}
                    />
                  </div>
                  <span className="text-[9px] text-ink-muted">{item.date}</span>
                </div>
              )
            })}
          </div>

          <div className="mt-3 flex items-center gap-4 text-[10px] text-ink-muted">
            <span className="inline-flex items-center gap-1">
              <span className="inline-block h-2 w-2 rounded-sm bg-agent/65" />
              积分用量
            </span>
            <span className="text-ink-muted/50">按任务执行完成时间统计</span>
          </div>
        </section>

        <section className="rounded-2xl border border-warm-soft bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-ink">积分消耗分布</h3>
              <p className="mt-0.5 text-xs text-ink-muted">按能力类型统计</p>
            </div>
            <PieChart size={16} className="text-agent" />
          </div>

          <div className="grid gap-8 lg:grid-cols-[280px_1fr] lg:items-center">
            <div
              className="relative mx-auto h-44 w-44 rounded-full"
              style={{ background: `conic-gradient(${pieGradient})` }}
              aria-label="积分消耗分布饼图"
            >
              <div className="absolute inset-9 flex flex-col items-center justify-center rounded-full bg-white shadow-inner">
                <span className="text-[11px] text-ink-muted">总消耗</span>
                <span className="text-xl font-display font-bold text-ink">{totalCredits}</span>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {CREDIT_DISTRIBUTION.map((item) => (
                <div key={item.name} className="rounded-2xl border border-warm-soft bg-[#F8FAFC] p-4">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <span className="inline-flex min-w-0 items-center gap-2 text-sm font-bold text-ink">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="truncate">{item.name}</span>
                    </span>
                    <span className="shrink-0 text-sm font-bold text-ink">{item.credits}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-ink-muted">
                    <span>{item.tasks} 个任务</span>
                    <span>{Math.round((item.credits / totalCredits) * 100)}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <section className="rounded-2xl border border-warm-soft bg-white shadow-sm">
        <div className="border-b border-warm-soft px-5 py-4">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-end xl:justify-between">
            <div>
              <h3 className="text-sm font-bold text-ink">使用明细</h3>
              <p className="mt-0.5 text-xs text-ink-muted">
                来源包含单员工对话、工作室任务、Practice 流程、知识库/记忆和系统 API。
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <label className="sr-only" htmlFor="usage-time-filter">时间筛选</label>
              <select
                id="usage-time-filter"
                value={timeFilter}
                onChange={(event) => {
                  setTimeFilter(event.target.value)
                  setPage(1)
                }}
                className="h-9 rounded-xl border border-warm-soft bg-white px-3 text-xs font-semibold text-ink outline-none transition-colors hover:border-agent/40"
              >
                {PERIOD_OPTIONS.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>

              <label className="sr-only" htmlFor="usage-type-filter">类型筛选</label>
              <select
                id="usage-type-filter"
                value={typeFilter}
                onChange={(event) => changeTypeFilter(event.target.value)}
                className="h-9 rounded-xl border border-warm-soft bg-white px-3 text-xs font-semibold text-ink outline-none transition-colors hover:border-agent/40"
              >
                {TYPE_OPTIONS.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-[#F8FAFC] text-[11px] font-bold uppercase tracking-wide text-ink-muted">
              <tr>
                <th className="px-5 py-3">时间</th>
                <th className="px-5 py-3">来源</th>
                <th className="px-5 py-3">类型</th>
                <th className="px-5 py-3 text-right">积分消耗</th>
                <th className="px-5 py-3">状态</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-warm-soft">
              {pagedLogs.map((log) => (
                <tr key={log.id} className="align-top">
                  <td className="whitespace-nowrap px-5 py-4 font-mono text-xs text-ink-muted">{log.time}</td>
                  <td className="px-5 py-4 font-semibold text-ink">{log.source}</td>
                  <td className="px-5 py-4 text-ink-muted">{log.type}</td>
                  <td className="px-5 py-4 text-right font-semibold text-ink">-{log.credits}</td>
                  <td className="px-5 py-4">
                    <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-600">
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="divide-y divide-warm-soft md:hidden">
          {pagedLogs.map((log) => (
            <div key={log.id} className="p-5">
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-ink-muted">{log.time}</span>
                <span className="text-sm font-semibold text-ink">-{log.credits}</span>
              </div>
              <p className="font-semibold text-ink">{log.source}</p>
              <p className="mt-1 text-xs text-ink-muted">
                {log.type} · {log.status}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 border-t border-warm-soft px-5 py-4 text-xs text-ink-muted md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2">
            <span>每页</span>
            <select
              value={pageSize}
              onChange={(event) => {
                setPageSize(Number(event.target.value))
                setPage(1)
              }}
              className="h-8 rounded-lg border border-warm-soft bg-white px-2 font-semibold text-ink outline-none"
            >
              {PAGE_SIZE_OPTIONS.map((option) => (
                <option key={option} value={option}>{option} 条</option>
              ))}
            </select>
            <span>共 {filteredLogs.length} 条</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setPage((value) => Math.max(1, value - 1))}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-warm-soft bg-white text-ink transition-colors disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="上一页"
            >
              <ChevronLeft size={14} />
            </button>
            <span className="font-semibold text-ink">
              第 {currentPage} / {pageCount} 页
            </span>
            <button
              type="button"
              disabled={currentPage === pageCount}
              onClick={() => setPage((value) => Math.min(pageCount, value + 1))}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-warm-soft bg-white text-ink transition-colors disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="下一页"
            >
              <ChevronRight size={14} />
            </button>
            <label className="ml-2 hidden items-center gap-2 sm:flex">
              跳至
              <input
                type="number"
                min={1}
                max={pageCount}
                value={currentPage}
                onChange={(event) => {
                  const value = Number(event.target.value)
                  if (Number.isFinite(value)) setPage(Math.min(pageCount, Math.max(1, value)))
                }}
                className="h-8 w-14 rounded-lg border border-warm-soft bg-white px-2 text-center font-semibold text-ink outline-none"
              />
              页
            </label>
          </div>
        </div>
      </section>
    </div>
  )
}
