import {
  Delete,
  Get,
  Post,
  Put,
  type RequestFn
} from '@/services/http.decorator'
import type { PortalApiResponse } from '@/api/portal/common'

/** 已授权公共数据资源下的实施机构信息 */
export interface OperationOrgBasicPublicItem {
  id?: string
  /** 实施机构名称 */
  institutionName?: string
  /** 登记完成情况：1-已登记，0-拟登记 */
  registerStatus?: number | string
  /** 已授权的公共数据资源名称 */
  dataRegistName?: string
  /** 确认单编号 */
  confirmNo?: string
  /** 运营开始时间 */
  operateBeginDate?: string
  /** 运营结束时间 */
  operateEndDate?: string
}

/** 数据管理部门信息 */
export interface OperationOrgDepartItem {
  id?: string
  /** 单位名称 */
  unitName?: string
  /** 联系人 */
  contactName?: string
  /** 联系电话 */
  contactPhone?: string
}

/** 运营机构披露信息 */
export interface OperationOrgDisclosure {
  id: string
  /** 运营机构名称 */
  disclosureName?: string
  /** 统一社会信用代码 */
  disclosureCode?: string
  /** 地址（含邮编） */
  address?: string
  /** 邮箱 */
  email?: string
  /** 固定电话 */
  telephone?: string
  /** 指标披露：1-是，0-否 */
  disclosureIndicator?: number | string
  /** 登记完成情况：1-已登记，0-拟登记 */
  registerStatus?: number | string
  /** 产品和服务名称 */
  resourceName?: string
  /** 登记确认单编号 */
  confirmNo?: string
  /** 产品和服务方式编码 */
  productServiceMethodCode?: string
  /** 产品和服务方式（历史字段，与 productServiceMethodCode 等价） */
  grantCode?: string
  /** 产品和服务方式名称 */
  productServiceMethod?: string
  /** 产品和服务类型编码 */
  sceneCode?: string
  /** 产品和服务应用场景 */
  scene?: string
  /** 产品和服务的收费标准 */
  pricing?: string
  /** 创建时间 */
  createTime?: string
  /** 是否可编辑 */
  editable?: boolean
  /** 实施机构信息 */
  basicPublicList?: OperationOrgBasicPublicItem[]
  /** 数据管理部门信息 */
  dataMngDepartList?: OperationOrgDepartItem[]
}

/** 列表查询参数 */
export interface OperationOrgListQuery {
  /** 业务类型，固定为 2 */
  type: number
  /** 页码，从 1 开始 */
  pageNum: number
  /** 每页条数 */
  pageSize: number
  /** 产品和服务名称 */
  resourceName?: string
  /** 登记确认单编号 */
  confirmNo?: string
  /** 产品和服务方式编码 */
  productServiceMethodCode?: string
}

/** 列表分页结果 */
export interface OperationOrgPageResult {
  content: OperationOrgDisclosure[]
  totalElements: number | string
}

/** 保存/更新提交参数 */
export interface OperationOrgSaveParams {
  id?: string
  /** 业务类型，固定为 2 */
  type: number
  disclosureName: string
  disclosureCode?: string
  address: string
  email: string
  telephone: string
  /** 指标披露：1-是，0-否 */
  disclosureIndicator: number
  /** 登记完成情况：1-已登记，0-拟登记 */
  registerStatus?: string
  resourceName?: string
  confirmNo?: string
  productServiceMethodCode?: string
  productServiceMethod?: string
  sceneCode?: string
  scene?: string
  pricing?: string
  basicPublicList?: Array<{
    id?: string
    /** 0-新增/修改，1-删除 */
    deleted: number
    institutionName: string
    registerStatus?: string
    dataRegistName: string
    confirmNo: string
    operateBeginDate: string
    operateEndDate: string
  }>
  dataMngDepartList?: Array<{
    id?: string
    /** 0-新增/修改，1-删除 */
    deleted: number
    unitName: string
    contactName: string
    contactPhone: string
  }>
}

/** 资源名称重复校验参数（兼容产品和服务名称、数据资源名称两种校验） */
export interface OperationOrgCheckNameParams {
  type: number
  /** 产品和服务名称 */
  resourceName?: string
  /** 已授权的公共数据资源名称 */
  dataRegistName?: string
  id?: string
}

class OperationOrgApi {
  /** 运营机构列表 */
  @Get('disclosure/list')
  static getList: RequestFn<
    OperationOrgListQuery,
    PortalApiResponse<OperationOrgPageResult>
  >

  /** 运营机构详情 */
  @Get('disclosure/detail/:id')
  static getDetail: RequestFn<
    { id: string },
    PortalApiResponse<OperationOrgDisclosure>
  >

  /** 新增场景下加载运营机构基础信息（id 为业务类型 2） */
  @Get('disclosure/loadBasicInfo/:id')
  static getBasicInfo: RequestFn<
    { id: string | number },
    PortalApiResponse<Partial<OperationOrgDisclosure>>
  >

  /** 校验产品和服务名称、已授权公共数据资源名称是否重复 */
  @Get('disclosure/checkResourceName')
  static checkResourceName: RequestFn<
    OperationOrgCheckNameParams,
    PortalApiResponse<boolean>
  >

  /** 新增运营机构 */
  @Post('disclosure/save')
  static save: RequestFn<OperationOrgSaveParams, PortalApiResponse<unknown>>

  /** 修改运营机构 */
  @Put('disclosure/update')
  static update: RequestFn<OperationOrgSaveParams, PortalApiResponse<unknown>>

  /** 删除运营机构 */
  @Delete('disclosure/delete/:id')
  static delete: RequestFn<{ id: string }, PortalApiResponse<unknown>>
}

export default OperationOrgApi
