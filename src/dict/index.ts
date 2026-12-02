/** 数据类型基础值（登记数据类型） */
export type DataTypeValue = '1' | '2'

/** 用数需求数据类型值：在登记数据类型基础上扩展「开放数据资源」 */
export type DemandDataTypeValue = DataTypeValue | '3'

/** 数据类型选项 */
export interface DataTypeOption<T extends string = DataTypeValue> {
  label: string
  value: T
}

/**
 * 登记数据类型
 * 1：公共数据资源
 * 2：公共数据产品和服务
 */
export const DATA_REGIST_TYPE_OPTIONS: DataTypeOption[] = [
  { label: '公共数据资源', value: '1' },
  { label: '公共数据产品和服务', value: '2' }
]

/** 登记数据类型 value → label 映射，用于详情/列表展示 */
export const DATA_REGIST_TYPE_MAP: Record<string, string> = {
  '1': '公共数据资源',
  '2': '公共数据产品和服务'
}

/** 用数需求数据类型：复用登记数据类型并扩展「开放数据资源」 */
export const DEMAND_DATA_TYPE_OPTIONS: DataTypeOption<DemandDataTypeValue>[] = [
  ...DATA_REGIST_TYPE_OPTIONS,
  { label: '开放数据资源', value: '3' }
]

/** 用数需求数据类型 value → label 映射 */
export const DEMAND_DATA_TYPE_MAP: Record<string, string> = {
  ...DATA_REGIST_TYPE_MAP,
  '3': '开放数据资源'
}

/** 用数需求反馈状态 value → label 映射 */
export const DEMAND_FEEDBACK_STATUS_MAP: Record<string, string> = {
  UN_FEEDBACK: '未反馈',
  FEEDBACK_ED: '已反馈'
}
