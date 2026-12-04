import {
  Delete,
  Get,
  Post,
  Put,
  type RequestFn
} from '@/services/http.decorator'
import type { PortalApiResponse } from '@/api/portal/common'

/** 已授权运营机构信息 */
export interface ImplementOrgBasicPublicItem {
  id?: string
  /** 运营机构名称 */
  institutionName?: string
  /** 统一社会信用代码 */
  institutionCode?: string
  /** 运营开始时间 */
  operateBeginDate?: string
  /** 运营结束时间 */
  operateEndDate?: string
}

/** 数据管理部门信息 */
export interface ImplementOrgDepartItem {
  id?: string
  /** 单位名称 */
  unitName?: string
  /** 联系人 */
  contactName?: string
  /** 联系电话 */
  contactPhone?: string
}

/** 实施机构披露信息 */
export interface ImplementOrgDisclosure {
  id: string
  /** 实施机构名称 */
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
  /** 已授权公共数据资源名称 */
  resourceName?: string
  /** 登记确认单编号 */
  confirmNo?: string
  /** 授权运营方式 */
  grantCodeList?: string[]
  /** 公共数据收费标准 */
  pricing?: string
  /** 创建时间 */
  createTime?: string
  /** 是否可编辑 */
  editable?: boolean
  /** 已授权运营机构信息 */
  basicPublicList?: ImplementOrgBasicPublicItem[]
  /** 数据管理部门信息 */
  dataMngDepartList?: ImplementOrgDepartItem[]
}

/** 列表查询参数 */
export interface ImplementOrgListQuery {
  /** 业务类型，固定为 1 */
  type: number
  /** 页码，从 1 开始 */
  pageNum: number
  /** 每页条数 */
  pageSize: number
  /** 授权开始时间 */
  operateBeginDate?: string
  /** 授权结束时间 */
  operateEndDate?: string
}

/** 列表分页结果 */
export interface ImplementOrgPageResult {
  content: ImplementOrgDisclosure[]
  totalElements: number | string
}

/** 保存/更新提交参数 */
export interface ImplementOrgSaveParams {
  id?: string
  /** 业务类型，固定为 1 */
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
  grantCodeList?: string[]
  pricing?: string
  basicPublicList?: Array<
    Required<
      Pick<ImplementOrgBasicPublicItem, 'institutionName' | 'institutionCode'>
    > & {
      id?: string
      /** 0-新增/修改，1-删除 */
      deleted: number
      operateBeginDate: string
      operateEndDate: string
    }
  >
  dataMngDepartList?: Array<
    Required<
      Pick<ImplementOrgDepartItem, 'unitName' | 'contactName' | 'contactPhone'>
    > & {
      id?: string
      /** 0-新增/修改，1-删除 */
      deleted: number
    }
  >
}

/** 资源名称重复校验参数 */
export interface CheckResourceNameParams {
  type: number
  resourceName: string
  id?: string
}

class ImplementOrgApi {
  /** 实施机构列表 */
  @Get('disclosure/list')
  static getList: RequestFn<
    ImplementOrgListQuery,
    PortalApiResponse<ImplementOrgPageResult>
  >

  /** 实施机构详情 */
  @Get('disclosure/detail/:id')
  static getDetail: RequestFn<
    { id: string },
    PortalApiResponse<ImplementOrgDisclosure>
  >

  /** 新增场景下加载当前用户机构基础信息（id 为业务类型 1） */
  @Get('disclosure/loadBasicInfo/:id')
  static getBasicInfo: RequestFn<
    { id: string | number },
    PortalApiResponse<Partial<ImplementOrgDisclosure>>
  >

  /** 校验已授权公共数据资源名称是否重复 */
  @Get('disclosure/checkResourceName')
  static checkResourceName: RequestFn<
    CheckResourceNameParams,
    PortalApiResponse<boolean>
  >

  /** 新增实施机构 */
  @Post('disclosure/save')
  static save: RequestFn<ImplementOrgSaveParams, PortalApiResponse<unknown>>

  /** 修改实施机构 */
  @Put('disclosure/update')
  static update: RequestFn<ImplementOrgSaveParams, PortalApiResponse<unknown>>

  /** 删除实施机构 */
  @Delete('disclosure/delete/:id')
  static delete: RequestFn<{ id: string }, PortalApiResponse<unknown>>
}

export default ImplementOrgApi
