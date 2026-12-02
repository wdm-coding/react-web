/** 机构用户管理列表查询参数 */
export interface InsUserListQuery {
  pageNum: number
  pageSize: number
  state?: number // 账号状态:
  userName?: string // 用户名称
}

/** 机构用户管理列表项 */
export interface InsUserItem {
  entityApplyForId: string
  userName: string
  institutionName: string
  telephone: string
  state: number
  joinTime?: string
  userId?: string
  userType?: number
  updatedTime?: string
}

/** 主体账号信息/个人账号基本信息 */
export interface AccountInfo {
  /** 主体名称 */
  institutionName: string
  /** 统一社会信用代码 */
  institutionCode: string
  /** 主体性质 */
  institutionType: string
  /** 注册国家 */
  country: string
  /** 注册地址 */
  region: string
  /** 主体登记ID */
  subjectRegistrationId: string
  /** 法人名称 */
  corpnName: string
  /** 法人证件类型 */
  corpnIdType: string
  /** 法人身份证号 */
  corpnIdNumber: string
  /** 法人手机号 */
  corpnTelephone: string
  /** 用户名称 */
  userName: string
  /** 联系电话 */
  telephone: string
  /** 证件类型 */
  idType: string
  /** 证件号码 */
  idNumber: string
  /** 证件有效期起 */
  idStartTime: string
  /** 证件有效期止 */
  idEndTime: string
  /** 创建时间 */
  createdTime: string
  /** 最后登录时间 */
  lastLoginTime: string
}

// 主体-申请邀请记录列表查询参数
export interface SubjectInviteRecordListQuery {
  pageNum: number
  pageSize: number
  joinType?: string
  userName?: string
  state?: string
}

// 主体-申请邀请记录列表项
export interface SubjectInviteRecordItem {
  entityApplyForId: string
  userName: string
  state: string
  examineTime: string
  refuseReason: string
  applyForTime: string
  idNumber: string
}
// 个人-申请邀请记录列表查询参数
export interface PersonInviteRecordListQuery {
  pageNum: number
  pageSize: number
  joinType?: string
  userName?: string
  institutionName?: string
  state?: string
}

// 个人-申请邀请记录列表项
export interface PersonInviteRecordItem {
  entityApplyForId: string
  state: string
  examineTime: string
  refuseReason: string
  applyForTime: string
}
