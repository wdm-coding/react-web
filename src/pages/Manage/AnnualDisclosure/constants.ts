/**
 * 年度披露模块公共常量
 */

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

/** 产品和服务方式选项 */
export const PRODUCT_SERVICE_METHOD_OPTIONS = [
  { label: '模型', value: 'MODEL' },
  { label: '核验', value: 'VERIFY' },
  { label: '报告', value: 'REPORT' },
  { label: '数据集', value: 'DATASET' },
  { label: 'API接口', value: 'API' },
  { label: '评分', value: 'RANK' },
  { label: 'SaaS平台', value: 'SaaS' },
  { label: '其他', value: 'OTHER' }
]

/** 产品和服务方式展示映射 */
export const PRODUCT_SERVICE_METHOD_MAP: Record<string, string> =
  PRODUCT_SERVICE_METHOD_OPTIONS.reduce<Record<string, string>>((acc, item) => {
    acc[item.value] = item.label
    return acc
  }, {})

/** 产品和服务类型选项 */
export const PRODUCT_SERVICE_TYPE_OPTIONS = [
  { label: '公共治理、公益事业', value: 'COMMUNITY' },
  { label: '产业发展、行业发展', value: 'BUSINESS' }
]

/** 产品和服务类型展示映射 */
export const PRODUCT_SERVICE_TYPE_MAP: Record<string, string> = {
  COMMUNITY: '公共治理、公益事业',
  BUSINESS: '产业发展、行业发展'
}
