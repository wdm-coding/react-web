import { Post, type RequestFn } from '@/services/http.decorator'

/** 甘肃省区域编码 */
export const GANSU_AREA_CODE = '620000'

export interface RegPublicItem {
  publicityInfoId: string
  dataRegistName: string
  dataRegistType: string
  institutionName: string
  canObjectionApply: boolean
  publicityStatus?: string
  serialNumber?: string
  /** 数据登记编码 */
  dataRegistId?: string
  /** 公示开始日期 */
  startDate?: string
  /** 公示结束日期 */
  endDate?: string
}

export interface RegPublicListQuery {
  pageNum: number
  pageSize: number
  /** 登记数据名称或登记主体名称，默认空字符串 */
  dataRegistName: string
  /** 登记数据类型，null 表示全部 */
  dataRegistType: string | null
  /** 登记地区，格式 ["620000","<地区code>"]，null 表示全部 */
  coverageArea: string | null
  /** 行业 id，null 表示全部 */
  industry: string | null
  sortDirection: string
  sortField: string
}

export interface RegPublicPageResult {
  content: RegPublicItem[]
  totalElements: number | string
}

export interface PortalAreaItem {
  name: string
  code: string
  children?: PortalAreaItem[]
}

export interface PortalIndustryItem {
  industryId: string
  name: string
  /** 行业公示数量，用于筛选项展示 */
  publicityCount?: number | string
}

export interface PortalApiResponse<T> {
  code: number
  data: T
  msg: string
}

class RegPublicApi {
  // 登记公示列表
  @Post('publicInfo/list')
  static getPublicityList: RequestFn<RegPublicListQuery, PortalApiResponse<RegPublicPageResult>>

  // 登记地区（甘肃省及下辖地区）
  @Post('common/portal/area')
  static getPortalAreaList: RequestFn<undefined, PortalApiResponse<PortalAreaItem[]>>

  // 行业列表
  @Post('common/industryList')
  static getIndustryList: RequestFn<undefined, PortalApiResponse<PortalIndustryItem[]>>
}

export default RegPublicApi
