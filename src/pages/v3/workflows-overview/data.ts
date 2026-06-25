import {
  GitBranch,
  Eye,
  Users,
  Users2,
  Shield,
  Repeat,
  DollarSign,
  Target,
} from 'lucide-react'
import type { AgentMode } from './tokens'

/* ─── ② 单 Agent vs Workforce 对照 ─── */
export const COMPARISON = [
  {
    icon: Target,
    dim: '任务承接',
    single: '只能做「一个明确动作」，超出范围就失败',
    workforce: '承接复合需求，自动拆解为可执行子任务',
  },
  {
    icon: Users,
    dim: '协作方式',
    single: '孤立工作，多个 Agent 之间结果靠你手动拼接',
    workforce: '员工之间共享上下文，中间产物自动流转',
  },
  {
    icon: Eye,
    dim: '可见性',
    single: '黑盒：只能看见最终成功 / 失败',
    workforce: '每个节点的输入、输出、耗时实时留痕',
  },
  {
    icon: Shield,
    dim: '出错处理',
    single: '失败 → 用户重试整个任务',
    workforce: '自动重试 / 切 fallback / 暂停等人工审核',
  },
  {
    icon: Repeat,
    dim: '可复用度',
    single: '指令一次性，下次还得重写',
    workforce: '工作流模板化，跨场景复用',
  },
  {
    icon: DollarSign,
    dim: '成本结构',
    single: '按调用次数计费，组合任务成本叠加',
    workforce: '团队套餐定价，复合任务边际成本递减',
  },
]

/* ─── ③ 三大核心机制 ─── */
export const MECHANISMS = [
  {
    icon: GitBranch,
    badge: 'ORCHESTRATE',
    title: '编排',
    keyword: '小迪自动拆解 · 排兵布阵',
    desc: '语义理解需求 → 构建任务图 (DAG) → 角色匹配员工 → 决定串行/并行/条件分支 → 启动执行。',
    bullets: ['DAG 任务图', '角色匹配', '路径规划', '动态调度'],
  },
  {
    icon: Users2,
    badge: 'COLLABORATE',
    title: '协作',
    keyword: '员工像同事一样传递上下文',
    desc: '共享对话历史、共享中间产物、互相调用结果——不是简单地串接 API，而是真正的协同工作。',
    bullets: ['共享上下文', '产物路由', '事件通知', '人员代签'],
  },
  {
    icon: Eye,
    badge: 'TRANSPARENT',
    title: '透明',
    keyword: '每一步都能看见 · 能干预 · 能审计',
    desc: '过程面板实时刷新；关键节点可设审核开关；全程操作日志可对接企业审计与合规系统。',
    bullets: ['实时面板', '人工审核', '操作留痕', '审计对接'],
  },
]

/* ─── ④ 行业工作流 SKU ─── */
export type SkuKey = 'oversea' | 'ecommerce' | 'research'

export interface SkuTeamMember {
  name: string
  role: string
  emoji: string
  mode: AgentMode
}

export interface Sku {
  emoji: string
  name: string
  tag: string
  desc: string
  prompt: string
  team: SkuTeamMember[]
  metrics: { label: string; value: string }[]
  customer: { name: string; quote: string }
}

