import { Post, type RequestFn } from '@/services/http.decorator'

class ManageHomeApi {
  // 获取管理端首页主体信息
  @Post('home/getBodyInfo')
  static getBodyInfo: RequestFn<any, any>

  // 获取管理端首页业务待办
  @Post('home/handleNotice')
  static getHandleItems: RequestFn<any, any>

  // 获取管理端首页我的消息
  @Post('home/noticeList')
  static getNoticeList: RequestFn<any, any>
}
export default ManageHomeApi
