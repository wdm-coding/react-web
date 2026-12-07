import { Post, type RequestFn } from '@/services/http.decorator'

class ManageHomeApi {
  // 获取管理端首页主体信息
  @Post('home/getBodyInfo')
  static getBodyInfo: RequestFn<any, any>

  // 获取管理端首页业务待办
  @Post('home/handle')
  static getHandleItems: RequestFn<
    {
      pageNum: number
      pageSize: number
    },
    any
  >

  // 获取管理端首页我的消息
  @Post('home/noticeList')
  static getNoticeList: RequestFn<any, any>

  // 检查新消息是否存在
  @Post('home/existNotice')
  static existNotice: RequestFn<any, any>

  // 更新消息
  @Post('home/updateNotice')
  static updateNotice: RequestFn<
    {
      noticeId: string
      recordStatus?: number
      isRead?: 1
    },
    any
  >

  // 全部已读
  @Post('home/readAll')
  static readAllNotice: RequestFn<any, any>

  // 个人-申请加入主体
  @Post('home/entityApplyFor')
  static personApplyJoinSubject: RequestFn<
    {
      institutionName: string
      institutionCode: string
    },
    any
  >

  // 个人-解绑主体
  @Post('home/untieBody')
  static personUnbindSubject: RequestFn<
    {
      subjectRegistrationId: string
    },
    any
  >
}
export default ManageHomeApi
