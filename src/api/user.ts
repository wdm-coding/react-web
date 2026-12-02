import { Post, type RequestFn } from '@/services/http.decorator'

class UserApi {
  // 个人用户注册
  @Post('signIn/personage')
  static personageRegister: (
    params: any,
    extraParams?: any
  ) => RequestFn<any, any>

  // 企业用户注册
  @Post('signIn/institution')
  static institutionRegister: (
    params: any,
    extraParams?: any
  ) => RequestFn<any, any>

  // 获取主体列表
  @Post('user/getInstitutionList')
  static getInsList: RequestFn<any, any>

  // 获取账号信息
  @Post('accountInfo/getAccountInfo')
  static getAccountInfo: RequestFn<any, any>

  // 获取确认单管理与登记审请菜单权限 subjectCode=91620103MA73CK0N0P - 个人账号调用
  @Post('userMenu/getMenus', { paramsAsQuery: true })
  static getMenusPermissions: RequestFn<{ subjectCode: string }, any>

  // 校验用户是否存在
  @Post('user/getUserInfo')
  static getUserId: RequestFn<any, any>

  // 校验主体是否存在
  @Post('user/checkInstitution')
  static checkInstitutionExist: RequestFn<any, any>

  // 主体邀请用户加入
  @Post('user/inviteUser')
  static subJectInviteUser: RequestFn<
    {
      userId: string
    },
    any
  >
}

export default UserApi
