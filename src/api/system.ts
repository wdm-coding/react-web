import { Post, Delete, Get, type RequestFn } from '@/services/http.decorator'

/** 系统配置项 */
export interface SystemConfigItem {
  systemConfigId: string // 配置id
  keyName: string // 配置键名
  value: string // 配置值
  mark: string // 配置标识
}

/** 系统配置分页数据 */
export interface SystemConfigPageData {
  content: SystemConfigItem[]
  totalElements: string
  pageSize: string
  totalPages: number
}

class SystemApi {
  // 分页获取系统配置
  @Post('/systemConfig/page')
  static getSystemConfig: RequestFn<{ pageSize: number }, any>

  // 更新系统配置
  @Post('systemConfig/saveOrUpdateBatch')
  static updateSystemConfig: RequestFn<any, any>

  // 删除单个配置项
  @Delete('systemConfig/delByKeyName', { paramsAsQuery: true })
  static deleteSystemConfig: RequestFn<{ keyName: string }, any>

  // 获取所有用户id
  @Get('user/allUser')
  static getAllUserList: RequestFn<any, any>

  // 获取“实施机构信息管理” 菜单授权用户id 与 “运营机构信息管理” 菜单授权用户id
  @Get('userMenu/getAssign')
  static getAssignUserList: RequestFn<any, any>

  // 授权“实施机构信息管理” 菜单与 “运营机构信息管理” 菜单权限
  @Post('userMenu/assign', {
    contentType: 'application/x-www-form-urlencoded'
  })
  static assignMenus: RequestFn<
    {
      type: 'imp' | 'opt'
      userIds: string
    },
    any
  >
}

export default SystemApi
