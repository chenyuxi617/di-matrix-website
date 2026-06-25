import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { MOCK_USER } from './DashboardLayout'
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileText,
  ReceiptText,
  Zap,
} from 'lucide-react'

const PLAN_CONFIG = {
  trial: {
    label: '试用版',
    price: '¥0',
    cycle: '试用期',
    seats: '3 个数字员工席位',
    renewal: '11 天后到期',
    badge: 'bg-agent/10 text-agent',
  },
  lite: {
    label: '轻量版',
    price: '¥99',
    cycle: '每月',
    seats: '5 个数字员工席位',
    renewal: '2026-07-01 续费',
    badge: 'bg-emerald-50 text-emerald-600',
  },
  pro: {
    label: '专业版',
    price: '¥599',
    cycle: '每月',
    seats: '20 个数字员工席位',
    renewal: '2026-07-01 续费',
    badge: 'bg-amber-50 text-amber-600',
  },
  enterprise: {
    label: '企业版',
    price: '定制',
    cycle: '按合同',
    seats: '专属席位与 SLA',
    renewal: '联系客户成功',
    badge: 'bg-red-50 text-red-600',
  },
}

const INVOICES = [
  { id: 'INV-2026-006', date: '2026-06-01', item: '专业版月度订阅', type: '订阅', amount: '¥599.00', status: '已支付' },
  { id: 'INV-2026-005', date: '2026-05-01', item: '专业版月度订阅', type: '订阅', amount: '¥599.00', status: '已支付' },
  { id: 'INV-2026-004', date: '2026-04-18', item: '积分加量包 3000 点', type: '积分包', amount: '¥299.00', status: '已支付' },
  { id: 'INV-2026-003', date: '2026-04-01', item: '轻量版升级专业版差价', type: '升级', amount: '¥500.00', status: '已支付' },
  { id: 'INV-2026-002', date: '2026-03-01', item: '轻量版月度订阅', type: '订阅', amount: '¥99.00', status: '已支付' },
  { id: 'INV-2026-001', date: '2026-02-12', item: '积分加量包 1000 点', type: '积分包', amount: '¥99.00', status: '已支付' },
  { id: 'INV-2025-012', date: '2025-12-01', item: '轻量版月度订阅', type: '订阅', amount: '¥99.00', status: '已支付' },
]

const CREDIT_PACKAGES = [
  { name: '补充包', credits: '1,000', price: '¥99', desc: '适合临时加跑任务' },
  { name: '增长包', credits: '3,000', price: '¥299', desc: '适合工作室批量交付' },
  { name: '企业包', credits: '10,000+', price: '联系销售', desc: '适合多团队共享额度' },
]

const PERIOD_OPTIONS = ['全部时间', '近 30 天', '近 90 天', '今年']
const ITEM_OPTIONS = ['全部项目', '订阅', '升级', '积分包']
const PAGE_SIZE_OPTIONS = [5, 10, 20]

