import type { RequestFn } from '@/services/http.decorator'
import { Post } from '@/services/http.decorator'
import type { PortalApiResponse, PortalAreaItem } from './common'

/** 用数需求列表项 */
export interface DemandNumbersItem {
  id?: string
  /** 需求编号 */
  demandNo2?: string
  /** 用数单位名称 */
  usingUnitName?: string
  /** 需求名称 */
  demandName?: string
  /** 数据类型：1-公共数据资源，2-公共数据产品和服务，其他-开放数据资源 */
  dataType?: string
  /** 行业分类 */
  industryName?: string
  /** 行业 id */
  industryId?: string
  /** 区域范围 */
  regionName?: string
  /** 需求概述 */
  demandOverview?: string
  /** 发布日期 */
  createdTime?: string
}

export interface DemandNumbersQuery {
  /** 页码（从 0 开始） */
  pageNum: number
  pageSize: number
  demandName: string
  dataType: string | null
  industryId: string | null
  isHome: '1'
}

export interface DemandNumbersPageResult {
  content: DemandNumbersItem[]
  totalElements: number | string
  pageSize?: number | string
  totalPages?: number
}

/** 行业分类 */
export interface IndustryItem {
  industryId: string
  name: string
}

/** 用数需求管理列表项 */
export interface DemandManagerItem {
  /** 需求编号 */
  demandNo?: string
  /** 需求名称 */
  demandName?: string
  /** 登记机构 id */
  organizationId?: string
  /** 登记机构 */
  organizationName?: string
  /** 用数单位名称 */
  usingUnitName?: string
  /** 数据类型 */
  dataType?: string
  /** 行业分类 id */
  industryId?: string
  /** 行业分类 */
  industryName?: string
  /** 区域范围 */
  regionName?: string
  /** 需求描述 */
  description?: string
  /** 联系人 */
  contactPerson?: string
  /** 联系电话 */
  contactPhone?: string
  /** 反馈状态：UN_FEEDBACK-未反馈，FEEDBACK_ED-已反馈 */
  feedbackStatus?: string
  /** 反馈意见 */
  feedbackContent?: string
  /** 申请时间 */
  createdTime?: string
}

/** 用数需求管理列表查询参数 */
export interface DemandManagerQuery {
  /** 页码（从 0 开始） */
  pageNum: number
  pageSize: number
  /** 需求编号 */
  demandNo?: string
  /** 数据类型 */
  dataType?: string
  /** 行业分类 id */
  industryId?: string
  isHome: 0
}

/** 发布用数需求参数 */
export interface DemandCreateParams {
  usingUnitName: string
  organizationId: string
  demandName: string
  dataType: string
  industryId: string
  /** 区域编码路径，逗号拼接 */
  regionCode: string
  contactPerson: string
  contactPhone: string
  description: string
}

/** 登记机构 */
export interface OrganizationItem {
  organizationId: string
  organizationName: string
}

export interface OrganizationPageResult {
  content: OrganizationItem[]
  totalElements?: number | string
}

class DemandNumbersApi {
  // 门户用数需求列表
  @Post('demands/pageHome')
  static getDemandNumbersList: RequestFn<
    DemandNumbersQuery,
    PortalApiResponse<DemandNumbersPageResult>
  >

  // 管理端用数需求列表
  @Post('demands/page')
  static getDemandManagerList: RequestFn<
    DemandManagerQuery,
    PortalApiResponse<DemandNumbersPageResult>
  >

  // 发布用数需求
  @Post('demands/create')
  static createDemand: RequestFn<
    DemandCreateParams,
    PortalApiResponse<DemandManagerItem>
  >

  // 行业分类列表
  @Post('common/industryList')
  static getIndustryList: RequestFn<
    Record<string, never>,
    PortalApiResponse<IndustryItem[]>
  >

  // 登记机构列表
  @Post('common/organizationList')
  static getOrganizationList: RequestFn<
    { sortDirection: string; sortField: string },
    PortalApiResponse<OrganizationPageResult>
  >

  // 区域列表（甘肃省及下辖地区）
  @Post('common/area')
  static getAreaList: RequestFn<undefined, PortalApiResponse<PortalAreaItem[]>>
}

export default DemandNumbersApi
