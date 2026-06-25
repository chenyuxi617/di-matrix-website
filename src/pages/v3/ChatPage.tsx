import { useState, useRef, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  Plus,
  Search,
  Clock,
  Paperclip,
  ArrowUp,
  Sparkles,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  ArrowUpRight,
  ArrowLeft,
  Check,
  FileText,
  Briefcase,
  MessageSquare,
  Info,
  Download,
  Zap,
  PanelRight,
  BookOpen,
  Brain,
  MoreHorizontal,
  Pin,
  Pencil,
  ExternalLink,
} from 'lucide-react'
import { cn } from '@/lib/utils'
type Attachment = { id: string; name: string; type: 'image' | 'doc' }
const PURPLE = '#5B2C82'
interface Agent {
  id: string; char: string; name: string; role: string; color: string
  description: string; prompts: string[]
  detailPath?: string
}
interface WorkflowStepDef {
  char: string; name: string; action: string
  detail: string; duration: number; output: string
}
interface KnowledgeItem { name: string; type: 'pdf' | 'xlsx' | 'zip' | 'doc'; size: string }
interface MemoryItem { label: string; value: string }
interface SkillItem { name: string; desc: string }
interface StudioMessage {
  id: string
  type?: 'user' | 'orchestration' | 'agent' | 'summary'
  role: 'user' | 'system' | 'agent'
  content: string
  mentions: string[]
  attachments?: string[]
  plan?: { char: string; name: string; action: string; color: string }[]
  agentChar?: string
  agentName?: string
  agentRole?: string
  agentColor?: string
  status?: 'running' | 'done'
  progress?: number
  deliverables?: string[]
}
interface Studio {
  id: string; emoji: string; name: string; color: string
  members: { char: string; name: string; role: string }[]
  deliverable: string; description: string; prompts: string[]
  workflowSteps: WorkflowStepDef[]
  knowledge: KnowledgeItem[]
  memory: MemoryItem[]
  skills: SkillItem[]
}
const ALL_AGENTS: Agent[] = [
  {
    id: 'bgjcc', char: '除', name: '背景去除员', role: '商品图智能抠图', color: '#3B82F6',
    description: '我专注于商品图智能抠图——精准识别主体边缘，批量去除背景。支持复杂边缘、玻璃/透明材质处理，输出白底图/透明底，适配各平台上架规范。',
    prompts: [
      '帮我批量处理这 200 张商品图，去掉背景输出透明底',
      '这批运动鞋图片边缘复杂，帮我精准抠图',
      '需要输出白底图，适配亚马逊上架要求',
      '帮我处理这批透明容器商品图，保留容器质感',
    ],
  },
  {
    id: 'mtthr', char: '模', name: '模特替换员', role: '虚拟模特生成', color: '#7C3AED',
    description: '我生成本地化虚拟模特，将商品自然融入穿着场景。支持不同肤色、体型与市场审美偏好，一次请求批量生成多版本模特效果图。',
    prompts: [
      '把这批服装商品换成日本市场风格的模特',
      '需要欧美风格模特，商品是运动装备',
      '同一件商品生成亚洲、欧美、东南亚三版模特图',
      '帮我更换这 80 张商品图的模特背景',
    ],
  },
  {
    id: 'cjscr', char: '景', name: '场景生成员', role: '多场景效果生成', color: '#0EA5E9',
    description: '我针对目标市场批量生成多款本地化场景效果图，将商品无缝融入生活/使用场景。内置 30+ 市场风格库，支持日/韩/欧美/东南亚市场快速适配。',
    prompts: [
      '这批家居产品需要日本风格的生活场景图',
      '帮我生成欧美户外风格的产品场景图，一个商品生成 5 款',
      '需要东南亚市场的场景图，风格热带清新',
      '把这批厨具放进现代厨房场景，生成 3 款风格各异的效果图',
    ],
  },
  {
    id: 'ppbjy', char: '牌', name: '品牌背景员', role: '品牌背景生成', color: '#059669',
    description: '我根据品牌视觉规范批量生成统一风格的商品背景图，支持品牌色系、Logo 水印融入，确保所有商品图保持高度一致的品牌调性。',
    prompts: [
      '帮我按品牌色 #0E5FFF 生成一批简洁商品背景图',
      '这批商品需要统一的极简品牌背景，参考附件风格手册',
      '生成带品牌 Logo 水印的商品背景图',
      '帮我批量生成符合品牌白皮书的商品图背景',
    ],
  },
  {
    id: 'yswgg', char: '演', name: '演示文稿员', role: '文档转演示文稿', color: '#D97706',
    description: '我将 Word、PDF、文本文档自动转化为精美 PPT 演示文稿，智能提取内容结构，自动配色排版，支持品牌模板一键套用，交付可直接使用的成品。',
    prompts: [
      '把这份 20 页的市场调研 PDF 转成 PPT，商务风格',
      '这份 Word 报告需要转成幻灯片，附品牌颜色要求',
      '帮我把这个产品说明文档做成对外演示用的 Deck',
      '这份数据分析报告需要转成有图表的汇报 PPT',
    ],
  },
  {
    id: 'xiaoyi', char: '译', name: '图文翻译员', role: '电商图文翻译', color: '#D97706',
    detailPath: '/agents/xiaoyi',
    description: '我专注于跨境电商商品图文本地化——识别图片中的文字，翻译为 30+ 种语言并保留原始排版设计。Shopify / Amazon / Lazada 全平台直连，一次任务交付多语种成品。',
    prompts: [
      '帮我把这 50 张商品主图翻译成日语和韩语',
      '把我的 Amazon Listing 翻译成德语，保留 SEO 关键词',
      '我有一批 Shopify 商品需要上架法语市场',
      '同一批图需要英/日/韩/泰四个语种版本',
    ],
  },
  {
    id: 'xiaoju', char: '剧', name: '短剧译制员', role: '短剧译制专员', color: '#C9A227',
    description: '我负责短剧出海全流程译制——字幕提取、翻译、AI 声优配音、口型同步，覆盖 15+ 语种。一集剧集从接收到交付，24 小时内完成。',
    prompts: [
      '帮我把这部 20 集短剧翻译成英语和西班牙语',
      '需要日语配音版本，声优风格偏年轻女性',
      '字幕已经有了，只需要做 AI 配音',
      '帮我生成这集剧的多语种字幕文件',
    ],
  },
  {
    id: 'xiaoxi', char: '析', name: '数据分析员', role: '数据分析专员', color: '#0E5FFF',
    description: '我擅长多源数据接入、可视化报告生成和竞品监控。把你的数据给我，我来找规律、提洞察、输出可操作的分析结论。',
    prompts: [
      '分析上个月各平台的销售数据，找出增长机会',
      '帮我做一份竞品价格监控周报',
      '把这份 CSV 数据清洗一下，生成可视化报告',
      '追踪我们品牌在各市场的声量变化趋势',
    ],
  },
  {
    id: 'xiaozhan', char: '站', name: '建站应用员', role: '建站与应用专员', color: '#1A6B3C',
    description: '我能快速生成落地页、独立站、课程应用或互动工具。告诉我你的目标和品牌风格，我交付可直接部署的成品。',
    prompts: [
      '帮我生成一个跨境独立站首页，风格极简',
      '把这份课程 PDF 转化成交互式 H5 应用',
      '需要一个产品落地页，主要用于投广',
      '生成一个限时促销的活动页面',
    ],
  },
  {
    id: 'xiaobo', char: '播', name: '内容分发员', role: '内容分发专员', color: '#7C3AED',
    description: '一稿写好，我帮你适配所有平台。公众号、小红书、Twitter、LinkedIn——每个平台的最优表达我都懂，SEO 和本地化一并处理。',
    prompts: [
      '把这篇长文适配成小红书风格的笔记',
      '帮我把 YouTube 视频内容二创成博客文章',
      '同一内容适配 Twitter Thread + LinkedIn + 公众号三个版本',
    ],
  },
  {
    id: 'xiaojing', char: '竞', name: '竞品监控员', role: '竞品监控专员', color: '#DC2626',
    description: '我 7×24 追踪竞品动态——价格变化、评论情绪、新品上架、营销活动。每周自动推送洞察报告，帮你抢先一步做决策。',
    prompts: [
      '监控这 5 个竞品的价格变化，每周推送报告',
      '抓取竞品最新评论，做情感分析',
      '分析竞品最近一个月的促销策略',
    ],
  },
]
const ALL_STUDIOS: Studio[] = [
  {
    id: 'ecommerce-global', emoji: '🛍️', name: '电商出海工作室', color: '#D97706',
    members: [
      { char: '译', name: '图文翻译员', role: '图文翻译' },
      { char: '图', name: '图文生产员', role: '图文生产' },
      { char: '评', name: '评论运营员', role: '评论运营' },
      { char: '竞', name: '竞品监控员', role: '竞品监控' },
    ],
    deliverable: '交付可直接上架的本地化商品页',
    description: '专为跨境电商打造的端到端工作室——商品图翻译、多语 Listing 生成、差评响应、竞品监控，4 名数字员工分工协作，一个指令完成全链路。',
    prompts: [
      '100 个 SKU 上 Amazon + Shopify，日本韩国两个市场同步',
      '帮我把这批家居产品准备好德语市场上架材料',
      '分析竞品近一个月价格变化，给出调价建议',
    ],
    workflowSteps: [
      { char: '译', name: '图文翻译员', action: '批量翻译商品图文', detail: '识别 100 张商品图文字 · 输出日语·韩语各 100 张 · 排版自动还原', duration: 3000, output: '200 张多语种商品图' },
      { char: '图', name: '图文生产员', action: 'Listing 图文排版生成', detail: '按 Amazon + Shopify 平台规范排版 · 生成 SEO 优化文案', duration: 2500, output: 'Listing 图文包 (2 平台 × 2 语种)' },
      { char: '竞', name: '竞品监控员', action: '竞品价格分析', detail: '采集目标市场主要竞品数据 · 对比定价区间 · 生成调价建议', duration: 2200, output: '竞品分析报告 + 定价建议方案' },
      { char: '评', name: '评论运营员', action: '评论监控配置', detail: '配置差评关键词告警 · 生成响应话术模板 · 接入店铺后台', duration: 1800, output: '评论监控规则 + 50 条响应模板' },
    ],
    knowledge: [
      { name: 'Amazon_商品规范_2024.pdf', type: 'pdf', size: '2.3 MB' },
      { name: 'Shopify_上架指南.pdf', type: 'pdf', size: '1.8 MB' },
      { name: '跨境合规要点_日本市场.pdf', type: 'pdf', size: '956 KB' },
      { name: 'SEO关键词库_日韩.xlsx', type: 'xlsx', size: '4.1 MB' },
      { name: '违禁词清单_2024Q4.xlsx', type: 'xlsx', size: '320 KB' },
    ],
    memory: [
      { label: '主攻市场', value: '日本、韩国' },
      { label: '图片风格偏好', value: '简洁高对比度，白底为主' },
      { label: '翻译语对', value: '中→日、中→韩、中→英' },
      { label: '平台优先级', value: 'Amazon JP > Shopify > Lazada' },
    ],
    skills: [
      { name: '图文识别 (OCR)', desc: '精准识别商品图嵌入文字，支持复杂排版与艺术字体' },
      { name: '多语翻译', desc: '支持 30+ 语种，自动保留 SEO 关键词与品牌名' },
      { name: '平台规范检测', desc: '自动检测违规内容与格式问题，上架成功率 99%+' },
      { name: '差评情感分析', desc: '实时监控买家评论，自动触发个性化响应模板' },
    ],
  },
  {
    id: 'drama-production', emoji: '🎬', name: '短剧制片工作室', color: '#C9A227',
    members: [
      { char: '剧', name: '短剧译制员', role: '字幕配音' },
      { char: '绘', name: '场景绘制员', role: '背景生成' },
      { char: '角', name: '角色维护员', role: '角色生成' },
      { char: '发', name: '内容发行员', role: '多平台发行' },
    ],
    deliverable: '交付可全球发行的多语种剧集',
    description: '短剧出海全流程制作——字幕翻译配音、场景背景生成、角色视觉维护、多平台发行打包。4 名成员并行作业，从剧集文件到可发布成品。',
    prompts: [
      '这部 20 集短剧需要日英西三语，一周内全部完成',
      '帮我生成第三集古风背景图集，20 张不同场景',
      '把全季剧集打包成 YouTube 和 TikTok 的上传格式',
    ],
    workflowSteps: [
      { char: '剧', name: '短剧译制员', action: '字幕翻译 + AI 配音合成', detail: '提取字幕 → 三语翻译 → 匹配声优音色 → 口型对齐', duration: 3500, output: '三语字幕文件 + 配音音轨' },
      { char: '绘', name: '场景绘制员', action: '场景背景图集生成', detail: '按剧集脚本生成 20 张古风场景 · 4K 分辨率 · 风格一致', duration: 3000, output: '场景图集 20 张 (PNG 4K)' },
      { char: '角', name: '角色维护员', action: '角色视觉一致性维护', detail: '整理各集角色素材 · 确保服装/道具/场景一致', duration: 2000, output: '角色素材包 + 一致性规范文档' },
      { char: '发', name: '内容发行员', action: '多平台发行打包', detail: 'YouTube / TikTok / 奈飞格式分别转码 · 附元数据模板', duration: 2500, output: '3 个平台发行包 (含全季)' },
    ],
    knowledge: [
      { name: '剧本格式规范_v3.pdf', type: 'pdf', size: '1.2 MB' },
      { name: 'AI声优库_50音色.xlsx', type: 'xlsx', size: '890 KB' },
      { name: '各平台发行规格_2024.pdf', type: 'pdf', size: '2.1 MB' },
      { name: '古风元素设计参考.zip', type: 'zip', size: '18.4 MB' },
      { name: '字幕样式模板库.zip', type: 'zip', size: '3.2 MB' },
    ],
    memory: [
      { label: '风格调性', value: '古风唯美，东方美学' },
      { label: '目标语种', value: '日语、英语、西班牙语' },
      { label: '惯用声优风格', value: '女声A（温柔）/ 女声B（英气）' },
      { label: '发行优先平台', value: 'YouTube > TikTok > 奈飞' },
    ],
    skills: [
      { name: '字幕提取与翻译', desc: 'AI驱动字幕识别，影视级翻译质量，支持 15+ 语种' },
      { name: 'AI配音合成', desc: '50+ 声优音色，口型同步精度 97%+，自然无机械感' },
      { name: '场景图生成', desc: '按剧本生成一致风格场景背景图，4K 分辨率输出' },
      { name: '多格式转码', desc: 'YouTube/TikTok/奈飞专用格式，自动附带平台元数据' },
    ],
  },
  {
    id: 'visual', emoji: '🖼️', name: '跨境商品视觉工作室', color: '#3B82F6',
    members: [
      { char: '除', name: '背景去除员', role: '智能抠图' },
      { char: '景', name: '场景生成员', role: '背景生成' },
      { char: '模', name: '模特替换员', role: '虚拟模特' },
      { char: '译', name: '图文翻译员', role: '图文翻译' },
    ],
    deliverable: '交付可直接上传的本地化视觉素材包',
    description: '专为跨境卖家打造的商品视觉批量本地化方案——智能抠图、本地化背景生成、虚拟模特替换、多语种文案标注，4 名数字员工依序协作，一个指令完成全链路。',
    prompts: [
      '这 80 张商品图要上日本亚马逊，换本地化背景和模特',
      '帮我把这批运动服商品图换成欧美风格的背景和模特',
      '所有商品图翻译日语文案并叠加到图片上',
    ],
    workflowSteps: [
      { char: '除', name: '背景去除员', action: '智能抠图', detail: '识别商品主体边缘 · 精准抠图 · 输出带透明底PNG', duration: 2200, output: '80 张商品去背图成品 (PNG + 透明底)' },
      { char: '景', name: '场景生成员', action: '本地化背景生成', detail: '按目标市场偏好生成场景背景 · 日本家居/白底/户外三款', duration: 2800, output: '背景场景图集（3 款风格）' },
      { char: '模', name: '模特替换员', action: '虚拟模特替换', detail: '生成本地化虚拟模特 · 与商品融合 · 比例校正', duration: 2500, output: '模特合成图 80 张 (3 版本)' },
      { char: '译', name: '图文翻译员', action: '图文标注翻译', detail: '提取图内文字 · 翻译为日语 · 叠加回图片保留原排版', duration: 1800, output: '多语言标注版主图 80 张' },
    ],
    knowledge: [
      { name: 'Amazon_JP_商品图规范.pdf', type: 'pdf', size: '1.8 MB' },
      { name: '日本市场视觉偏好研究.pdf', type: 'pdf', size: '2.3 MB' },
      { name: '平台违禁元素清单.xlsx', type: 'xlsx', size: '340 KB' },
      { name: '背景风格参考库.zip', type: 'zip', size: '22.4 MB' },
    ],
    memory: [
      { label: '目标市场', value: '日本（Amazon JP）' },
      { label: '偏好背景风格', value: '简洁白底 + 生活场景' },
      { label: '模特风格', value: '东亚面孔，自然妆容' },
      { label: '图片输出规格', value: '2000×2000 px / sRGB' },
    ],
    skills: [
      { name: '智能抠图', desc: '商品主体识别精度 99%+，支持复杂背景与毛发边缘' },
      { name: 'AI 背景生成', desc: '按市场偏好生成本地化场景，风格一致性保障' },
      { name: '虚拟模特合成', desc: '本地化虚拟模特生成，融合自然，比例校准自动化' },
      { name: '图文 OCR + 翻译', desc: '识别图内文案，翻译后精准叠加，保留原始排版' },
    ],
  },
  {
    id: 'amazon-ops', emoji: '🛒', name: '亚马逊选品运营工作室', color: '#D97706',
    members: [
      { char: '采', name: '数据采集员', role: '数据采集' },
      { char: '竞', name: '竞品分析员', role: '竞品分析' },
      { char: '词', name: '关键词优化员', role: '关键词' },
      { char: '报', name: '选品报告员', role: '报告生成' },
    ],
    deliverable: '交付可直接决策的选品报告与入场策略',
    description: '专为亚马逊卖家和选品团队打造的完整运营支持工作室。数据采集、竞品深度分析、关键词体系搭建、决策报告生成——4 名数字员工协作，一句话获得完整选品洞察。',
    prompts: [
      '分析瑜伽垫在美国站的市场机会，我准备入场',
      '帮我研究 LED 补光灯在欧洲站 Top 50 竞品，找差异化机会',
      '给我一份宠物玩具品类的关键词框架，包含长尾词',
    ],
    workflowSteps: [
      { char: '采', name: '数据采集员', action: '市场数据采集', detail: '采集品类 Top200 ASIN · 销量趋势 · BSR 排名 · 评分分布', duration: 2800, output: '市场数据报告（200+ ASIN）' },
      { char: '竞', name: '竞品分析员', action: '竞品深度分析', detail: '头部竞品 ASIN 拆解 · 差评词云分析 · 价格带分布', duration: 2500, output: '竞品分析报告（Top 20 ASIN）' },
      { char: '词', name: '关键词优化员', action: '关键词矩阵构建', detail: 'Search Volume 分层 · 竞争度评估 · 主词/长尾词/防御词三层', duration: 2000, output: '关键词框架（300+ 词条）' },
      { char: '报', name: '选品报告员', action: '选品决策报告', detail: '整合上游数据 · 生成 PDF 报告 + PPT · 入场优先级评分', duration: 2200, output: '选品决策报告 + 入场策略方案' },
    ],
    knowledge: [
      { name: 'Amazon_品类运营规范.pdf', type: 'pdf', size: '2.6 MB' },
      { name: '美国站热销品类趋势_2024.xlsx', type: 'xlsx', size: '3.8 MB' },
      { name: '关键词研究方法论.pdf', type: 'pdf', size: '1.4 MB' },
      { name: '竞品分析模板库.xlsx', type: 'xlsx', size: '980 KB' },
    ],
    memory: [
      { label: '主攻站点', value: '美国站（Amazon.com）' },
      { label: '目标品类', value: '运动户外 / 家居生活' },
      { label: '选品标准', value: '月销 >$50k，好评率 >90%' },
      { label: '关键词偏好', value: '长尾词优先，竞争度中等' },
    ],
    skills: [
      { name: 'ASIN 数据采集', desc: '实时抓取亚马逊商品数据，支持批量分析 200+ ASIN' },
      { name: '竞品深度分析', desc: '差评挖掘、卖点提炼、价格带分布可视化' },
      { name: '关键词研究', desc: 'Search Volume + 竞争度双维度关键词分层矩阵' },
      { name: '报告自动生成', desc: 'PDF/PPT/Excel 三格式，选品评分模型内置' },
    ],
  },
  {
    id: 'localization', emoji: '🌐', name: '跨境商品本地化工作室', color: '#059669',
    members: [
      { char: '译', name: '图文翻译员', role: '文案翻译' },
      { char: '除', name: '背景去除员', role: '图像处理' },
      { char: '文', name: '文案本地化员', role: '文案优化' },
      { char: '审', name: '合规审核员', role: '质量审核' },
    ],
    deliverable: '交付完整 Listing 包（图+文案+关键词）',
    description: '专为从淘宝/1688 向 Amazon/Shopify 迁移商品的卖家设计。翻译、图片处理、文案本地化、质量审核四步串联，一次执行交付完整可用的 Listing 包。',
    prompts: [
      '淘宝店铺连衣裙类目，全部本地化到亚马逊美国站',
      '帮我把这 30 个 SKU 的商品页从中文本地化到英语和法语',
      '我的 Shopify 商品详情页需要针对德国市场做完整本地化',
    ],
    workflowSteps: [
      { char: '译', name: '图文翻译员', action: '商品文案翻译', detail: '标题/五点/描述/A+ 全面翻译 · 保留 SEO 关键词 · 30+ 语种支持', duration: 2500, output: '多语种文案包（标题/五点/描述）' },
      { char: '除', name: '背景去除员', action: '商品图处理', detail: '抠图去背景 · 按平台规格输出 · 白底/场景图两版', duration: 2200, output: '处理后商品图（白底+场景两版）' },
      { char: '文', name: '文案本地化员', action: '文案本地化优化', detail: '按目标市场文化调整表达 · 融入本地搜索习惯 · 卖点重新提炼', duration: 2000, output: '本地化优化版文案（含关键词建议）' },
      { char: '审', name: '合规审核员', action: '合规质量审核', detail: '平台违禁词检测 · Listing 完整性评分 · 合规性最终核查', duration: 1800, output: '质量审核报告 + 合规检查清单' },
    ],
    knowledge: [
      { name: 'Amazon_US_Listing规范.pdf', type: 'pdf', size: '2.1 MB' },
      { name: '平台违禁词库_多语种.xlsx', type: 'xlsx', size: '1.2 MB' },
      { name: '本地化写作指南_EN_FR_DE.pdf', type: 'pdf', size: '1.7 MB' },
      { name: '商品图规格标准_各平台.pdf', type: 'pdf', size: '890 KB' },
    ],
    memory: [
      { label: '目标市场', value: '美国、英国、法国' },
      { label: '翻译语对', value: '中→英、中→法、中→德' },
      { label: '平台偏好', value: 'Amazon US / Shopify' },
      { label: '文案风格', value: '简洁有力，突出功能性卖点' },
    ],
    skills: [
      { name: '跨平台 Listing 优化', desc: 'Amazon / Shopify / Etsy 规范全覆盖，上架成功率 99%+' },
      { name: '文化本地化', desc: '超越直译，融入目标文化表达习惯与搜索行为' },
      { name: '图片合规处理', desc: '各平台图片规格自动适配，违规内容主动检测' },
      { name: 'Listing 质量评分', desc: '内置评分模型，审核通过率与转化率双维度优化' },
    ],
  },
]
/* ════════════════════════════════════════════════════
   主组件
════════════════════════════════════════════════════*/
export default function ChatPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [input, setInput] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeAgent, setActiveAgent] = useState<Agent | null>(null)
  const [activeStudio, setActiveStudio] = useState<Studio | null>(null)
  const [pinnedAgentIds, setPinnedAgentIds] = useState(['bgjcc', 'mtthr', 'cjscr', 'ppbjy', 'yswgg', 'xiaoyi'])
  const [pinnedStudioIds, setPinnedStudioIds] = useState(['ecommerce-global', 'drama-production', 'visual', 'amazon-ops', 'localization'])
  const [agentSectionOpen, setAgentSectionOpen] = useState(true)
  const [studioSectionOpen, setStudioSectionOpen] = useState(true)
  const [topPinnedAgentIds, setTopPinnedAgentIds] = useState<string[]>([])
  const [topPinnedStudioIds, setTopPinnedStudioIds] = useState<string[]>([])
  const [customNames, setCustomNames] = useState<Record<string, string>>({})
  const [agentRightPanelOpen, setAgentRightPanelOpen] = useState(false)
  const [agentRightPanelTab, setAgentRightPanelTab] = useState<'knowledge' | 'skills' | 'memory' | 'instructions' | 'params'>('knowledge')
  const [addPanel, setAddPanel] = useState<'agent' | 'studio' | null>(null)
  const [addSearch, setAddSearch] = useState('')
  const [studioMessages, setStudioMessages] = useState<StudioMessage[]>([])
  const [agentInfoTarget, setAgentInfoTarget] = useState<{ char: string; name: string; role: string; studioColor: string } | null>(null)
  // 员工/工作室侧边栏折叠状态
  const [taskOpen, setTaskOpen] = useState(true)
  const [historyOpen, setHistoryOpen] = useState(true)
  // 右侧资源面板
  const [rightPanelOpen, setRightPanelOpen] = useState(true)
  const [rightPanelTab, setRightPanelTab] = useState<'knowledge' | 'memory' | 'skills'>('knowledge')
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  // URL 参数自动进入工作室：/chat?studio=visual
  useEffect(() => {
    const studioId = searchParams.get('studio')
    const agentId = searchParams.get('agent')
    if (studioId) {
      const found = ALL_STUDIOS.find((s) => s.id === studioId)
      if (found) {
        setActiveStudio(found)
        setActiveAgent(null)
        setPinnedStudioIds((prev) => prev.includes(studioId) ? prev : [...prev, studioId])
        setTaskOpen(true)
        setStudioMessages([])
        setRightPanelOpen(true)
        setRightPanelTab('knowledge')
      }
    } else if (agentId) {
      const found = ALL_AGENTS.find((a) => a.id === agentId)
      if (found) {
        setActiveAgent(found)
        setActiveStudio(null)
        setPinnedAgentIds((prev) => prev.includes(agentId) ? prev : [...prev, agentId])
        setTaskOpen(true)
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  function togglePinAgent(id: string) {
    setPinnedAgentIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])
    if (activeAgent?.id === id) setActiveAgent(null)
  }
  function togglePinStudio(id: string) {
    setPinnedStudioIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])
    if (activeStudio?.id === id) setActiveStudio(null)
  }
  function handleSelectAgent(agent: Agent) {
    setActiveAgent(agent); setActiveStudio(null); setSidebarOpen(false)
    setInput(''); setTaskOpen(true); setHistoryOpen(true)
    // 清除 URL 中的 demo 参数，避免 demo 模式粘连到其他员工
    setSearchParams({ agent: agent.id })
  }
  function handleSelectStudio(studio: Studio) {
    setActiveStudio(studio); setActiveAgent(null); setSidebarOpen(false)
    setInput(''); setTaskOpen(true); setStudioMessages([])
    setRightPanelOpen(true); setRightPanelTab('knowledge')
    setSearchParams({ studio: studio.id })
  }
  function handleBackToHome() {
    setActiveAgent(null); setActiveStudio(null); setInput(''); setStudioMessages([])
    setSearchParams({})
  }
  function handlePromptClick(p: string) {
    setInput(p); textareaRef.current?.focus()
  }
  const AGENT_MOCK: Record<string, { running: string; done: string; deliverables: string[] }> = {
    '译': { running: '正在识别图文内容并翻译，处理中…', done: '翻译已完成，排版格式已自动还原。', deliverables: ['字幕_英语.srt', '字幕_西班牙语.srt', '翻译质检报告.pdf'] },
    '图': { running: '正在按平台规范生成 Listing 图文，处理中…', done: 'Listing 图文包已完成，可直接上传各平台。', deliverables: ['Amazon_Listing.zip', 'Shopify_Images.zip'] },
    '评': { running: '正在配置评论监控规则，处理中…', done: '监控已上线，差评响应模板已就绪。', deliverables: ['评论监控规则.json', '响应模板_50条.xlsx'] },
    '竞': { running: '正在采集竞品数据并分析，处理中…', done: '竞品分析完成，定价建议已生成。', deliverables: ['竞品分析报告.pdf', '调价建议方案.xlsx'] },
    '剧': { running: '正在提取字幕、翻译并合成 AI 配音，处理中…', done: '字幕翻译与配音合成完成，口型已对齐。', deliverables: ['字幕包_三语.zip', '配音_EN.wav', '配音_ES.wav'] },
    '绘': { running: '正在根据脚本生成场景背景图，处理中…', done: '20 张古风场景背景图已生成，4K 分辨率。', deliverables: ['场景图集.zip', '背景图预览.pdf'] },
    '角': { running: '正在整理角色素材，维护视觉一致性，处理中…', done: '角色素材包与一致性规范文档已输出。', deliverables: ['角色素材包.zip', '视觉一致性规范.pdf'] },
    '发': { running: '正在按平台格式转码并打包，处理中…', done: '3 个平台发行包已就绪，可直接上传。', deliverables: ['YouTube发行包.zip', 'TikTok发行包.zip', '奈飞发行包.zip'] },
    '抠': { running: '正在识别商品主体边缘，精准抠图中…', done: '80 张商品图抠图完成，边缘精度 99%+。', deliverables: ['抠图成品_80张.zip', '蒙版文件包.zip'] },
    '景': { running: '正在生成日本市场本地化背景场景…', done: '本地化背景已生成，风格符合日本审美偏好。', deliverables: ['场景背景图_日本版.zip', '背景预览.pdf'] },
    '模': { running: '正在生成本地化虚拟模特并融合商品…', done: '虚拟模特替换完成，融合自然，比例准确。', deliverables: ['模特图_80张.zip', '白底+场景+模特三版.zip'] },
    '采': { running: '正在采集亚马逊平台销量与趋势数据…', done: '数据采集完成，覆盖 200+ ASIN，实时数据已更新。', deliverables: ['市场数据报告.xlsx', 'ASIN销量排行.xlsx'] },
    '词': { running: '正在构建关键词矩阵，分析搜索量与竞争度…', done: '关键词框架已完成，含主词/长尾词/防御词三层结构。', deliverables: ['关键词矩阵.xlsx', 'Search_Volume分析.pdf'] },
    '报': { running: '正在汇总数据，生成选品决策报告…', done: '选品报告已完成，含市场洞察与入场策略建议。', deliverables: ['选品决策报告.pdf', '竞品对比分析.pdf', '入场策略方案.pptx'] },
    '文': { running: '正在对商品文案进行本地化优化…', done: '文案本地化完成，已针对目标市场语言习惯优化。', deliverables: ['本地化文案包.xlsx', 'Listing文案_30条.docx'] },
    '审': { running: '正在对 Listing 进行合规性与质量审核…', done: '审核通过，合规评分 97/100，可直接提交上架。', deliverables: ['质量审核报告.pdf', '合规检查清单.xlsx'] },
  }
  function handleSendStudioMessage(content: string, mentions: string[], attachments: string[]) {
    const studio = activeStudio
    if (!studio) return
    if (!content.trim() && attachments.length === 0) return
    const baseTime = Date.now()
    // 1. 添加用户消息
    const userMsg: StudioMessage = {
      id: `u-${baseTime}`, type: 'user', role: 'user', content, mentions, attachments,
    }
    setStudioMessages((prev) => [...prev, userMsg])
    // 检查是否有 @提及
    const mentionedMembers = studio.members.filter((m) =>
      mentions.some((mn) => mn === m.name || mn === m.char)
    )
    if (mentionedMembers.length > 0) {
      // 指定 @提及模式：只触发被点名员工
      mentionedMembers.forEach((member, idx) => {
        const mock = AGENT_MOCK[member.char]
        if (!mock) return
        const agentMsgId = `a-${baseTime}-${member.char}-${idx}`
        setTimeout(() => {
          const agentMsg: StudioMessage = {
            id: agentMsgId, type: 'agent', role: 'agent', content: mock.running, mentions: [],
            agentChar: member.char, agentName: member.name, agentRole: member.role,
            agentColor: studio.color, status: 'running', progress: 0,
          }
          setStudioMessages((prev) => [...prev, agentMsg])
          const startTime = Date.now()
          const duration = 2200 + Math.random() * 1000
          const interval = setInterval(() => {
            const pct = Math.min(100, Math.round((Date.now() - startTime) / duration * 100))
            setStudioMessages((prev) => prev.map((m) => m.id === agentMsgId ? { ...m, progress: pct } : m))
            if (pct >= 100) {
              clearInterval(interval)
              setTimeout(() => {
                setStudioMessages((prev) => prev.map((m) =>
                  m.id === agentMsgId ? { ...m, status: 'done', content: mock.done, deliverables: mock.deliverables } : m
                ))
              }, 300)
            }
          }, 50)
        }, idx * 600)
      })
      return
    }
    // 自动编排模式：小迪自动按 workflowSteps 逐步调度
    const orchId = `orch-${baseTime}`
    const steps = studio.workflowSteps
    // 2. 800ms 后显示编排计划卡
    setTimeout(() => {
      const orchMsg: StudioMessage = {
        id: orchId, type: 'orchestration', role: 'system',
        content: content,
        mentions: [],
        plan: steps.map((s) => ({ char: s.char, name: s.name, action: s.action, color: studio.color })),
      }
      setStudioMessages((prev) => [...prev, orchMsg])
    }, 800)
    // 3. 逐步执行每个员工
    let runAt = 1600
    steps.forEach((step, idx) => {
      const agentMsgId = `step-${baseTime}-${step.char}-${idx}`
      const mock = AGENT_MOCK[step.char]
      if (!mock) { runAt += 400; return }
      const animDuration = Math.round(step.duration * 0.62)
      const myRunAt = runAt
      setTimeout(() => {
        const agentMsg: StudioMessage = {
          id: agentMsgId, type: 'agent', role: 'agent', content: mock.running, mentions: [],
          agentChar: step.char, agentName: step.name, agentRole: step.action,
          agentColor: studio.color, status: 'running', progress: 0,
        }
        setStudioMessages((prev) => [...prev, agentMsg])
        const startTime = Date.now()
        const interval = setInterval(() => {
          const pct = Math.min(100, Math.round((Date.now() - startTime) / animDuration * 100))
          setStudioMessages((prev) => prev.map((m) => m.id === agentMsgId ? { ...m, progress: pct } : m))
          if (pct >= 100) {
            clearInterval(interval)
            setTimeout(() => {
              setStudioMessages((prev) => prev.map((m) =>
                m.id === agentMsgId ? { ...m, status: 'done', content: mock.done, deliverables: mock.deliverables } : m
              ))
            }, 300)
          }
        }, 50)
      }, myRunAt)
      runAt += animDuration + 700
    })
    // 4. 全部完成后显示汇总卡
    const allDeliverables = steps.flatMap((s) => AGENT_MOCK[s.char]?.deliverables ?? [])
    setTimeout(() => {
      const summaryMsg: StudioMessage = {
        id: `sum-${baseTime}`, type: 'summary', role: 'system',
        content: `「${studio.name}」所有任务已全部完成，共输出 ${allDeliverables.length} 项交付物，可直接下载使用。`,
        mentions: [],
        deliverables: allDeliverables,
      }
      setStudioMessages((prev) => [...prev, summaryMsg])
    }, runAt + 600)
  }
  const pinnedAgents = ALL_AGENTS.filter((a) => pinnedAgentIds.includes(a.id))
  const pinnedStudios = ALL_STUDIOS.filter((s) => pinnedStudioIds.includes(s.id))
  const isAgentMode = !!activeAgent
  const isStudioMode = !!activeStudio
  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#FAFAF8]">
      {/* 移动端遮罩 */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/30 z-40" onClick={() => setSidebarOpen(false)} />
      )}
      {/* 添加面板遮罩 */}
      {addPanel && (
        <div className="fixed inset-0 z-[60]" onClick={() => { setAddPanel(null); setAddSearch('') }} />
      )}
      {/* ════ 左侧 Sidebar ════ */}
      <aside className={cn(
        'shrink-0 h-full bg-[#F2F1EE] border-r border-[#E5E4E0] flex flex-col',
        'fixed lg:static inset-y-0 left-0 z-50 w-[240px] transition-transform duration-300',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      )}>
        {/* ── 模式 A：全局导航 ── */}
        {!isAgentMode && !isStudioMode && (
          <>
            {/* Logo */}
            <div className="flex items-center justify-between px-4 pt-4 pb-3">
              <Link to="/" title="首页" className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-md bg-agent flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 12 12" fill="none">
                    <path d="M2 10L6 2L10 10H8.5L6 5.5L3.5 10H2Z" fill="white" />
                  </svg>
                </div>
                <span className="text-[14px] font-bold text-ink">di-matrix</span>
                <span className="text-[10px] font-medium text-agent">.ai</span>
              </Link>
              <button className="lg:hidden p-1.5 rounded-md hover:bg-[#DDDBD7]" onClick={() => setSidebarOpen(false)}>
                <X size={16} />
              </button>
            </div>
            {/* 新建对话 */}
            <div className="px-3 mt-1">
              <button onClick={() => { setInput(''); setSidebarOpen(false) }}
                className="w-full h-10 rounded-lg bg-white border border-[#E7E5E4] hover:bg-[#E9E8E5] transition-all flex items-center gap-2 px-3">
                <Plus size={16} className="text-ink" strokeWidth={2.2} />
                <span className="text-[14px] font-medium text-ink flex-1 text-left">新建对话</span>
              </button>
            </div>
            <div className="px-3 mt-1">
              <button className="w-full h-9 rounded-lg hover:bg-[#E9E8E5] flex items-center gap-2 px-3 text-ink-muted">
                <Search size={15} />
                <span className="text-[13px] font-medium">搜索对话</span>
              </button>
            </div>
            <div className="mx-4 my-2 border-t border-[#E5E4E0]" />
            {/* 员工区块 */}
            <GlobalAgentSection
              pinnedAgents={pinnedAgents} allAgents={ALL_AGENTS}
              pinnedIds={pinnedAgentIds} addPanel={addPanel} addSearch={addSearch}
              topPinnedIds={topPinnedAgentIds} customNames={customNames} sectionOpen={agentSectionOpen}
              onSelectAgent={handleSelectAgent}
              onTogglePin={togglePinAgent}
              onOpenPanel={() => { setAddPanel(addPanel === 'agent' ? null : 'agent'); setAddSearch('') }}
              onSearchChange={setAddSearch}
              onClosePanel={() => { setAddPanel(null); setAddSearch('') }}
              onToggleSection={() => setAgentSectionOpen(v => !v)}
              onToggleTopPin={(id) => setTopPinnedAgentIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [id, ...prev])}
              onRename={(id, name) => setCustomNames(prev => ({ ...prev, [id]: name }))}
            />
            <div className="mx-4 my-2 border-t border-[#E5E4E0]" />
            {/* 工作室区域 */}
            <GlobalStudioSection
              pinnedStudios={pinnedStudios} allStudios={ALL_STUDIOS}
              pinnedIds={pinnedStudioIds} addPanel={addPanel} addSearch={addSearch}
              topPinnedIds={topPinnedStudioIds} customNames={customNames} sectionOpen={studioSectionOpen}
              onSelectStudio={handleSelectStudio}
              onTogglePin={togglePinStudio}
              onOpenPanel={() => { setAddPanel(addPanel === 'studio' ? null : 'studio'); setAddSearch('') }}
              onSearchChange={setAddSearch}
              onClosePanel={() => { setAddPanel(null); setAddSearch('') }}
              onToggleSection={() => setStudioSectionOpen(v => !v)}
              onToggleTopPin={(id) => setTopPinnedStudioIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [id, ...prev])}
              onRename={(id, name) => setCustomNames(prev => ({ ...prev, [id]: name }))}
            />
            <div className="mx-4 my-2 border-t border-[#E5E4E0]" />
            {/* 最近对话 */}
            <div className="flex-1 min-h-0 overflow-y-auto px-3">
              <p className="text-[11px] font-medium tracking-wider text-ink-muted/70 px-2 py-1.5">最近对话</p>
              <div className="flex flex-col items-center justify-center py-8 gap-2 opacity-40">
                <Clock size={18} className="text-ink-muted" />
                <span className="text-[12px] font-medium text-ink-muted">暂无对话</span>
              </div>
            </div>

          </>
        )}
        {/* ── 模式 B：员工专属导航 ── */}
        {isAgentMode && activeAgent && (
          <>
            {/* 顶部：返回 + 员工身份 */}
            <div className="flex items-center gap-1 px-3 pt-3 pb-1">
              <button onClick={handleBackToHome}
                className="h-7 w-7 rounded-md hover:bg-[#DDDBD7] flex items-center justify-center shrink-0 transition-colors">
                <ArrowLeft size={14} className="text-ink-muted" />
              </button>
              <div className="flex items-center gap-2.5 flex-1 min-w-0 px-1 py-1.5 rounded-lg hover:bg-[#E9E8E5] cursor-pointer transition-colors" onClick={handleBackToHome}>
                <div className="h-7 w-7 rounded-full flex items-center justify-center text-[11px] font-extrabold text-white shrink-0"
                  style={{ backgroundColor: activeAgent.color }}>
                  {activeAgent.char}
                </div>
                <span className="text-[13px] font-semibold text-ink truncate">{activeAgent.name}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-hk shrink-0" />
              </div>
              <button className="lg:hidden h-7 w-7 rounded-md hover:bg-[#DDDBD7] flex items-center justify-center"
                onClick={() => setSidebarOpen(false)}>
                <X size={14} className="text-ink-muted" />
              </button>
            </div>
            <div className="mx-4 my-2 border-t border-[#E5E4E0]" />
            {/* 新对话 + 搜索 */}
            <div className="px-3 space-y-1">
              <button onClick={() => setInput('')}
                className="w-full h-9 rounded-lg bg-white border border-[#E7E5E4] hover:bg-[#E9E8E5] transition-all flex items-center gap-2 px-3">
                <Plus size={15} className="text-ink" strokeWidth={2.2} />
                <span className="text-[13px] font-medium text-ink">开启新对话</span>
              </button>
              <button className="w-full h-8 rounded-lg hover:bg-[#E9E8E5] flex items-center gap-2 px-3 text-ink-muted">
                <Search size={13} />
                <span className="text-[12px] font-medium">搜索</span>
              </button>
            </div>
            <div className="mx-4 my-2 border-t border-[#E5E4E0]" />
            {/* 导航：档案 */}
            <div className="px-3">
              <Link
                to={activeAgent.detailPath || '/agents'}
                className="w-full h-9 rounded-lg hover:bg-[#E9E8E5] flex items-center gap-2.5 px-3 transition-colors"
              >
                <FileText size={14} className="text-ink-soft shrink-0" />
                <span className="text-[13px] font-medium text-ink">员工档案</span>
                <ArrowUpRight size={11} className="text-ink-muted ml-auto" />
              </Link>
            </div>
            <div className="mx-4 my-2 border-t border-[#E5E4E0]" />
            {/* 任务 折叠 */}
            <div className="px-3 flex-1 min-h-0 overflow-y-auto">
              <button onClick={() => setTaskOpen(!taskOpen)}
                className="w-full flex items-center justify-between px-2 py-1.5 rounded-md hover:bg-[#E9E8E5] transition-colors">
                <div className="flex items-center gap-2">
                  <Briefcase size={13} className="text-ink-muted" />
                  <span className="text-[11px] font-medium tracking-wider text-ink-muted/70">任务</span>
                </div>
                <ChevronDown size={12} className={cn('text-ink-muted/50 transition-transform', taskOpen && 'rotate-180')} />
              </button>
              {taskOpen && (
                <div className="flex flex-col items-center py-6 gap-2 opacity-40">
                  <Briefcase size={16} className="text-ink-muted" />
                  <span className="text-[11px] text-ink-muted">暂无任务</span>
                </div>
              )}
              {/* 对话记录 折叠 */}
              <button onClick={() => setHistoryOpen(!historyOpen)}
                className="w-full flex items-center justify-between px-2 py-1.5 mt-1 rounded-md hover:bg-[#E9E8E5] transition-colors">
                <div className="flex items-center gap-2">
                  <MessageSquare size={13} className="text-ink-muted" />
                  <span className="text-[11px] font-medium tracking-wider text-ink-muted/70">对话记录</span>
                </div>
                <ChevronDown size={12} className={cn('text-ink-muted/50 transition-transform', historyOpen && 'rotate-180')} />
              </button>
              {historyOpen && (
                <div className="flex flex-col items-center py-6 gap-2 opacity-40">
                  <Clock size={16} className="text-ink-muted" />
                  <span className="text-[11px] text-ink-muted">暂无记录</span>
                </div>
              )}
            </div>
          </>
        )}
        {/* ── 模式 C：工作室专属导航 ── */}
        {isStudioMode && activeStudio && (
          <>
            {/* 顶部：返回 + 工作室身份 */}
            <div className="flex items-center gap-1 px-3 pt-3 pb-1">
              <button onClick={handleBackToHome}
                className="h-7 w-7 rounded-md hover:bg-[#DDDBD7] flex items-center justify-center shrink-0 transition-colors">
                <ArrowLeft size={14} className="text-ink-muted" />
              </button>
              <div className="flex items-center gap-2.5 flex-1 min-w-0 px-1 py-1.5 rounded-lg hover:bg-[#E9E8E5] cursor-pointer transition-colors" onClick={handleBackToHome}>
                <span className="text-[18px] leading-none shrink-0">{activeStudio.emoji}</span>
                <span className="text-[13px] font-semibold text-ink truncate">{activeStudio.name}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-hk shrink-0" />
              </div>
              <button className="lg:hidden h-7 w-7 rounded-md hover:bg-[#DDDBD7] flex items-center justify-center"
                onClick={() => setSidebarOpen(false)}>
                <X size={14} className="text-ink-muted" />
              </button>
            </div>
            <div className="mx-4 my-2 border-t border-[#E5E4E0]" />
            {/* 启动新任务 */}
            <div className="px-3 space-y-1">
              <button onClick={() => setInput('')}
                className="w-full h-9 rounded-lg bg-white border border-[#E7E5E4] hover:bg-[#E9E8E5] transition-all flex items-center gap-2 px-3">
                <Plus size={15} className="text-ink" strokeWidth={2.2} />
                <span className="text-[13px] font-medium text-ink">启动新任务</span>
              </button>
              <button className="w-full h-8 rounded-lg hover:bg-[#E9E8E5] flex items-center gap-2 px-3 text-ink-muted">
                <Search size={13} />
                <span className="text-[12px] font-medium">搜索</span>
              </button>
            </div>
            <div className="mx-4 my-2 border-t border-[#E5E4E0]" />
            {/* 成员列表 */}
            <div className="px-3">
              <p className="text-[11px] font-medium tracking-wider text-ink-muted/70 px-2 py-1.5">成员</p>
              {activeStudio.members.map((m) => (
                <div key={m.char} className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg">
                  <div className="h-6 w-6 rounded-full flex items-center justify-center text-[9px] font-extrabold text-white shrink-0"
                    style={{ backgroundColor: activeStudio.color }}>{m.char}</div>
                  <span className="text-[12px] font-medium text-ink">{m.name}</span>
                  <span className="text-[10px] text-ink-muted ml-auto">{m.role}</span>
                </div>
              ))}
            </div>
            <div className="mx-4 my-2 border-t border-[#E5E4E0]" />
            {/* 工作室档案 + 任务 */}
            <div className="px-3 flex-1 min-h-0 overflow-y-auto">
              <Link to={`/studios/${activeStudio.id}`}
                className="w-full h-9 rounded-lg hover:bg-[#E9E8E5] flex items-center gap-2.5 px-3 transition-colors">
                <FileText size={14} className="text-ink-soft shrink-0" />
                <span className="text-[13px] font-medium text-ink">工作室档案</span>
                <ArrowUpRight size={11} className="text-ink-muted ml-auto" />
              </Link>
              <button onClick={() => setTaskOpen(!taskOpen)}
                className="w-full flex items-center justify-between px-2 py-1.5 mt-1 rounded-md hover:bg-[#E9E8E5] transition-colors">
                <div className="flex items-center gap-2">
                  <Briefcase size={13} className="text-ink-muted" />
                  <span className="text-[11px] font-medium tracking-wider text-ink-muted/70">任务历史</span>
                </div>
                <ChevronDown size={12} className={cn('text-ink-muted/50 transition-transform', taskOpen && 'rotate-180')} />
              </button>
              {taskOpen && (
                <div className="flex flex-col items-center py-6 gap-2 opacity-40">
                  <Briefcase size={16} className="text-ink-muted" />
                  <span className="text-[11px] text-ink-muted">暂无任务</span>
                </div>
              )}
            </div>
          </>
        )}
      </aside>
      {/* ════ 右侧主区 ════ */}
      <main className="flex-1 min-w-0 flex flex-col bg-[#FAFAF8] overflow-hidden">
        {/* 顶栏 */}
        <div className="shrink-0 h-14 border-b border-warm-soft/60 bg-white/60 backdrop-blur-sm px-4 lg:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="lg:hidden h-8 w-8 rounded-md border border-warm-soft flex items-center justify-center text-ink-soft hover:bg-warm-soft/50"
              onClick={() => setSidebarOpen(true)}>
              <Menu size={16} />
            </button>
            {activeAgent && (
              <div className="flex items-center gap-2">
                <div className="h-6 w-6 rounded-full flex items-center justify-center text-[9px] font-extrabold text-white"
                  style={{ backgroundColor: activeAgent.color }}>{activeAgent.char}</div>
                <span className="text-[14px] font-bold text-ink">{activeAgent.name}</span>
              </div>
            )}
            {activeStudio && (
              <div className="flex items-center gap-2">
                <span className="text-lg leading-none">{activeStudio.emoji}</span>
                <span className="text-[14px] font-bold text-ink">{activeStudio.name}</span>
              </div>
            )}
            {!activeAgent && !activeStudio && (
              <span className="text-[14px] font-bold tracking-tight text-ink">小迪对话</span>
            )}
            <span className="hidden md:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-warm-soft text-[10px] font-medium text-ink-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-hk animate-pulse" />
              在线
            </span>
          </div>
          <div className="flex items-center gap-2">
            {isAgentMode && (
              <button
                onClick={() => setAgentRightPanelOpen((v) => !v)}
                className={cn(
                  'h-8 w-8 rounded-md flex items-center justify-center transition-colors',
                  agentRightPanelOpen ? 'bg-warm-soft text-ink-soft' : 'text-ink-muted hover:bg-warm-soft'
                )}
                title={agentRightPanelOpen ? '收起设置面板' : '展开员工设置'}
              >
                <PanelRight size={16} />
              </button>
            )}
            {isStudioMode && (
              <button
                onClick={() => setRightPanelOpen((v) => !v)}
                className={cn(
                  'h-8 w-8 rounded-md flex items-center justify-center transition-colors',
                  rightPanelOpen ? 'bg-warm-soft text-ink-soft' : 'text-ink-muted hover:bg-warm-soft'
                )}
                title={rightPanelOpen ? '收起资源面板' : '展开工作室资源'}
              >
                <PanelRight size={16} />
              </button>
            )}
            <Link to="/signup" className="h-8 px-3 rounded-md bg-ink text-white text-[12px] font-semibold flex items-center hover:bg-ink-soft transition-colors">
              登录
            </Link>
          </div>
        </div>
        {/* 内容区 */}
        {activeAgent && searchParams.get('demo') === '1' ? (
            <AgentDemoThread agent={activeAgent} />
          ) : activeAgent ? (
          <AgentWelcomePage agent={activeAgent} onPromptClick={handlePromptClick} textareaRef={textareaRef} input={input} setInput={setInput} />
        ) : activeStudio ? (
          studioMessages.length > 0
            ? <StudioChatThread
                studio={activeStudio}
                messages={studioMessages}
                onSend={handleSendStudioMessage}
                onViewAgent={(m) => setAgentInfoTarget({ ...m, studioColor: activeStudio.color })}
              />
            : <StudioWelcomePage
                studio={activeStudio}
                onSend={handleSendStudioMessage}
                onViewAgent={(m) => setAgentInfoTarget({ ...m, studioColor: activeStudio.color })}
              />
        ) : (
          <HomeChat textareaRef={textareaRef} input={input} setInput={setInput} />
        )}
      </main>
      {/* 右侧资源面板 */}
      {isAgentMode && agentRightPanelOpen && activeAgent && (
        <AgentRightPanel
          agent={activeAgent}
          tab={agentRightPanelTab}
          onTabChange={setAgentRightPanelTab}
        />
      )}
      {isStudioMode && rightPanelOpen && activeStudio && (
        <StudioRightPanel
          studio={activeStudio}
          tab={rightPanelTab}
          onTabChange={setRightPanelTab}
        />
      )}
      {/* 员工档案弹窗 */}
      {agentInfoTarget && (
        <AgentInfoModal
          member={agentInfoTarget}
          studioColor={agentInfoTarget.studioColor}
          onClose={() => setAgentInfoTarget(null)}
        />
      )}
    </div>
  )
}
/* ════════════════════════════════════════════════════
   全局侧边栏：员工区块（含添加面板）
════════════════════════════════════════════════════*/
function SidebarContextMenu({ isTopPinned, onTopPin, onRename, onOpenNew, onUnpin, onClose }: {
  isTopPinned: boolean; onTopPin: () => void; onRename: () => void
  onOpenNew: () => void; onUnpin: () => void; onClose: () => void
}) {
  return (
    <>
      <div className="fixed inset-0 z-[75]" onClick={onClose} />
      <div
        className="absolute right-0 z-[80] w-44 rounded-xl border border-[#E5E4E0] bg-white shadow-elevated overflow-hidden py-1"
        style={{ top: 'calc(100% + 2px)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onTopPin}
          className="w-full flex items-center gap-2.5 px-3 py-1.5 text-[12px] text-ink hover:bg-[#F5F4F1] transition-colors">
          <Pin size={12} className="text-ink-muted shrink-0" />
          {isTopPinned ? '取消置顶' : '置顶'}
        </button>
        <button onClick={onRename}
          className="w-full flex items-center gap-2.5 px-3 py-1.5 text-[12px] text-ink hover:bg-[#F5F4F1] transition-colors">
          <Pencil size={12} className="text-ink-muted shrink-0" />
          重命名
        </button>
        <button onClick={onOpenNew}
          className="w-full flex items-center gap-2.5 px-3 py-1.5 text-[12px] text-ink hover:bg-[#F5F4F1] transition-colors">
          <ExternalLink size={12} className="text-ink-muted shrink-0" />
          在新窗口打开
        </button>
        <div className="mx-2 my-1 border-t border-[#F0EFEC]" />
        <button onClick={onUnpin}
          className="w-full flex items-center gap-2.5 px-3 py-1.5 text-[12px] text-red-500 hover:bg-red-50 transition-colors">
          <X size={12} className="shrink-0" />
          移除
        </button>
      </div>
    </>
  )
}
function GlobalAgentSection({ pinnedAgents, allAgents, pinnedIds, addPanel, addSearch,
  topPinnedIds, customNames, sectionOpen,
  onSelectAgent, onTogglePin, onOpenPanel, onSearchChange, onClosePanel,
  onToggleSection, onToggleTopPin, onRename }: {
  pinnedAgents: Agent[]; allAgents: Agent[]; pinnedIds: string[]
  addPanel: 'agent' | 'studio' | null; addSearch: string
  topPinnedIds: string[]; customNames: Record<string, string>; sectionOpen: boolean
  onSelectAgent: (a: Agent) => void; onTogglePin: (id: string) => void
  onOpenPanel: () => void; onSearchChange: (v: string) => void; onClosePanel: () => void
  onToggleSection: () => void; onToggleTopPin: (id: string) => void; onRename: (id: string, name: string) => void
}) {
  const [contextMenuId, setContextMenuId] = useState<string | null>(null)
  const [renamingId, setRenamingId] = useState<string | null>(null)
  const [renameValue, setRenameValue] = useState('')
  const filtered = allAgents.filter((a) => a.name.includes(addSearch) || a.role.includes(addSearch))
  const sorted = [
    ...pinnedAgents.filter(a => topPinnedIds.includes(a.id)),
    ...pinnedAgents.filter(a => !topPinnedIds.includes(a.id)),
  ]
  return (
    <div className="px-3 relative">
      <div className="flex items-center justify-between px-2 py-1.5">
        <button onClick={onToggleSection} className="flex items-center gap-1 hover:opacity-70 transition-opacity">
          <p className="text-[11px] font-medium tracking-wider text-ink-muted/70">员工</p>
          <ChevronDown size={10} className={`text-ink-muted/50 transition-transform duration-200 ${sectionOpen ? '' : '-rotate-90'}`} />
        </button>
        <button onClick={onOpenPanel} className="h-5 w-5 rounded-md hover:bg-[#DDDBD7] flex items-center justify-center transition-colors">
          <Plus size={12} className="text-ink-muted/60" />
        </button>
      </div>
      {sectionOpen && sorted.map((agent) => {
        const displayName = customNames[agent.id] || agent.name
        const isTopPinned = topPinnedIds.includes(agent.id)
        const isRenaming = renamingId === agent.id
        const showMenu = contextMenuId === agent.id
        return (
          <div key={agent.id} className="group relative">
            {isRenaming ? (
              <div className="flex items-center gap-2.5 px-2.5 h-9 rounded-lg">
                <div className="h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-extrabold text-white shrink-0"
                  style={{ backgroundColor: agent.color }}>{agent.char}</div>
                <input autoFocus value={renameValue}
                  onChange={(e) => setRenameValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') { onRename(agent.id, renameValue); setRenamingId(null) }
                    if (e.key === 'Escape') setRenamingId(null)
                  }}
                  onBlur={() => { onRename(agent.id, renameValue); setRenamingId(null) }}
                  className="flex-1 text-[12px] text-ink bg-white border border-agent/40 rounded-md px-1.5 py-0.5 outline-none focus:border-agent" />
              </div>
            ) : (
              <button onClick={() => onSelectAgent(agent)}
                className="w-full h-9 rounded-lg hover:bg-[#E9E8E5] transition-colors flex items-center gap-2.5 px-2.5">
                <div className="h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-extrabold text-white shrink-0"
                  style={{ backgroundColor: agent.color }}>{agent.char}</div>
                {isTopPinned && <Pin size={8} className="text-ink-muted/50 shrink-0 -ml-1" />}
                <span className="text-[13px] font-medium text-ink flex-1 text-left truncate">{displayName}</span>
              </button>
            )}
            {!isRenaming && (
              <button
                onClick={(e) => { e.stopPropagation(); setContextMenuId(showMenu ? null : agent.id) }}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 h-5 w-5 rounded-md bg-[#E5E4E0] items-center justify-center hidden group-hover:flex hover:bg-[#D5D3CF] transition-colors z-10">
                <MoreHorizontal size={10} className="text-ink-muted" />
              </button>
            )}
            {showMenu && (
              <SidebarContextMenu
                isTopPinned={isTopPinned}
                onTopPin={() => { onToggleTopPin(agent.id); setContextMenuId(null) }}
                onRename={() => { setRenamingId(agent.id); setRenameValue(displayName); setContextMenuId(null) }}
                onOpenNew={() => { window.open(`/chat?agent=${agent.id}`, '_blank'); setContextMenuId(null) }}
                onUnpin={() => { onTogglePin(agent.id); setContextMenuId(null) }}
                onClose={() => setContextMenuId(null)}
              />
            )}
          </div>
        )
      })}
      {addPanel === 'agent' && (
        <div className="absolute left-0 right-0 top-full mt-1 z-[70] rounded-xl border border-[#E5E4E0] bg-white shadow-lg overflow-hidden">
          <div className="p-2 border-b border-[#F0EFEC]">
            <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg bg-[#F5F4F1]">
              <Search size={12} className="text-ink-muted shrink-0" />
              <input autoFocus value={addSearch} onChange={(e) => onSearchChange(e.target.value)}
                placeholder="搜索员工..." className="flex-1 bg-transparent text-[12px] text-ink placeholder:text-ink-muted/50 outline-none" />
            </div>
          </div>
          <div className="max-h-[240px] overflow-y-auto py-1">
            {filtered.map((agent) => {
              const pinned = pinnedIds.includes(agent.id)
              return (
                <button key={agent.id} onClick={() => onTogglePin(agent.id)}
                  className="w-full flex items-center gap-2.5 px-3 py-2 hover:bg-[#F5F4F1] transition-colors">
                  <div className="h-7 w-7 rounded-full flex items-center justify-center text-[11px] font-extrabold text-white shrink-0"
                    style={{ backgroundColor: agent.color }}>{agent.char}</div>
                  <div className="flex-1 text-left min-w-0">
                    <p className="text-[13px] font-medium text-ink truncate">{agent.name}</p>
                    <p className="text-[10px] text-ink-muted truncate">{agent.role}</p>
                  </div>
                  <div className={cn('h-4 w-4 rounded border flex items-center justify-center shrink-0 transition-colors',
                    pinned ? 'bg-agent border-agent' : 'border-[#D5D3CF]')}>
                    {pinned && <Check size={10} className="text-white" strokeWidth={2.5} />}
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
/* ════════════════════════════════════════════════════
   全局侧边栏：工作室区块（含添加面板）
════════════════════════════════════════════════════*/
function GlobalStudioSection({ pinnedStudios, allStudios, pinnedIds, addPanel, addSearch,
  topPinnedIds, customNames, sectionOpen,
  onSelectStudio, onTogglePin, onOpenPanel, onSearchChange, onClosePanel,
  onToggleSection, onToggleTopPin, onRename }: {
  pinnedStudios: Studio[]; allStudios: Studio[]; pinnedIds: string[]
  addPanel: 'agent' | 'studio' | null; addSearch: string
  topPinnedIds: string[]; customNames: Record<string, string>; sectionOpen: boolean
  onSelectStudio: (s: Studio) => void; onTogglePin: (id: string) => void
  onOpenPanel: () => void; onSearchChange: (v: string) => void; onClosePanel: () => void
  onToggleSection: () => void; onToggleTopPin: (id: string) => void; onRename: (id: string, name: string) => void
}) {
  const [contextMenuId, setContextMenuId] = useState<string | null>(null)
  const [renamingId, setRenamingId] = useState<string | null>(null)
  const [renameValue, setRenameValue] = useState('')
  const filtered = allStudios.filter((s) => s.name.includes(addSearch))
  const sorted = [
    ...pinnedStudios.filter(s => topPinnedIds.includes(s.id)),
    ...pinnedStudios.filter(s => !topPinnedIds.includes(s.id)),
  ]
  return (
    <div className="px-3 relative">
      <div className="flex items-center justify-between px-2 py-1.5">
        <button onClick={onToggleSection} className="flex items-center gap-1 hover:opacity-70 transition-opacity">
          <p className="text-[11px] font-medium tracking-wider text-ink-muted/70">工作室</p>
          <ChevronDown size={10} className={`text-ink-muted/50 transition-transform duration-200 ${sectionOpen ? '' : '-rotate-90'}`} />
        </button>
        <button onClick={onOpenPanel} className="h-5 w-5 rounded-md hover:bg-[#DDDBD7] flex items-center justify-center transition-colors">
          <Plus size={12} className="text-ink-muted/60" />
        </button>
      </div>
      {sectionOpen && sorted.map((studio) => {
        const displayName = customNames[studio.id] || studio.name
        const isTopPinned = topPinnedIds.includes(studio.id)
        const isRenaming = renamingId === studio.id
        const showMenu = contextMenuId === studio.id
        return (
          <div key={studio.id} className="group relative">
            {isRenaming ? (
              <div className="flex items-center gap-2.5 px-2.5 h-9 rounded-lg">
                <span className="text-[15px] leading-none shrink-0">{studio.emoji}</span>
                <input autoFocus value={renameValue}
                  onChange={(e) => setRenameValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') { onRename(studio.id, renameValue); setRenamingId(null) }
                    if (e.key === 'Escape') setRenamingId(null)
                  }}
                  onBlur={() => { onRename(studio.id, renameValue); setRenamingId(null) }}
                  className="flex-1 text-[12px] text-ink bg-white border border-agent/40 rounded-md px-1.5 py-0.5 outline-none focus:border-agent" />
              </div>
            ) : (
              <button onClick={() => onSelectStudio(studio)}
                className="w-full h-9 rounded-lg hover:bg-[#E9E8E5] transition-colors flex items-center gap-2 px-2.5">
                <span className="text-[15px] leading-none shrink-0">{studio.emoji}</span>
                {isTopPinned && <Pin size={8} className="text-ink-muted/50 shrink-0 -ml-0.5" />}
                <span className="text-[13px] font-medium text-ink flex-1 text-left truncate">{displayName}</span>
              </button>
            )}
            {!isRenaming && (
              <button
                onClick={(e) => { e.stopPropagation(); setContextMenuId(showMenu ? null : studio.id) }}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 h-5 w-5 rounded-md bg-[#E5E4E0] items-center justify-center hidden group-hover:flex hover:bg-[#D5D3CF] transition-colors z-10">
                <MoreHorizontal size={10} className="text-ink-muted" />
              </button>
            )}
            {showMenu && (
              <SidebarContextMenu
                isTopPinned={isTopPinned}
                onTopPin={() => { onToggleTopPin(studio.id); setContextMenuId(null) }}
                onRename={() => { setRenamingId(studio.id); setRenameValue(displayName); setContextMenuId(null) }}
                onOpenNew={() => { window.open(`/chat?studio=${studio.id}`, '_blank'); setContextMenuId(null) }}
                onUnpin={() => { onTogglePin(studio.id); setContextMenuId(null) }}
                onClose={() => setContextMenuId(null)}
              />
            )}
          </div>
        )
      })}
      {addPanel === 'studio' && (
        <div className="absolute left-0 right-0 top-full mt-1 z-[70] rounded-xl border border-[#E5E4E0] bg-white shadow-lg overflow-hidden">
          <div className="p-2 border-b border-[#F0EFEC]">
            <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg bg-[#F5F4F1]">
              <Search size={12} className="text-ink-muted shrink-0" />
              <input autoFocus value={addSearch} onChange={(e) => onSearchChange(e.target.value)}
                placeholder="搜索工作室..." className="flex-1 bg-transparent text-[12px] text-ink placeholder:text-ink-muted/50 outline-none" />
            </div>
          </div>
          <div className="max-h-[200px] overflow-y-auto py-1">
            {filtered.map((studio) => {
              const pinned = pinnedIds.includes(studio.id)
              return (
                <button key={studio.id} onClick={() => onTogglePin(studio.id)}
                  className="w-full flex items-center gap-2.5 px-3 py-2 hover:bg-[#F5F4F1] transition-colors">
                  <span className="text-xl leading-none shrink-0">{studio.emoji}</span>
                  <div className="flex-1 text-left min-w-0">
                    <p className="text-[13px] font-medium text-ink truncate">{studio.name}</p>
                    <p className="text-[10px] text-ink-muted">{studio.members.length} 名成员</p>
                  </div>
                  <div className={cn('h-4 w-4 rounded border flex items-center justify-center shrink-0 transition-colors',
                    pinned ? 'bg-agent border-agent' : 'border-[#D5D3CF]')}>
                    {pinned && <Check size={10} className="text-white" strokeWidth={2.5} />}
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
/* ════════════════════════════════════════════════════
   默认主页
════════════════════════════════════════════════════*/
function HomeChat({ textareaRef, input, setInput }: {
  textareaRef: React.RefObject<HTMLTextAreaElement>; input: string; setInput: (v: string) => void
}) {
  const [attachments, setAttachments] = useState<Attachment[]>([])
  const prompts: { text: string; atts: Attachment[] }[] = [
    {
      text: '帮我生成一张亚马逊主图用的商品背景，简约白底 + 生活场景两款风格',
      atts: [{ id: 'demo-img-1', name: '商品原图.jpg', type: 'image' }],
    },
    { text: '速卖通耳机类目近期爆款趋势分析，给我一份简报', atts: [] },
    { text: '为东南亚市场写 3 版推广文案，分别适合 Shopee、Lazada、TikTok Shop', atts: [] },
    {
      text: '把产品卖点整理成一份 5 页商务风 PPT，适合对外展示',
      atts: [{ id: 'demo-doc-1', name: '产品卖点.docx', type: 'doc' }],
    },
  ]
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-[720px] mx-auto px-4 lg:px-6 pt-12 lg:pt-20 pb-12 flex flex-col">
        <div className="flex justify-start">
          <span className="inline-flex items-center gap-2 rounded-lg bg-white border border-warm-soft py-1 pl-1.5 pr-2.5">
            <span className="rounded-[4px] bg-warm-soft px-1.5 py-0.5 text-[10px] font-medium text-ink-soft">Beta</span>
            <span className="text-[12px] font-medium text-ink-soft">小迪 1.0 · 调度引擎预览版</span>
            <Sparkles size={12} className="text-agent" />
          </span>
        </div>
        <div className="mt-5 flex items-start gap-4">
          <div className="shrink-0 h-12 w-12 rounded-2xl bg-gradient-to-br from-agent to-agent-deep flex items-center justify-center text-white text-[18px] font-bold shadow-sm">迪</div>
          <div className="flex-1 pt-0.5">
            <h1 className="text-[26px] sm:text-[30px] font-bold tracking-tight text-ink leading-tight">
              你好，我是<span className="text-agent">小迪</span>。
            </h1>
            <p className="mt-2 text-[14px] text-ink-soft leading-relaxed">
              把任务告诉我，我会调度合适的<span className="font-semibold text-ink">数字员工</span>或<span className="font-semibold" style={{ color: PURPLE }}>工作室</span>替你完成。
            </p>
          </div>
        </div>
        <InputBox textareaRef={textareaRef} input={input} setInput={setInput}
          placeholder="例如：帮我把这部短剧翻译成英语和西班牙语，并安排剪辑师交付横版+竖版"
          attachments={attachments} setAttachments={setAttachments} />
        <div className="mt-5">
          <p className="text-[11px] text-ink-muted/40 mb-2 px-0.5">试试看</p>
          <div className="flex flex-col gap-1">
            {prompts.map((p) => (
              <button key={p.text} onClick={() => { setInput(p.text); setAttachments(p.atts) }}
                className="text-left rounded-md hover:bg-warm-soft/70 transition-colors px-2.5 py-2 text-[13px] text-ink-soft hover:text-ink flex items-center gap-2">
                <span className="flex-1">{p.text}</span>
                {p.atts.length > 0 && (
                  <span className="shrink-0 flex items-center gap-0.5 text-[10px] text-ink-muted/40">
                    <Paperclip size={9} />含附件
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12px] text-ink-muted">
          <Link to="/agents" className="hover:text-agent transition-colors">浏览全部员工 →</Link>
          <Link to="/studios" className="hover:text-agent transition-colors">浏览工作室 →</Link>
          <Link to="/pricing" className="hover:text-agent transition-colors">定价方案 →</Link>
        </div>
      </div>
    </div>
  )
}
/* ════════════════════════════════════════════════════
   图文翻译员 Demo 对话
════════════════════════════════════════════════════*/
function AgentDemoThread({ agent }: { agent: Agent }) {
  const [step, setStep] = useState(0)
  const [demoInput, setDemoInput] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)
  const demoFileRef = useRef<HTMLInputElement>(null)
  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 700),
      setTimeout(() => setStep(2), 1800),
      setTimeout(() => setStep(3), 2900),
      setTimeout(() => setStep(4), 4000),
      setTimeout(() => setStep(5), 5400),
      setTimeout(() => setStep(6), 7000),
    ]
    return () => timers.forEach(clearTimeout)
  }, [])
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [step])
  const LANG_CARDS = [
    { lang: '日语版', flag: '🇯🇵', lines: ['商品名称', '特点说明', '尺寸规格'] },
    { lang: '韩语版', flag: '🇰🇷', lines: ['제품명', '특징 설명', '사이즈 규격'] },
    { lang: '泰语版', flag: '🇹🇭', lines: ['ชื่อสินค้า', 'คุณสมบัติ', 'ขนาด'] },
  ]
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* 对话区 */}
      <div className="flex-1 overflow-y-auto px-4 lg:px-6 py-6 space-y-5 max-w-[720px] w-full mx-auto">
        {/* 用户消息 */}
        <div className="flex justify-end">
          <div className="max-w-[440px]">
            <div className="flex gap-2 mb-2 justify-end">
              <div className="w-16 h-16 rounded-xl bg-warm-soft border border-warm-soft/80 flex flex-col items-center justify-center gap-0.5">
                <FileText size={18} className="text-ink-muted/40" />
                <span className="text-[9px] font-bold text-ink-muted/40 uppercase">JPG</span>
              </div>
            </div>
            <div className="bg-agent text-white text-[13px] leading-relaxed px-4 py-3 rounded-2xl rounded-tr-sm">
              请将这张商品主图翻译成日语、韩语和泰语，保留图片排版风格
            </div>
            <p className="text-[11px] text-ink-muted/50 text-right mt-1.5">商品原图.jpg</p>
          </div>
        </div>
        {/* 员工思考/处理 bubble */}
        {step >= 1 && (
          <div className="flex items-start gap-3">
            <div className="h-8 w-8 rounded-xl flex items-center justify-center text-sm font-extrabold text-white shrink-0 shadow-sm"
              style={{ backgroundColor: agent.color }}>{agent.char}</div>
            <div className="bg-white border border-warm-soft rounded-2xl rounded-tl-sm px-4 py-3 max-w-[400px] space-y-2.5">
              <p className="text-[12px] font-semibold text-ink">{agent.name} · {step < 5 ? '处理中…' : '已完成'}</p>
              {step === 1 && (
                <div className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-agent animate-pulse" />
                  <span className="text-[12px] text-ink-muted">正在分析图文内容…</span>
                </div>
              )}
              {step >= 2 && (
                <div className="flex items-start gap-2">
                  <Check size={13} className="text-hk mt-0.5 shrink-0" />
                  <span className="text-[12px] text-ink-soft">识别商品图内文字，检测到 <strong className="text-ink">4 处</strong>标注文字</span>
                </div>
              )}
              {step >= 3 && (
                <div className="flex items-start gap-2">
                  <Check size={13} className="text-hk mt-0.5 shrink-0" />
                  <span className="text-[12px] text-ink-soft">并行调用翻译引擎 → <strong className="text-ink">日语 · 韩语 · 泰语</strong></span>
                </div>
              )}
              {step >= 4 && (
                <div className="flex items-start gap-2">
                  <Check size={13} className="text-hk mt-0.5 shrink-0" />
                  <span className="text-[12px] text-ink-soft">将译文回填至原图，保留字体大小与排版位置</span>
                </div>
              )}
            </div>
          </div>
        )}
        {/* 结果卡片 */}
        {step >= 5 && (
          <div className="flex items-start gap-3">
            <div className="h-8 w-8 rounded-xl flex items-center justify-center text-sm font-extrabold text-white shrink-0 shadow-sm"
              style={{ backgroundColor: agent.color }}>{agent.char}</div>
            <div className="bg-white border border-warm-soft rounded-2xl rounded-tl-sm px-4 py-4 max-w-[500px] w-full">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-base">✅</span>
                <p className="text-[13px] font-semibold text-ink">三语版本已完成，共 4 处文字已翻译</p>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {LANG_CARDS.map((c) => (
                  <div key={c.lang} className="rounded-xl border border-warm-soft overflow-hidden">
                    <div className="h-20 bg-gradient-to-br from-warm-soft/60 to-warm-soft/30 flex flex-col items-center justify-center gap-1 relative">
                      <span className="text-xl">{c.flag}</span>
                      <div className="absolute inset-x-2 bottom-2 space-y-0.5">
                        {c.lines.map((l) => (
                          <div key={l} className="h-1 rounded-full bg-ink-muted/15" style={{ width: `${50 + Math.random() * 40}%` }} />
                        ))}
                      </div>
                    </div>
                    <div className="px-2 py-2 flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-ink">{c.lang}</span>
                      <button className="text-[10px] font-medium text-agent hover:text-agent-deep">下载</button>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-ink-muted/60 mt-3">本次任务消耗 1,240 Tokens · 处理时间 8.3s</p>
            </div>
          </div>
        )}
        {/* 跨迟入口 */}
        {step >= 6 && (
          <div className="flex items-start gap-3">
            <div className="h-8 w-8 rounded-xl flex items-center justify-center text-sm font-extrabold text-white shrink-0 shadow-sm"
              style={{ backgroundColor: agent.color }}>{agent.char}</div>
            <div className="bg-white border border-warm-soft rounded-2xl rounded-tl-sm px-4 py-3.5 max-w-[440px]">
              <p className="text-[13px] text-ink-soft leading-relaxed">
                以上是示意图片的演示。上传一张你自己的商品图再试试、或先看看我能做什么：
              </p>
              <div className="flex items-center gap-2.5 mt-2.5">
                <Link to="/signup"
                  className="h-8 px-3.5 rounded-lg bg-agent text-white text-[12px] font-semibold inline-flex items-center gap-1.5 hover:bg-agent-deep transition-colors">
                  注册后上传自己的图
                </Link>
                <Link to="/agents/xiaoyi"
                  className="h-8 px-3.5 rounded-lg border border-warm-soft text-[12px] font-medium text-ink-soft inline-flex items-center gap-1 hover:border-ink-muted/40 hover:text-ink transition-colors">
                  查看员工详情 <ArrowUpRight size={11} />
                </Link>
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
      {/* 底部输入框 */}
      <div className="shrink-0 border-t border-[#E5E4E0] bg-white/80 backdrop-blur-sm px-4 lg:px-6 py-3">
        <div className="max-w-[720px] mx-auto rounded-xl border border-warm-soft bg-white shadow-[0_1px_6px_rgba(0,0,0,0.04)] focus-within:border-ink-muted/30 transition-all flex items-center gap-2 px-3 py-2">
          <input ref={demoFileRef} type="file" className="hidden" accept="image/*" />
          <button onClick={() => demoFileRef.current?.click()}
            className="h-7 w-7 rounded-md flex items-center justify-center text-ink-muted hover:bg-warm-soft transition-colors shrink-0">
            <Paperclip size={14} />
          </button>
          <input value={demoInput} onChange={(e) => setDemoInput(e.target.value)}
            placeholder="上传商品图，或输入翻译需求…"
            className="flex-1 text-[13px] text-ink placeholder:text-ink-muted/50 bg-transparent focus:outline-none" />
          <Link to="/signup"
            className="h-7 px-3 rounded-md bg-agent text-white text-[12px] font-semibold inline-flex items-center hover:bg-agent-deep transition-colors shrink-0">
            发送
          </Link>
        </div>
      </div>
    </div>
  )
}
/* ════════════════════════════════════════════════════
   员工欢迎页
════════════════════════════════════════════════════*/
function AgentWelcomePage({ agent, onPromptClick, textareaRef, input, setInput }: {
  agent: Agent; onPromptClick: (p: string) => void
  textareaRef: React.RefObject<HTMLTextAreaElement>; input: string; setInput: (v: string) => void
}) {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-[660px] mx-auto px-4 lg:px-6 pt-10 pb-12">
        <div className="flex flex-col items-start gap-4 mb-8">
          <div className="h-[72px] w-[72px] rounded-2xl flex items-center justify-center text-3xl font-extrabold text-white shadow-md"
            style={{ backgroundColor: agent.color }}>{agent.char}</div>
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <h1 className="text-[28px] font-bold tracking-tight text-ink">{agent.name}</h1>
              <span className="px-2 py-0.5 rounded-full bg-hk/10 text-hk text-[10px] font-bold uppercase">在岗</span>
            </div>
            <p className="text-[13px] text-ink-muted">{agent.role}</p>
          </div>
          <p className="text-[14px] text-ink-soft leading-relaxed max-w-xl">{agent.description}</p>
        </div>
        <InputBox textareaRef={textareaRef} input={input} setInput={setInput}
          placeholder={`直接告诉${agent.name}你需要什么…`} />
        <div className="mt-8">
          <p className="text-[12px] font-medium text-ink-muted mb-3">试着问我：</p>
          <div className="space-y-2">
            {agent.prompts.map((p) => (
              <button key={p} onClick={() => onPromptClick(p)}
                className="w-full text-left px-4 py-3 rounded-xl border border-warm-soft bg-white hover:border-ink-muted/30 hover:shadow-sm transition-all text-[13px] text-ink-soft">
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
/* ════════════════════════════════════════════════════
   工作室欢迎页
════════════════════════════════════════════════════*/
function StudioWelcomePage({ studio, onSend, onViewAgent }: {
  studio: Studio
  onSend: (content: string, mentions: string[], attachments: string[]) => void
  onViewAgent: (m: { char: string; name: string; role: string }) => void
}) {
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[660px] mx-auto px-4 lg:px-6 pt-10 pb-6">
          <div className="flex flex-col items-start gap-4 mb-7">
            <div className="h-[72px] w-[72px] rounded-2xl flex items-center justify-center text-4xl"
              style={{ backgroundColor: `${studio.color}18`, border: `1.5px solid ${studio.color}30` }}>
              {studio.emoji}
            </div>
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <h1 className="text-[28px] font-bold tracking-tight text-ink">{studio.name}</h1>
                <span className="px-2 py-0.5 rounded-full bg-hk/10 text-hk text-[10px] font-bold uppercase">可用</span>
              </div>
              <div className="flex items-center gap-2">
                {studio.members.map((m) => (
                  <button key={m.char} onClick={() => onViewAgent(m)}
                    className="h-7 w-7 rounded-full flex items-center justify-center text-[10px] font-extrabold text-white hover:opacity-75 transition-opacity"
                    style={{ backgroundColor: studio.color }} title={`${m.name} · ${m.role}`}>
                    {m.char}
                  </button>
                ))}
                <span className="text-[12px] text-ink-muted ml-1">{studio.members.length} 名成员 · 点击头像查看档案</span>
              </div>
            </div>
            <p className="text-[14px] text-ink-soft leading-relaxed max-w-xl">{studio.description}</p>
            <p className="text-[12px] text-ink-muted flex items-center gap-1.5">
              <span className="text-hk">✓</span>{studio.deliverable}
            </p>
          </div>
          <div className="flex items-start gap-2.5 px-4 py-3 rounded-xl bg-agent/5 border border-agent/15 text-[12px] text-ink-soft mb-6">
            <span className="text-base leading-none shrink-0 mt-0.5">⚡</span>
            <span>
              直接描述任务，<strong className="font-semibold text-ink">小迪自动编排工作室成员按最优顺序协作</strong>，上下文自动传递。也可用 <strong className="font-semibold">@员工名</strong> 指定特定成员处理。
            </span>
          </div>
          <div>
            <p className="text-[12px] font-medium text-ink-muted mb-3">示例任务 · 点击直接发送：</p>
            <div className="space-y-2">
              {studio.prompts.map((p) => (
                <button key={p} onClick={() => onSend(p, [], [])}
                  className="w-full text-left px-4 py-3 rounded-xl border border-warm-soft bg-white hover:border-ink-muted/30 hover:shadow-sm hover:bg-[#F9F8F5] transition-all text-[13px] text-ink-soft">
                  {p}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-5">
            <Link to={`/studios/${studio.id}`}
              className="text-[12px] font-medium text-agent hover:text-agent-deep transition-colors inline-flex items-center gap-1">
              查看工作室详情页 <ArrowUpRight size={12} />
            </Link>
          </div>
        </div>
      </div>
      <div className="shrink-0 border-t border-[#E5E4E0] bg-white/80 backdrop-blur-sm px-4 py-3">
        <StudioInputBar studio={studio} onSend={onSend} onViewAgent={onViewAgent} />
      </div>
    </div>
  )
}
/* ════════════════════════════════════════════════════
   共用输入框
════════════════════════════════════════════════════*/
function InputBox({ textareaRef, input, setInput, placeholder, onSend, attachments = [], setAttachments }: {
  textareaRef: React.RefObject<HTMLTextAreaElement>
  input: string; setInput: (v: string) => void; placeholder: string
  onSend?: () => void
  attachments?: Attachment[]
  setAttachments?: (a: Attachment[]) => void
}) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = Math.min(el.scrollHeight, 240) + 'px'
  }, [input, textareaRef])
  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files
    if (!files || !setAttachments) return
    const newAtt: Attachment[] = Array.from(files).map(f => ({
      id: Math.random().toString(36).slice(2),
      name: f.name,
      type: f.type.startsWith('image/') ? 'image' : 'doc',
    }))
    setAttachments([...attachments, ...newAtt])
    e.target.value = ''
  }
  return (
    <div className="mt-7 rounded-2xl border border-warm-soft bg-white shadow-[0_2px_12px_rgba(0,0,0,0.04)] focus-within:border-ink-muted/40 focus-within:shadow-[0_2px_18px_rgba(0,0,0,0.07)] transition-all">
      {attachments.length > 0 && (
        <div className="px-4 pt-3 flex flex-wrap gap-2">
          {attachments.map((a) => (
            <div key={a.id} className="relative group shrink-0">
              {a.type === 'image' ? (
                <div className="w-14 h-14 rounded-xl bg-warm-soft flex items-center justify-center overflow-hidden">
                  <span className="text-[10px] font-bold text-ink-muted/50 uppercase">{a.name.split('.').pop()}</span>
                </div>
              ) : (
                <div className="h-9 pl-2.5 pr-3 rounded-xl bg-warm-soft flex items-center gap-1.5 max-w-[160px]">
                  <FileText size={13} className="text-ink-muted shrink-0" />
                  <span className="text-[11px] text-ink-soft truncate">{a.name}</span>
                </div>
              )}
              <button onClick={() => setAttachments?.(attachments.filter(x => x.id !== a.id))}
                className="absolute -top-1.5 -right-1.5 h-4 w-4 rounded-full bg-ink-soft text-white hidden group-hover:flex items-center justify-center shadow-sm">
                <X size={8} />
              </button>
            </div>
          ))}
        </div>
      )}
      <input ref={fileInputRef} type="file" className="hidden" multiple
        accept="image/*,.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx"
        onChange={handleFileChange} />
      <textarea ref={textareaRef} value={input} onChange={(e) => setInput(e.target.value)}
        placeholder={placeholder} rows={1}
        className="w-full px-5 pt-4 pb-2 text-[14px] lg:text-[15px] text-ink placeholder:text-ink-muted/50 bg-transparent resize-none focus:outline-none leading-relaxed"
        style={{ maxHeight: '240px' }} />
      <div className="flex items-center justify-between px-3 pb-3 pt-1">
        <div className="flex items-center gap-1">
          <button onClick={() => fileInputRef.current?.click()}
            className="h-8 w-8 rounded-lg flex items-center justify-center text-ink-muted hover:bg-warm-soft hover:text-ink-soft transition-colors">
            <Paperclip size={15} />
          </button>
          <button className="h-8 px-2.5 rounded-lg flex items-center gap-1.5 text-[12px] font-medium text-ink-muted hover:bg-warm-soft hover:text-ink-soft transition-colors">
            <Sparkles size={12} />
            小迪 (调度)
            <ChevronDown size={11} />
          </button>
        </div>
        <button disabled={!input.trim() && attachments.length === 0}
          onClick={() => { if (input.trim() || attachments.length > 0) onSend?.() }}
          className="h-8 w-8 rounded-lg bg-agent text-white flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:bg-agent-deep transition-colors shadow-sm">
          <ArrowUp size={15} strokeWidth={2.4} />
        </button>
      </div>
    </div>
  )
}
/* ════════════════════════════════════════════════
   工作室任务动态执行组件
════════════════════════════════════════════════*/
/* ================================================================
   工作室对话线程
================================================================ */
function StudioChatThread({ studio, messages, onSend, onViewAgent }: {
  studio: Studio
  messages: StudioMessage[]
  onSend: (content: string, mentions: string[], attachments: string[]) => void
  onViewAgent: (m: { char: string; name: string; role: string }) => void
}) {
  const bottomRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-5">
        {messages.map((msg) => {
          if (msg.type === 'orchestration') return <OrchestrationBubble key={msg.id} message={msg} studio={studio} />
          if (msg.type === 'summary') return <SummaryBubble key={msg.id} message={msg} />
          if (msg.role === 'user') return <UserBubble key={msg.id} message={msg} />
          return <AgentBubble key={msg.id} message={msg} studio={studio} onViewAgent={onViewAgent} />
        })}
        <div ref={bottomRef} />
      </div>
      <div className="shrink-0 border-t border-[#E5E4E0] bg-white/80 backdrop-blur-sm px-4 py-3">
        <StudioInputBar studio={studio} onSend={onSend} onViewAgent={onViewAgent} />
      </div>
    </div>
  )
}
/* ================================================================
   消息气泡：用户
================================================================ */
function UserBubble({ message }: { message: StudioMessage }) {
  const renderContent = (text: string) => {
    const parts = text.split(/(@[\u4e00-\u9fff\w]+)/g)
    return parts.map((p, i) =>
      p.startsWith('@')
        ? <span key={i} className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-white/20 font-semibold text-white/90 text-[13px]">{p}</span>
        : <span key={i}>{p}</span>
    )
  }
  return (
    <div className="flex justify-end">
      <div className="max-w-[78%] flex flex-col items-end gap-1.5">
        {message.attachments?.map((att, i) => (
          <div key={i} className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-[#E5E4E0] text-[12px] text-ink-muted">
            <Paperclip size={12} className="text-ink-muted shrink-0" />
            <span>{att}</span>
          </div>
        ))}
        {message.content && (
          <div className="px-4 py-3 rounded-2xl rounded-tr-sm bg-ink text-white text-[14px] leading-relaxed">
            {renderContent(message.content)}
          </div>
        )}
      </div>
    </div>
  )
}
/* ================================================================
   消息气泡：员工
================================================================ */
function AgentBubble({ message, studio, onViewAgent }: {
  message: StudioMessage; studio: Studio
  onViewAgent: (m: { char: string; name: string; role: string }) => void
}) {
  const handleAvatarClick = () => {
    if (message.agentChar && message.agentName && message.agentRole) {
      onViewAgent({ char: message.agentChar, name: message.agentName, role: message.agentRole })
    }
  }
  return (
    <div className="flex items-start gap-3">
      <button onClick={handleAvatarClick}
        className="h-9 w-9 rounded-full flex items-center justify-center text-[11px] font-extrabold text-white shrink-0 hover:opacity-75 transition-opacity"
        style={{ backgroundColor: message.agentColor }}>
        {message.agentChar}
      </button>
      <div className="flex-1 max-w-[78%]">
        <div className="flex items-center gap-2 mb-1.5">
          <button onClick={handleAvatarClick}
            className="text-[13px] font-semibold text-ink hover:text-agent transition-colors">
            {message.agentName}
          </button>
          <span className="text-[11px] text-ink-muted">{message.agentRole}</span>
          {message.status === 'running' && (
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-700 animate-pulse">处理中</span>
          )}
          {message.status === 'done' && (
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-hk/10 text-hk font-bold">完成</span>
          )}
        </div>
        <div className="rounded-2xl rounded-tl-sm border border-[#E5E4E0] bg-white p-4">
          <p className="text-[13px] text-ink-soft leading-relaxed">{message.content}</p>
          {message.status === 'running' && (
            <div className="h-1 rounded-full bg-[#EEECEA] overflow-hidden mt-3">
              <div className="h-full rounded-full transition-all duration-100"
                style={{ width: `${message.progress ?? 0}%`, backgroundColor: studio.color }} />
            </div>
          )}
          {message.status === 'done' && message.deliverables && (
            <div className="flex flex-wrap gap-2 mt-3">
              {message.deliverables.map((d) => (
                <div key={d} className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-warm-soft border border-[#E5E4E0] text-[11px] text-ink-muted cursor-pointer hover:bg-[#E9E8E5] transition-colors">
                  <FileText size={11} className="text-ink-muted shrink-0" />
                  <span>{d}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
/* ================================================================
   工作室输入栏（含 @提及下拉）
================================================================ */
function StudioInputBar({ studio, onSend, onViewAgent }: {
  studio: Studio
  onSend: (content: string, mentions: string[], attachments: string[]) => void
  onViewAgent: (m: { char: string; name: string; role: string }) => void
}) {
  const [input, setInput] = useState('')
  const [attachments, setAttachments] = useState<string[]>([])
  const [showDrop, setShowDrop] = useState(false)
  const [mentionQuery, setMentionQuery] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = Math.min(el.scrollHeight, 200) + 'px'
  }, [input])
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value
    setInput(val)
    const cursorPos = e.target.selectionStart ?? val.length
    const match = val.slice(0, cursorPos).match(/@([\u4e00-\u9fff\w]*)$/)
    if (match !== null) { setMentionQuery(match[1]); setShowDrop(true) }
    else { setShowDrop(false) }
  }
  const handleSelectMention = (name: string) => {
    const cursorPos = textareaRef.current?.selectionStart ?? input.length
    const atIdx = input.slice(0, cursorPos).lastIndexOf('@')
    setInput(input.slice(0, atIdx) + `@${name} ` + input.slice(cursorPos))
    setShowDrop(false)
    setTimeout(() => textareaRef.current?.focus(), 0)
  }
  const handleSend = () => {
    if (!input.trim() && attachments.length === 0) return
    const mentions = [...input.matchAll(/@([\u4e00-\u9fff\w]+)/g)].map((m) => m[1])
    onSend(input, mentions, attachments)
    setInput('')
    setAttachments([])
    if (textareaRef.current) textareaRef.current.style.height = 'auto'
  }
  const FILE_DEMOS = ['剧集素材.mp4', '商品图集.zip', '参考脚本.docx', '背景图.png']
  const filteredMembers = studio.members.filter((m) =>
    mentionQuery === '' || m.name.includes(mentionQuery) || m.char.includes(mentionQuery)
  )
  return (
    <div className="relative">
      {showDrop && filteredMembers.length > 0 && (
        <div className="absolute bottom-full left-0 right-0 mb-2 rounded-xl border border-[#E5E4E0] bg-white shadow-lg overflow-hidden z-50">
          <div className="px-3 pt-2.5 pb-1.5">
            <p className="text-[10px] font-semibold tracking-wider text-ink-muted/60 uppercase">工作室成员</p>
          </div>
          {filteredMembers.map((m) => (
            <div key={m.char} className="flex items-center gap-3 px-3 py-2.5 hover:bg-[#F5F4F1] transition-colors">
              <button onClick={() => handleSelectMention(m.name)}
                className="flex items-center gap-3 flex-1 text-left min-w-0">
                <div className="h-8 w-8 rounded-full flex items-center justify-center text-[11px] font-extrabold text-white shrink-0"
                  style={{ backgroundColor: studio.color }}>{m.char}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold text-ink">{m.name}</p>
                  <p className="text-[11px] text-ink-muted">{m.role}</p>
                </div>
              </button>
              <button onClick={(e) => { e.stopPropagation(); setShowDrop(false); onViewAgent(m) }}
                className="h-6 w-6 rounded-md hover:bg-[#ECEAE7] flex items-center justify-center text-ink-muted shrink-0"
                title="查看员工档案">
                <Info size={12} />
              </button>
            </div>
          ))}
        </div>
      )}
      {attachments.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-2">
          {attachments.map((att, i) => (
            <div key={i} className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#F5F4F1] border border-[#E5E4E0] text-[12px]">
              <Paperclip size={11} className="text-ink-muted" />
              <span className="text-ink">{att}</span>
              <button onClick={() => setAttachments((prev) => prev.filter((_, j) => j !== i))}
                className="flex items-center justify-center text-ink-muted hover:text-ink">
                <X size={9} />
              </button>
            </div>
          ))}
        </div>
      )}
      <div className="rounded-2xl border border-[#E5E4E0] bg-[#FAFAF8] focus-within:border-ink-muted/40 focus-within:bg-white transition-all shadow-sm">
        <textarea ref={textareaRef} value={input} onChange={handleChange}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !showDrop) { e.preventDefault(); handleSend() } }}
          placeholder={`描述任务，小迪自动编排工作室内 ${studio.members.length} 名成员协作完成；或用 @ 指定员工…`}
          rows={1}
          className="w-full px-4 pt-3.5 pb-2 text-[14px] text-ink placeholder:text-ink-muted/45 bg-transparent resize-none focus:outline-none leading-relaxed"
          style={{ maxHeight: '200px' }} />
        <div className="flex items-center justify-between px-3 pb-2.5 pt-1">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setAttachments((prev) => [...prev, FILE_DEMOS[Math.floor(Math.random() * FILE_DEMOS.length)]])}
              className="h-7 w-7 rounded-lg flex items-center justify-center text-ink-muted hover:bg-[#ECEAE7] transition-colors"
              title="上传文件">
              <Paperclip size={14} />
            </button>
            <span className="text-[11px] text-ink-muted/50">@ 可呼叫指定员工</span>
          </div>
          <button disabled={!input.trim() && attachments.length === 0} onClick={handleSend}
            className="h-7 w-7 rounded-lg bg-agent text-white flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:bg-agent-deep transition-colors">
            <ArrowUp size={14} strokeWidth={2.4} />
          </button>
        </div>
      </div>
    </div>
  )
}
/* ================================================================
   员工档案弹窗
================================================================ */
function AgentInfoModal({ member, studioColor, onClose }: {
  member: { char: string; name: string; role: string }
  studioColor: string
  onClose: () => void
}) {
  const fullAgent = ALL_AGENTS.find((a) => a.char === member.char)
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-xl border border-[#E5E4E0] w-full max-w-[380px] p-6 animate-in fade-in zoom-in-95 duration-200">
        <button onClick={onClose}
          className="absolute top-4 right-4 h-7 w-7 rounded-md hover:bg-[#F0EFEC] flex items-center justify-center">
          <X size={14} className="text-ink-muted" />
        </button>
        <div className="flex items-center gap-4 mb-4">
          <div className="h-14 w-14 rounded-2xl flex items-center justify-center text-[22px] font-extrabold text-white shadow-sm"
            style={{ backgroundColor: studioColor }}>
            {member.char}
          </div>
          <div>
            <p className="text-[20px] font-bold text-ink">{member.name}</p>
            <p className="text-[12px] text-ink-muted mt-0.5">{member.role}</p>
          </div>
        </div>
        <p className="text-[13px] text-ink-soft leading-relaxed mb-5">
          {fullAgent?.description ?? '专业数字员工，在工作室内协作完成专项任务。'}
        </p>
        {fullAgent?.prompts && (
          <div className="mb-5">
            <p className="text-[11px] font-semibold text-ink-muted uppercase tracking-wider mb-2">擅长任务</p>
            <div className="space-y-1.5">
              {fullAgent.prompts.slice(0, 2).map((p) => (
                <div key={p} className="text-[12px] text-ink-soft px-3 py-2 rounded-lg bg-[#F5F4F1] border border-[#EEECEA]">{p}</div>
              ))}
            </div>
          </div>
        )}
        {fullAgent?.detailPath && (
          <Link to={fullAgent.detailPath} onClick={onClose}
            className="text-[12px] font-semibold text-agent hover:text-agent-deep inline-flex items-center gap-1 transition-colors">
            查看完整员工档案 <ArrowUpRight size={12} />
          </Link>
        )}
      </div>
    </div>
  )
}
/* ================================================================
   小迪编排卡
================================================================ */
function OrchestrationBubble({ message, studio }: { message: StudioMessage; studio: Studio }) {
  const [thinkOpen, setThinkOpen] = useState(true)
  const thinking = [
    {
      phase: '解析指令',
      detail: `提取核心目标：${message.content.length > 20 ? message.content.slice(0, 20) + '…' : message.content}`,
    },
    {
      phase: '拆解任务',
      detail: `识别出 ${message.plan?.length ?? 0} 个子任务，逐一确认可执行性`,
    },
    {
      phase: '匹配专员',
      detail: (message.plan?.map(s => s.name).join('、') ?? '') + ' 均已就绪，技能符合要求',
    },
    {
      phase: '规划顺序',
      detail: '依赖关系分析完成，串行执行保障上下文逐步传递',
    },
    {
      phase: '信息核查',
      detail: `已匹配工作室知识库与记忆，所有必要素材就绪，可直接启动`,
    },
  ]
  return (
    <div className="flex items-start gap-3">
      <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-agent to-agent-deep flex items-center justify-center text-white text-[12px] font-extrabold shrink-0 shadow-sm">
        迪
      </div>
      <div className="flex-1 max-w-[85%]">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-[13px] font-semibold text-ink">小迪</span>
          <span className="text-[11px] text-ink-muted">调度引擎</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-agent/10 text-agent font-semibold">已编排</span>
        </div>
        {/* 深度思考折叠块 */}
        <div className="mb-2">
          <button
            onClick={() => setThinkOpen(v => !v)}
            className="flex items-center gap-1.5 text-[11px] text-ink-muted/50 hover:text-ink-muted transition-colors mb-1.5 select-none"
          >
            <span className="font-mono text-[10px]">{thinkOpen ? '▾' : '▸'}</span>
            <span>深度思考过程</span>
            <span className="text-[10px] text-ink-muted/30">· {thinking.length} 步分析</span>
          </button>
          {thinkOpen && (
            <div className="rounded-xl border border-[#ECEAE7] bg-[#FAFAF8] px-3.5 py-3 space-y-2.5 mb-2">
              {thinking.map((t, i) => (
                <div key={t.phase} className="flex items-start gap-2.5">
                  <span className="text-[9px] font-mono text-ink-muted/30 w-3 shrink-0 pt-0.5 text-right">{i + 1}</span>
                  <span className="text-[10px] font-semibold text-ink-muted/60 w-14 shrink-0 leading-relaxed">{t.phase}</span>
                  <span className="text-[10px] text-ink-muted/45 flex-1 leading-relaxed">{t.detail}</span>
                </div>
              ))}
            </div>
          )}
        </div>
        {/* 编排结果卡 */}
        <div className="rounded-2xl rounded-tl-sm border border-[#E5E4E0] bg-white px-4 py-4">
          <p className="text-[13px] text-ink-soft leading-relaxed mb-4">
            已为「{studio.name}」编排以下工作流：
          </p>
          <div className="space-y-2.5">
            {message.plan?.map((step, idx) => (
              <div key={step.char} className="flex items-center gap-2.5">
                <span className="text-[10px] font-mono text-ink-muted/50 w-4 shrink-0 text-right">{idx + 1}</span>
                <div className="h-7 w-7 rounded-full flex items-center justify-center text-[10px] font-extrabold text-white shrink-0"
                  style={{ backgroundColor: step.color }}>{step.char}</div>
                <span className="text-[12px] font-semibold text-ink shrink-0">{step.name}</span>
                <ChevronRight size={11} className="text-ink-muted/30 shrink-0" />
                <span className="text-[11px] text-ink-muted flex-1 truncate">{step.action}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-[#F0EFEC] flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-agent animate-pulse" />
            <p className="text-[11px] text-ink-muted/60">正在启动第 1 步，请稍候…</p>
          </div>
        </div>
      </div>
    </div>
  )
}
/* ================================================================
   全部完成汇总卡
================================================================ */
function SummaryBubble({ message }: { message: StudioMessage }) {
  return (
    <div className="flex items-start gap-3">
      <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-agent to-agent-deep flex items-center justify-center text-white text-[12px] font-extrabold shrink-0 shadow-sm">
        迪
      </div>
      <div className="flex-1 max-w-[85%]">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-[13px] font-semibold text-ink">小迪</span>
          <span className="text-[11px] text-ink-muted">调度引擎</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-hk/10 text-hk font-bold">✓ 全部完成</span>
        </div>
        <div className="rounded-2xl rounded-tl-sm border border-[#E5E4E0] bg-white px-4 py-4">
          <p className="text-[13px] font-semibold text-ink mb-4">{message.content}</p>
          <div className="grid grid-cols-2 gap-1.5 mb-4">
            {message.deliverables?.map((d) => (
              <div key={d} className="flex items-center gap-2 px-2.5 py-2 rounded-lg bg-[#F5F4F1] border border-[#EEECEA] cursor-pointer hover:bg-[#ECEAE7] transition-colors group">
                <FileText size={11} className="text-ink-muted shrink-0" />
                <span className="text-[11px] text-ink-soft flex-1 truncate">{d}</span>
                <Download size={10} className="text-ink-muted/40 group-hover:text-ink-muted shrink-0 transition-colors" />
              </div>
            ))}
          </div>
          <button className="w-full h-9 rounded-xl bg-ink text-white text-[12px] font-semibold hover:bg-ink-soft transition-colors flex items-center justify-center gap-2">
            <Download size={13} />
            打包下载全部交付物
          </button>
        </div>
      </div>
    </div>
  )
}
/* ================================================================
   右侧资源面板
================================================================ */
function StudioRightPanel({ studio, tab, onTabChange }: {
  studio: Studio
  tab: 'knowledge' | 'memory' | 'skills'
  onTabChange: (t: 'knowledge' | 'memory' | 'skills') => void
}) {
  const fileEmoji = (type: string) => {
    if (type === 'pdf') return '📄'
    if (type === 'xlsx') return '📊'
    if (type === 'zip') return '📦'
    return '📁'
  }
  const tabs: { key: 'knowledge' | 'memory' | 'skills'; label: string }[] = [
    { key: 'knowledge', label: '知识库' },
    { key: 'memory', label: '记忆' },
    { key: 'skills', label: '技能' },
  ]
  return (
    <aside className="shrink-0 w-[260px] h-full border-l border-[#E5E4E0] bg-white flex flex-col overflow-hidden">
      {/* 头部 */}
      <div className="px-4 pt-4 pb-3 border-b border-[#F0EFEC]">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg leading-none">{studio.emoji}</span>
          <span className="text-[12px] font-semibold text-ink truncate flex-1">{studio.name}</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded-full border border-hk/20 text-hk font-semibold shrink-0">共享</span>
        </div>
        {/* Tabs */}
        <div className="flex gap-0.5 bg-[#F5F4F1] rounded-lg p-0.5">
          {tabs.map((t) => (
            <button key={t.key} onClick={() => onTabChange(t.key)}
              className={cn(
                'flex-1 py-1.5 rounded-md text-[11px] font-medium transition-all',
                tab === t.key ? 'bg-white text-ink shadow-sm' : 'text-ink-muted hover:text-ink'
              )}>
              {t.label}
            </button>
          ))}
        </div>
      </div>
      {/* 内容区 */}
      <div className="flex-1 overflow-y-auto">
        {tab === 'knowledge' && (
          <div className="p-3">
            <p className="text-[10px] font-semibold tracking-wider text-ink-muted/60 uppercase px-2 py-2">{studio.knowledge.length} 个文档已索引</p>
            <div className="space-y-0.5">
              {studio.knowledge.map((item) => (
                <div key={item.name} className="flex items-center gap-2.5 px-2.5 py-2.5 rounded-lg hover:bg-[#F5F4F1] transition-colors cursor-pointer group">
                  <span className="text-base leading-none shrink-0">{fileEmoji(item.type)}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-medium text-ink truncate">{item.name}</p>
                    <p className="text-[10px] text-ink-muted">{item.size}</p>
                  </div>
                  <Download size={11} className="text-ink-muted/30 group-hover:text-ink-muted transition-colors shrink-0" />
                </div>
              ))}
            </div>
            <button className="mt-3 w-full h-8 rounded-lg border border-dashed border-[#D5D3CF] text-[11px] text-ink-muted hover:bg-[#F5F4F1] hover:text-ink transition-colors flex items-center justify-center gap-1.5">
              <Plus size={11} />上传文档
            </button>
          </div>
        )}
        {tab === 'memory' && (
          <div className="p-3">
            <p className="text-[10px] font-semibold tracking-wider text-ink-muted/60 uppercase px-2 py-2">积累的上下文记忆</p>
            <div className="space-y-2">
              {studio.memory.map((item) => (
                <div key={item.label} className="px-3 py-2.5 rounded-xl bg-[#F9F8F5] border border-[#EEECEA]">
                  <p className="text-[9px] font-semibold text-ink-muted uppercase tracking-wider mb-1">{item.label}</p>
                  <p className="text-[13px] text-ink leading-snug font-medium">{item.value}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 px-3 py-2.5 rounded-xl bg-agent/5 border border-agent/15">
              <p className="text-[11px] text-agent/80 font-medium">💡 记忆会随每次任务自动更新</p>
            </div>
          </div>
        )}
        {tab === 'skills' && (
          <div className="p-3">
            <p className="text-[10px] font-semibold tracking-wider text-ink-muted/60 uppercase px-2 py-2">{studio.skills.length} 项专属能力</p>
            <div className="space-y-2">
              {studio.skills.map((skill) => (
                <div key={skill.name} className="px-3 py-3 rounded-xl bg-[#F9F8F5] border border-[#EEECEA]">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <Zap size={11} className="text-agent shrink-0" />
                    <p className="text-[12px] font-semibold text-ink">{skill.name}</p>
                  </div>
                  <p className="text-[11px] text-ink-muted leading-relaxed">{skill.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  )
}
function ToggleSwitch({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button onClick={() => onChange(!checked)}
      className={cn('relative h-5 w-9 rounded-full transition-colors duration-200 shrink-0', checked ? 'bg-agent' : 'bg-[#D5D3CF]')}>
      <span className={cn('absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200', checked ? 'translate-x-4' : 'translate-x-0.5')} />
    </button>
  )
}
function ToggleRow({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between py-2">
      <p className="text-[12px] text-ink flex-1 pr-3">{label}</p>
      <ToggleSwitch checked={checked} onChange={onChange} />
    </div>
  )
}
const AGENT_KNOWLEDGE: Record<string, KnowledgeItem[]> = {
  xiaoyi: [
    { name: '品牌词汇表.xlsx', type: 'xlsx', size: '320 KB' },
    { name: '排版样式规范.pdf', type: 'pdf', size: '1.2 MB' },
    { name: '多语言词典包.zip', type: 'zip', size: '8.4 MB' },
  ],
  bgjcc: [
    { name: '平台上架规范.pdf', type: 'pdf', size: '890 KB' },
    { name: '商品类目配置.xlsx', type: 'xlsx', size: '240 KB' },
  ],
}
const AGENT_SKILLS: Record<string, SkillItem[]> = {
  xiaoyi: [
    { name: 'OCR 精准识别', desc: '支持手写体、艺术字、复杂背景下的文字提取' },
    { name: '多语言翻译', desc: '30+ 种语言互译，专业词汇优先保留' },
    { name: '排版还原', desc: '自动匹配原图字体、字号、颜色和位置' },
    { name: '图片合规检测', desc: '自动识别并提示违规内容，降低上架风险' },
  ],
  bgjcc: [
    { name: '边缘精准抠图', desc: '支持复杂边缘、毛发、透明材质' },
    { name: '批量处理', desc: '支持一次最多 500 张商品图批量去背' },
    { name: '平台适配输出', desc: '自动输出白底图/透明底，适配各平台规格' },
  ],
}
const AGENT_MEMORY: Record<string, MemoryItem[]> = {
  xiaoyi: [
    { label: '客户偏好', value: '优先使用简体中文翻译，保留英文品牌名不翻译' },
    { label: '常用语言对', value: '中→英、中→日、中→韩' },
    { label: '最近处理', value: '上次处理了 42 张商品主图（中→英+日）' },
  ],
  bgjcc: [
    { label: '客户设置', value: '默认输出白底 + 透明底两份' },
    { label: '最近处理', value: '本月已处理 1,240 张运动鞋类商品图' },
  ],
}
const AGENT_INSTRUCTIONS: Record<string, string> = {
  xiaoyi: '你是一名专业图片翻译员，专注于跨境电商图片的文字翻译和排版还原。\n处理每张图片时：\n1. 精准提取图中所有文字（包括小字和角标）\n2. 保留原有排版风格和视觉层级\n3. 品牌名、型号等专有名词默认保留英文',
  bgjcc: '你是一名商品图智能抠图员，专注于精准去除背景。\n每次处理时：\n1. 识别主体边缘，保留细节\n2. 默认同时输出白底图和透明底\n3. 针对透明材质商品保留材质质感',
}
const DEF_KNOWLEDGE: KnowledgeItem[] = [{ name: '员工操作手册.pdf', type: 'pdf', size: '1.8 MB' }]
const DEF_SKILLS: SkillItem[] = [
  { name: '任务自动化', desc: '接收任务指令，自动拆解并执行步骤' },
  { name: '结果交付', desc: '输出结构化成果文件，支持多格式导出' },
]
const DEF_MEMORY: MemoryItem[] = [{ label: '会话上下文', value: '暂无积累的记忆条目' }]
function AgentRightPanel({ agent, tab, onTabChange }: {
  agent: Agent
  tab: 'knowledge' | 'skills' | 'memory' | 'instructions' | 'params'
  onTabChange: (t: 'knowledge' | 'skills' | 'memory' | 'instructions' | 'params') => void
}) {
  const knowledge = AGENT_KNOWLEDGE[agent.id] ?? DEF_KNOWLEDGE
  const skills = AGENT_SKILLS[agent.id] ?? DEF_SKILLS
  const memory = AGENT_MEMORY[agent.id] ?? DEF_MEMORY
  const [instruction, setInstruction] = useState(AGENT_INSTRUCTIONS[agent.id] ?? '')
  const [instructionSaved, setInstructionSaved] = useState(false)
  const [autoCompress, setAutoCompress] = useState(true)
  const [limitHistory, setLimitHistory] = useState(false)
  const [autoScroll, setAutoScroll] = useState(false)
  const [streamOutput, setStreamOutput] = useState(true)
  const [followupSuggestion, setFollowupSuggestion] = useState(false)
  const [inputPreprocess, setInputPreprocess] = useState('')
  const [reasoningEffort, setReasoningEffort] = useState<'none'|'low'|'medium'|'high'|'xhigh'>('medium')
  const [verbosity, setVerbosity] = useState(50)
  const fileEmoji = (type: string) => type === 'pdf' ? '📄' : type === 'xlsx' ? '📊' : type === 'zip' ? '📦' : '📁'
  const TABS: { key: typeof tab; label: string }[] = [
    { key: 'knowledge', label: '知识库' }, { key: 'skills', label: '技能' }, { key: 'memory', label: '记忆' },
    { key: 'instructions', label: '指令' }, { key: 'params', label: '参数' },
  ]
  return (
    <aside className="shrink-0 w-[272px] h-full border-l border-[#E5E4E0] bg-white flex flex-col overflow-hidden">
      <div className="px-4 pt-4 pb-3 border-b border-[#F0EFEC]">
        <div className="flex items-center gap-2 mb-3">
          <div className="h-6 w-6 rounded-full flex items-center justify-center text-[9px] font-extrabold text-white shrink-0"
            style={{ backgroundColor: agent.color }}>{agent.char}</div>
          <span className="text-[12px] font-semibold text-ink truncate flex-1">{agent.name}</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded-full border border-hk/20 text-hk font-semibold shrink-0">在岗</span>
        </div>
        <div className="flex gap-0.5 bg-[#F5F4F1] rounded-lg p-0.5">
          {TABS.map((t) => (
            <button key={t.key} onClick={() => onTabChange(t.key)}
              className={cn('flex-1 py-1.5 rounded-md text-[10px] font-medium transition-all',
                tab === t.key ? 'bg-white text-ink shadow-sm' : 'text-ink-muted hover:text-ink')}>
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        {tab === 'knowledge' && (
          <div className="p-3">
            <p className="text-[10px] font-semibold tracking-wider text-ink-muted/60 uppercase px-2 py-2">{knowledge.length} 个文档已索引</p>
            <div className="space-y-0.5">
              {knowledge.map((item) => (
                <div key={item.name} className="flex items-center gap-2.5 px-2.5 py-2.5 rounded-lg hover:bg-[#F5F4F1] cursor-pointer group">
                  <span className="text-base leading-none shrink-0">{fileEmoji(item.type)}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-medium text-ink truncate">{item.name}</p>
                    <p className="text-[10px] text-ink-muted">{item.size}</p>
                  </div>
                  <Download size={11} className="text-ink-muted/30 group-hover:text-ink-muted shrink-0" />
                </div>
              ))}
            </div>
            <button className="mt-3 w-full h-8 rounded-lg border border-dashed border-[#D5D3CF] text-[11px] text-ink-muted hover:bg-[#F5F4F1] flex items-center justify-center gap-1.5">
              <Plus size={11} />上传文档
            </button>
          </div>
        )}
        {tab === 'skills' && (
          <div className="p-3">
            <p className="text-[10px] font-semibold tracking-wider text-ink-muted/60 uppercase px-2 py-2">{skills.length} 项专属能力</p>
            <div className="space-y-2">
              {skills.map((skill) => (
                <div key={skill.name} className="px-3 py-3 rounded-xl bg-[#F9F8F5] border border-[#EEECEA]">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <Zap size={11} className="text-agent shrink-0" />
                    <p className="text-[12px] font-semibold text-ink">{skill.name}</p>
                  </div>
                  <p className="text-[11px] text-ink-muted leading-relaxed">{skill.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        {tab === 'memory' && (
          <div className="p-3">
            <p className="text-[10px] font-semibold tracking-wider text-ink-muted/60 uppercase px-2 py-2">积累的上下文记忆</p>
            <div className="space-y-2">
              {memory.map((item) => (
                <div key={item.label} className="px-3 py-2.5 rounded-xl bg-[#F9F8F5] border border-[#EEECEA]">
                  <p className="text-[9px] font-semibold text-ink-muted uppercase tracking-wider mb-1">{item.label}</p>
                  <p className="text-[13px] text-ink leading-snug font-medium">{item.value}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 px-3 py-2.5 rounded-xl bg-agent/5 border border-agent/15">
              <p className="text-[11px] text-agent/80 font-medium">💡 记忆会随每次任务自动更新</p>
            </div>
          </div>
        )}
        {tab === 'instructions' && (
          <div className="p-3">
            <p className="text-[10px] font-semibold tracking-wider text-ink-muted/60 uppercase px-2 pt-2 pb-1">核心指令</p>
            <p className="text-[11px] text-ink-muted px-2 mb-3 leading-relaxed">定义员工的行为准则与专属提示词，优先级高于默认配置。</p>
            <textarea value={instruction}
              onChange={(e) => { setInstruction(e.target.value); setInstructionSaved(false) }}
              placeholder="例如：始终使用简洁专业的语言；品牌名不翻译；优先处理标注了急的任务"
              rows={11} className="w-full rounded-xl border border-[#E5E4E0] bg-[#F9F8F5] text-[12px] text-ink p-3 resize-none outline-none focus:border-agent/50 focus:bg-white transition-all leading-relaxed" />
            <button onClick={() => setInstructionSaved(true)}
              className={cn('mt-2 w-full h-8 rounded-lg text-[11px] font-semibold transition-colors',
                instructionSaved ? 'bg-hk/10 text-hk cursor-default' : 'bg-agent text-white hover:bg-agent-deep')}>
              {instructionSaved ? '✓ 已保存' : '保存指令'}
            </button>
          </div>
        )}
        {tab === 'params' && (
          <div className="p-4 space-y-5">
            <div>
              <p className="text-[12px] font-semibold text-ink mb-1">高级设置</p>
              <div className="divide-y divide-[#F0EFEC]">
                <ToggleRow label="自动压缩上下文" checked={autoCompress} onChange={setAutoCompress} />
                <ToggleRow label="限制历史消息" checked={limitHistory} onChange={setLimitHistory} />
                <ToggleRow label="AI 回复时自动滚动" checked={autoScroll} onChange={setAutoScroll} />
                <ToggleRow label="启用流式输出" checked={streamOutput} onChange={setStreamOutput} />
                <ToggleRow label="跟进建议" checked={followupSuggestion} onChange={setFollowupSuggestion} />
              </div>
            </div>
            <div>
              <p className="text-[12px] font-semibold text-ink mb-1.5">用户输入预处理</p>
              <textarea value={inputPreprocess} onChange={(e) => setInputPreprocess(e.target.value)}
                placeholder="预处理模板，{{text}} 将替换为实时输入信息"
                rows={3} className="w-full rounded-xl border border-[#E5E4E0] bg-[#F9F8F5] text-[11px] text-ink p-2.5 resize-none outline-none focus:border-agent/50 focus:bg-white transition-all" />
            </div>
            <div>
              <p className="text-[12px] font-semibold text-ink mb-3">模型配置</p>
              <div className="mb-4">
                <p className="text-[11px] text-ink mb-0.5">推理强度</p>
                <p className="text-[10px] text-ink-muted mb-3">reasoning_effort</p>
                <div className="flex items-end justify-between">
                  {(['none','low','medium','high','xhigh'] as const).map((v) => (
                    <button key={v} onClick={() => setReasoningEffort(v)} className="flex flex-col items-center gap-1.5">
                      <div className={cn('h-3.5 w-3.5 rounded-full border-2 transition-colors',
                        reasoningEffort === v ? 'border-agent bg-agent' : 'border-[#CCCAC5] bg-white')} />
                      <span className={cn('text-[9px]', reasoningEffort === v ? 'text-agent font-semibold' : 'text-ink-muted')}>{v}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[11px] text-ink mb-0.5">输出详细程度</p>
                <p className="text-[10px] text-ink-muted mb-2.5">text_verbosity</p>
                <input type="range" min={0} max={100} value={verbosity}
                  onChange={(e) => setVerbosity(+e.target.value)} className="w-full accent-agent cursor-pointer" />
                <div className="flex justify-between text-[9px] text-ink-muted mt-1">
                  <span>low</span><span>medium</span><span>high</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  )
}
