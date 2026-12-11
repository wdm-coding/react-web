// 全局状态类型
import type { ReactNode } from 'react'

export interface GlobalSlice {
  env: 'test' | 'prod' | 'dev' // 环境 测试/生产/开发
  loginType: 'local' | 'third' // 登录类型 本地/第三方登录
  authModal: {
    isOpen: boolean // 是否打开登录弹窗
    content: ReactNode // 自定义提示内容，为空时使用默认文案
    open: (content?: ReactNode) => void // 打开登录弹窗，可传入自定义提示内容
    close: () => void // 关闭登录弹窗
  }
  // 菜单高亮
  menuCurrentKey: string | null // 菜单高亮的key
  setMenuCurrentKey: (keys: string | null) => void // 设置菜单高亮的key
  // 菜单展开的key
  menuOpenKeys: string[] // 菜单展开的key
  setMenuOpenKeys: (keys: string[]) => void // 设置菜单展开的key
  storage: Record<string, any> // 本地存储
  setItem: (key: string, value: any) => void // 设置本地存储
  getItem: (key: string) => any // 获取本地存储
  removeItem: (key: string) => void // 删除本地存储
  clearStorage: () => void // 清除本地存储
}

// 用户状态类型
export interface UserSlice {
  isLoggedIn: boolean // 是否登录
  userInfo: Record<string, any> | null // 当前登录用户信息
  fetchCurrentUser: () => Promise<void> // 获取当前用户信息
  fetchMenusPermissions: (params: any) => Promise<any> // 获取菜单权限
  userLogin: (params: any) => Promise<any> // 用户登录
  userRegister: (
    params: any,
    apiType: 'institution' | 'personage'
  ) => Promise<boolean> // 用户注册
  fetchCaptcha: () => Promise<any> // 获取图片验证码
  captchaId: string // 图片验证码id
  fetchSecret: () => Promise<any> // 获取加密公钥
  randomId: string // 加密随机数id
  useLogout: () => Promise<string> // 退出登录
  checkLogin: () => Promise<void> // 检查是否已登录
  clearCache: () => void // 清除登录缓存
  pendingCount: {
    dataRegisterApplyCount: number // 数据登记申请待办数量
    userApplyCount: number // 用户申请待办数量
  } // 待办任务数量
  objectionCount: {
    //异议申诉数量
    submit: number // 提交数量
    receive: number // 接收数量
  } // 异议申诉数量
  fetchPendingCount: () => Promise<void> // 获取待办任务数量
  fetchObjectionCount: () => Promise<void> // 获取异议申诉数量
  setDefaultIns: (institutionCode: string) => Promise<void> // 设置默认主体
  switchIns: (institutionCode: string) => void // 切换主体
  menuPermission: {
    isAdmin: boolean // 是否是管理员
    isJoinSubject: boolean // 个人是否加入主体
    isSubject: boolean // 是否是主体
    isPersonal: boolean // 是否是个人用户
    isMenuShowRegApply: boolean // 是否授权 登记申请菜单
    isMenuShowCertManage: boolean // 是否授权 确认单管理菜单
    isMenuShowAnnDis: boolean // 是否显示公告
    isMenuShowImp: boolean // 是否显示年度信息披露-实施机构管理
    isMenuShowOpt: boolean // 是否显示年度信息披露-运营机构管理
  } // 权限映射
}

// 系统配置状态类型
export interface SystemSlice {
  doorTitle: string | null // 门户标题
  platformTitle: string | null // 平台标题
  favicon: string | null // 系统图标
  userGuider: string | null // 用户手册
  fetchSystemConfig: (
    isRegTemp?: boolean
  ) => Promise<Record<string, any> | null> // 获取系统配置
}

export interface FileSlice {
  previewSrc: string | null // 预览图片地址
  previewOpen: boolean // 是否打开预览
  setPreview: (src: string | null, open: boolean) => void // 设置预览图片地址和可见性
}
export type BoundState = UserSlice & GlobalSlice & SystemSlice & FileSlice
