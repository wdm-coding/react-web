import { Post, type RequestFn } from '@/services/http.decorator'
import type { PortalApiResponse } from '@/api/portal/common'

/** 系统操作日志 */
export interface OperationLogItem {
  id: string
  /** 操作模块 */
  module?: string
  /** 操作内容 */
  content?: string
  /** 操作详情 */
  contentDetails?: string
  /** 操作人 */
  operator?: string
  /** 客户端 ip */
  ip?: string
  /** 操作时间 */
  operationTime?: string
  /** 操作结果：true-成功，false-失败 */
  result?: boolean | string
}

/** 日志查询参数 */
export interface OperationLogQuery {
  /** 页码，从 1 开始 */
  pageNum: number
  /** 每页条数 */
  pageSize: number
  /** 与原型保持一致的业务标识 */
  issuance?: string
  /** 操作模块 */
  module?: string
  /** 操作类型 */
  operationType?: string | number
  /** 操作人 */
  operator?: string
  /** 客户端 ip */
  ip?: string
  /** 操作时间范围 */
  operationTimeRange?: string[]
  /** 操作详情关键字 */
  contentDetail?: string
  /** 操作结果 */
  result?: string
  /** 排序字段 */
  sortField?: string
  /** 排序方向 */
  sortDirection?: 'ASC' | 'DESC'
}

/** 日志分页结果 */
export interface OperationLogPageResult {
  content: OperationLogItem[]
  totalElements: number | string
}

class LogsApi {
  /** 分页查询系统日志 */
  @Post('log/page')
  static getList: RequestFn<
    OperationLogQuery,
    PortalApiResponse<OperationLogPageResult>
  >
}

export default LogsApi
