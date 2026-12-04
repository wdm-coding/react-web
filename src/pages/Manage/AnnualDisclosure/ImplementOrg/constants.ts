/** 指标披露选项 */
export const DISCLOSURE_INDICATOR_OPTIONS = [
  { label: '是', value: '1' },
  { label: '否', value: '0' }
]

/** 登记完成情况选项 */
export const REGISTER_STATUS_OPTIONS = [
  { label: '已登记', value: '1' },
  { label: '拟登记', value: '0' }
]

/** 登记完成情况展示映射 */
export const REGISTER_STATUS_MAP: Record<string, string> = {
  '1': '已登记',
  '0': '拟登记'
}

/** 授权运营方式选项 */
export const GRANT_CODE_OPTIONS = [
  { label: '整体授权', value: 'OVERALL' },
  { label: '分领域授权', value: 'FIELD' },
  { label: '依场景授权', value: 'SCENE' }
]

/** 授权运营方式展示映射 */
export const GRANT_CODE_MAP: Record<string, string> = {
  OVERALL: '整体授权',
  FIELD: '分领域授权',
  SCENE: '依场景授权'
}
