/* ─── 设计令牌 · 集中管理颜色与角色映射 ─── */

export const COLORS = {
  PURPLE: '#5B2C82',
  PURPLE_DEEP: '#3F1D5C',
  PURPLE_LIGHT: '#B794D6',
  SERIAL: '#C9A227',
  PARALLEL: '#D97706',
  STANDBY: '#A89A85',
  DELIVER: '#10B981',
  YELLOW_BG: '#FCF5D9',
  YELLOW_BORDER: '#D9B441',
  YELLOW_INK: '#7A5C12',
  INK: '#1A1A1A',
  INK_SOFT: '#3D3D3A',
  INK_MUTED: '#6B6B66',
} as const

export type AgentMode = '串' | '并' | '备'

export const MODE_META: Record<AgentMode, { color: string; tag: string; dashed: boolean }> = {
  '串': { color: COLORS.SERIAL, tag: 'MAIN', dashed: false },
  '并': { color: COLORS.PARALLEL, tag: 'PARALLEL', dashed: false },
  '备': { color: COLORS.STANDBY, tag: 'STANDBY', dashed: true },
}
