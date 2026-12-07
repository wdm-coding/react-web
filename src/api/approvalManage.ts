import { Post, type RequestFn } from '@/services/http.decorator'
import type {
  ApprovaListQuery,
  ApprovaListItem,
  JoinListItem,
  JoinListQuery
} from '@/api/types/approvalManage'
import { Response, PageListResult } from '@/api/types/common'
class ApprovalManageApi {
  // 审批待办-我的待办-登记审批列表
  @Post('registrationApplyFor/examineList')
  static getExamineList: RequestFn<
    ApprovaListQuery,
    Response<PageListResult<ApprovaListItem>>
  >

  // 审批待办-我的待办-登记审批详情
  @Post('registrationApplyFor/examine')
  static examineRegister: RequestFn<
    { dataRegistId: string; description?: string; examine?: number },
    Response<any>
  >

  // 审批待办-我的待办-申请加入处理
  @Post('waitToBeDone/bodyExamineList')
  static getJoinTodoList: RequestFn<
    JoinListQuery,
    Response<PageListResult<JoinListItem>>
  >

  // 审批待办-我的已办-登记审批列表
  @Post('registrationApplyFor/completedList')
  static getCompletedList: RequestFn<
    ApprovaListQuery,
    Response<PageListResult<ApprovaListItem>>
  >
  // 审批待办-我的已办-申请加入处理
  @Post('user/completedList')
  static getJoinCompletedList: RequestFn<
    JoinListQuery,
    Response<PageListResult<JoinListItem>>
  >

  // 审批详情
  @Post('waitToBeDone/details')
  static getJoinDetail: RequestFn<{ entityApplyForId: string }, Response<any>>

  // 主体审批用户加入申请
  @Post('waitToBeDone/examineState')
  static subjectApproveJoinApply: RequestFn<
    {
      entityApplyForId: string
      refuseReason?: string
      type: 1 | -1
    },
    Response<any>
  >

  // 获取审批待办计数
  @Post('registrationApplyFor/myTodoListStatistics')
  static getExamineCount: RequestFn<any, any>
}

export default ApprovalManageApi