export const SKUS: Record<SkuKey, Sku> = {
  oversea: {
    emoji: '🎬',
    name: '短剧出海',
    tag: 'OVERSEA',
    desc: '一句话同步上架 5 国 5 语种，36 小时交付传统 3 周才能完成的事',
    prompt: '把这部新剧译为 5 种语言，同时本地化商品页，启动后给评论 Agent 备命',
    team: [
      { name: '小剧', role: '短剧译制专员', emoji: '🎬', mode: '串' },
      { name: '小译', role: '电商图文本地化', emoji: '🛒', mode: '并' },
      { name: '小服', role: '评论处理专员', emoji: '💬', mode: '备' },
    ],
    metrics: [
      { label: '译制成本', value: '-80%' },
      { label: '上架速度', value: '5×' },
      { label: '上架耗时', value: '36h vs 3周' },
    ],
    customer: {
      name: 'M 短剧（出海类目 Top 5）',
      quote: '过去一部新剧译制 + 上架 5 国要拉 8 人协作 3 周，现在一句话启动，36 小时收货。',
    },
  },
  ecommerce: {
    emoji: '🛒',
    name: '跨境电商上架',
    tag: 'E-COMMERCE',
    desc: 'Listing 自动生成 + 多语商品图翻译 + Review 分析三件套',
    prompt: '100 个 SKU 上 Amazon + Shopee 4 个市场，要多语商品图',
    team: [
      { name: '小图', role: '商品图翻译专员', emoji: '🖼️', mode: '并' },
      { name: '小商', role: 'Listing 生成专员', emoji: '📝', mode: '串' },
      { name: '小评', role: 'Review 分析专员', emoji: '⭐', mode: '备' },
    ],
    metrics: [
      { label: '上架耗时', value: '-75%' },
      { label: '运营人力', value: '-60%' },
      { label: '差评响应', value: '< 2h' },
    ],
    customer: {
      name: 'A 跨境品牌（Amazon + Shopee）',
      quote: '原来 1 个新品上架要 2 名运营忙 1 周，现在批量 100 个 SKU 半天就完成 4 个市场上架。',
    },
  },
  research: {
    emoji: '📊',
    name: '市场调研报告',
    tag: 'RESEARCH',
    desc: '数据采集 → 分析建模 → PPT 自动出稿一条龙',
    prompt: 'AI 智能眼镜赛道竞品调研，最终要 PPT',
    team: [
      { name: '小研', role: '数据采集专员', emoji: '🔍', mode: '串' },
      { name: '小析', role: '数据分析专员', emoji: '📈', mode: '串' },
      { name: '小制', role: 'PPT 制作专员', emoji: '🎨', mode: '串' },
    ],
    metrics: [
      { label: '交付周期', value: '5天→半天' },
      { label: '人力投入', value: '-75%' },
      { label: '一致性', value: '100%' },
    ],
    customer: {
      name: 'C 咨询公司（中型）',
      quote: '咨询师不再做苦力活，团队从「数据搬运 + PPT 拼图」回归到真正的「行业洞察」。',
    },
  },
  aiops: {
    emoji: '🛡️',
    name: '运维 AIOps 闭环',
    tag: 'AIOPS · 仅企业版',
    desc: '告警分诊 → 根因定位 → 工单转派全自动闭环',
    prompt: '告警分诊 → 根因 → 工单，全自动闭环',
    team: [
      { name: '小哨', role: '告警分诊专员', emoji: '🚨', mode: '串' },
      { name: '小因', role: '根因分析专员', emoji: '🔬', mode: '串' },
      { name: '小派', role: '工单转派专员', emoji: '📮', mode: '串' },
    ],
    metrics: [
      { label: 'MTTR', value: '-45%' },
      { label: '误报率', value: '-60%' },
      { label: '一线介入', value: '-70%' },
    ],
    customer: {
      name: 'F 金融科技（私有化部署）',
      quote: '从「24 小时三班倒盯告警」变成「小哨先过一遍，留给人去看真正棘手的事」。',
    },
  },
}

export const SKU_KEYS: SkuKey[] = ['oversea', 'ecommerce', 'research']

/* ─── Trust Metrics ─── */
export const TRUST_METRICS = [
  { label: '累计完成任务', value: '12,000+' },
  { label: '平均节省工时', value: '-75%' },
  { label: '企业客户', value: '30+' },
]

/* ─── ⑧ FAQ（精选 4 题） ─── */
export const FAQS = [
  {
    q: '团队编排和单个数字员工是什么关系？',
    a: '单个员工是「专才」——擅长一个明确动作；团队编排是「项目经理」——把多个专才组成临时团队，由小迪在背后协调串/并行、传递中间产物、处理异常，最后聚合成你要的最终交付物。两者不是替代关系，是互为基础。',
  },
  {
    q: '中间过程我能看见吗？能不能修改？',
    a: '完全可以。每个节点的输入、输出、耗时、状态都在过程面板实时刷新。关键节点可以设「人工审核」开关，过程会暂停等你确认；中途也可以调整指令，pipeline 增量重跑——只重算受影响的节点，已成功的复用。',
  },
  {
    q: '如果中间某一步出错了怎么办？整个流程要重来吗？',
    a: '不需要。出错节点会先自动重试，多次失败则切换 fallback 员工或降级策略；如涉及关键决策，则暂停并通知人工审核。仅失败节点及其下游受影响节点会重跑，已成功的部分不会浪费。',
  },
  {
    q: '团队工作流怎么计费？比单独叫员工贵吗？',
    a: '团队工作流走「套餐定价」而非单次计费——专业版每月含一定数量的工作流执行额度；超出按工作流复杂度阶梯计算。复合任务的边际成本反而比单个 Agent 多次叫起来更低。具体看定价页。',
  },
]