export default function DashboardBillingPage() {
  const { plan, creditsTotal, creditsUsed, creditsPercent } = MOCK_USER
  const planCfg = PLAN_CONFIG[plan]
  const creditsLeft = creditsTotal - creditsUsed
  const [periodFilter, setPeriodFilter] = useState(PERIOD_OPTIONS[0])
  const [itemFilter, setItemFilter] = useState(ITEM_OPTIONS[0])
  const [pageSize, setPageSize] = useState(5)
  const [page, setPage] = useState(1)

  const filteredInvoices = useMemo(() => {
    return INVOICES.filter((invoice) => itemFilter === '全部项目' || invoice.type === itemFilter)
  }, [itemFilter])

  const pageCount = Math.max(1, Math.ceil(filteredInvoices.length / pageSize))
  const currentPage = Math.min(page, pageCount)
  const pagedInvoices = filteredInvoices.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-xl font-display font-bold text-ink">费用与账单</h1>
        <p className="mt-0.5 text-sm text-ink-muted">管理套餐、积分额度和账单记录</p>
      </div>

      <section className="mb-6 overflow-hidden rounded-3xl border border-warm-soft bg-white shadow-sm">
        <div className="border-b border-warm-soft p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">Current Plan</p>
              <div className="mt-2 flex items-center gap-3">
                <h2 className="text-2xl font-display font-bold text-ink">{planCfg.label}</h2>
                <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${planCfg.badge}`}>当前套餐</span>
              </div>
              <p className="mt-2 text-sm text-ink-muted">{planCfg.seats} · {planCfg.renewal}</p>
            </div>
            <div className="rounded-2xl bg-[#F8FAFC] px-5 py-4 text-right">
              <p className="text-3xl font-display font-extrabold text-ink">{planCfg.price}</p>
              <p className="mt-1 text-xs text-ink-muted">{planCfg.cycle}</p>
            </div>
          </div>
        </div>

        <div className="grid gap-0 lg:grid-cols-[1.4fr_0.75fr]">
          <div className="p-6">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-ink">本月积分额度</h3>
              <span className="text-xs font-semibold text-ink">{creditsPercent}%</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-[#EEF2F7]">
              <div className="h-full rounded-full bg-agent" style={{ width: `${creditsPercent}%` }} />
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              <div className="rounded-2xl bg-[#F8FAFC] p-4">
                <p className="text-[11px] text-ink-muted">总额度</p>
                <p className="mt-1 text-lg font-display font-bold text-ink">{creditsTotal.toLocaleString()}</p>
              </div>
              <div className="rounded-2xl bg-[#F8FAFC] p-4">
                <p className="text-[11px] text-ink-muted">已用</p>
                <p className="mt-1 text-lg font-display font-bold text-ink">{creditsUsed.toLocaleString()}</p>
              </div>
              <div className="rounded-2xl bg-[#F8FAFC] p-4">
                <p className="text-[11px] text-ink-muted">剩余</p>
                <p className="mt-1 text-lg font-display font-bold text-ink">{creditsLeft.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="border-t border-warm-soft bg-[#F8FAFC] p-6 lg:border-l lg:border-t-0">
            <h3 className="text-sm font-bold text-ink">快捷操作</h3>
            <div className="mt-4 grid gap-3">
              <Link to="/checkout?plan=pro" className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-agent px-4 text-sm font-semibold text-white transition-colors hover:bg-agent-deep">
                升级专业版 <ArrowRight size={14} />
              </Link>
              <Link to="/checkout?plan=topup" className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-warm-soft bg-white px-4 text-sm font-semibold text-ink transition-colors hover:border-agent/30 hover:text-agent">
                <Zap size={14} /> 购买积分包
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-6 rounded-3xl border border-warm-soft bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-ink">积分加量包</h2>
            <p className="mt-0.5 text-xs text-ink-muted">超出套餐额度时，可单独补充积分</p>
          </div>
          <Zap size={16} className="text-agent" />
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {CREDIT_PACKAGES.map((item) => (
            <div key={item.name} className="rounded-2xl border border-warm-soft bg-[#F8FAFC] p-5">
              <p className="text-sm font-bold text-ink">{item.name}</p>
              <p className="mt-3 text-2xl font-display font-extrabold text-ink">{item.credits}</p>
              <p className="mt-1 text-xs text-ink-muted">积分</p>
              <p className="mt-4 text-sm font-bold text-agent">{item.price}</p>
              <p className="mt-1 text-xs text-ink-muted">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-warm-soft bg-white shadow-sm">
        <div className="border-b border-warm-soft px-5 py-4">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-end xl:justify-between">
            <div>
              <h2 className="text-sm font-bold text-ink">账单记录</h2>
              <p className="mt-0.5 text-xs text-ink-muted">订阅、升级和积分加量包的付款记录</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <label className="sr-only" htmlFor="billing-period-filter">时间筛选</label>
              <select
                id="billing-period-filter"
                value={periodFilter}
                onChange={(event) => {
                  setPeriodFilter(event.target.value)
                  setPage(1)
                }}
                className="h-9 rounded-xl border border-warm-soft bg-white px-3 text-xs font-semibold text-ink outline-none transition-colors hover:border-agent/40"
              >
                {PERIOD_OPTIONS.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>

              <label className="sr-only" htmlFor="billing-item-filter">项目筛选</label>
              <select
                id="billing-item-filter"
                value={itemFilter}
                onChange={(event) => {
                  setItemFilter(event.target.value)
                  setPage(1)
                }}
                className="h-9 rounded-xl border border-warm-soft bg-white px-3 text-xs font-semibold text-ink outline-none transition-colors hover:border-agent/40"
              >
                {ITEM_OPTIONS.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>

              <button className="inline-flex h-9 items-center gap-2 rounded-xl border border-warm-soft bg-white px-3 text-xs font-semibold text-ink transition-colors hover:border-agent/30 hover:text-agent">
                <FileText size={13} /> 导出记录
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="bg-[#F8FAFC] text-[11px] font-bold uppercase tracking-wide text-ink-muted">
              <tr>
                <th className="px-5 py-3">账单号</th>
                <th className="px-5 py-3">日期</th>
                <th className="px-5 py-3">项目</th>
                <th className="px-5 py-3 text-right">金额</th>
                <th className="px-5 py-3">状态</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-warm-soft">
              {pagedInvoices.map((invoice) => (
                <tr key={invoice.id}>
                  <td className="whitespace-nowrap px-5 py-4 font-mono text-xs text-ink-muted">{invoice.id}</td>
                  <td className="whitespace-nowrap px-5 py-4 text-ink-muted">{invoice.date}</td>
                  <td className="px-5 py-4">
                    <p className="font-semibold text-ink">{invoice.item}</p>
                    <p className="mt-0.5 text-xs text-ink-muted">{invoice.type}</p>
                  </td>
                  <td className="px-5 py-4 text-right font-semibold text-ink">{invoice.amount}</td>
                  <td className="px-5 py-4">
                    <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-600">
                      {invoice.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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
            <span>共 {filteredInvoices.length} 条</span>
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
            <span className="font-semibold text-ink">第 {currentPage} / {pageCount} 页</span>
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
