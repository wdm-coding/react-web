import type { StateCreator } from 'zustand'
import type { UserSlice } from '../types'
import AuthApi from '@/api/auth'
import UserApi from '@/api/user'
import ApprovalManage from '@/api/approvalManage'
import ObjectionApi from '@/api/objection'
import Encrypt from '@/utils/encrypt'
import { getEnvConfig } from '@/utils/common'

// 处理主体列表数据
const setInsList = (insList: any[], oldInsList: any[]) => {
  const oldCurrentIns = oldInsList?.find((v: any) => v?.isCurrent === 1)
  const newInsList = insList.map((item) => ({
    ...item,
    setDefault: item?.setDefault || 0,
    isCurrent: oldCurrentIns?.institutionCode === item?.institutionCode ? 1 : 0
  }))
  if (!oldCurrentIns) {
    newInsList.forEach((item: any, index: number) => {
      item.isCurrent = index === 0 ? 1 : 0
    })
  }
  return newInsList
}

const createUserSlice: StateCreator<
  UserSlice,
  [['zustand/persist', unknown], ['zustand/immer', never]],
  [],
  UserSlice
> = (set, get) => ({
  isLoggedIn: false,
  userInfo: null,
  captchaId: '',
  randomId: '',
  pendingCount: {
    dataRegisterApplyCount: 0, // 数据登记申请待办数量
    userApplyCount: 0 // 用户申请待办数量
  }, // 待办任务数量
  objectionCount: {
    //异议申诉数量
    submit: 0, // 提交数量
    receive: 0 // 接收数量
  },
  menuPermission: {
    isAdmin: false, // 是否是管理员
    isJoinSubject: false, // 个人是否加入主体
    isSubject: false, // 是否是主体
    isPersonal: false, // 是否是个人用户
    isMenuShowRegApply: false, // 是否授权 登记申请菜单
    isMenuShowCertManage: false, // 是否授权 确认单管理菜单
    isMenuShowAnnDis: false, // 是否显示公告
    isMenuShowImp: false, // 是否显示年度信息披露-实施机构管理
    isMenuShowOpt: false // 是否显示年度信息披露-运营机构管理
  },
  // 获取当前用户信息
  fetchCurrentUser: async () => {
    const res = await AuthApi.getCurrentUser({})
    if (res.code === 20000) {
      const insRes = await UserApi.getInsList()
      if (insRes.code === 20000) {
        const insList = setInsList(insRes?.data || [], get().userInfo?.insList)
        let currentIns = insList?.find((v: any) => v?.isCurrent === 1)
        let anthMenus = ['CertificateManage', 'Registration']
        if (res?.data?.personage) {
          anthMenus = await get().fetchMenusPermissions({
            subjectCode: currentIns?.institutionCode || ''
          })
        }
        set((state) => {
          state.userInfo = {
            ...(res?.data || {}),
            insList,
            currentIns,
            userName: res?.data?.personage
              ? res?.data?.userName
              : currentIns?.institutionName || '',
            menuShow: res?.data?.menuShow.concat(anthMenus || [])
          }
          state.menuPermission = {
            isAdmin: res?.data?.anAdmin,
            isJoinSubject: !!currentIns,
            isSubject: !res?.data?.personage,
            isPersonal: res?.data?.personage,
            isMenuShowRegApply: !!anthMenus?.includes('Registration'),
            isMenuShowCertManage: !!anthMenus?.includes('CertificateManage'),
            isMenuShowAnnDis: !!(
              res?.data?.menuShow?.includes('imp') ||
              res?.data?.menuShow?.includes('opt')
            ),
            isMenuShowImp: !!res?.data?.menuShow?.includes('imp'),
            isMenuShowOpt: !!res?.data?.menuShow?.includes('opt')
          }
        })
      }
    }
  },
  // 设置默认主体
  setDefaultIns: async (institutionCode: string) => {
    const { code, data } = await UserApi.setDefaultIns({ institutionCode })
    if (code === 20000 && data) {
      const insList = get().userInfo?.insList || []
      const newInsList = insList.map((item: any) => ({
        ...item,
        setDefault: item?.institutionCode === institutionCode ? 1 : 0
      }))
      window.$message.success('设置成功')
      set((state) => {
        state.userInfo = {
          ...state.userInfo,
          insList: newInsList
        }
      })
    }
  },
  // 切换主体
  switchIns: (institutionCode: string) => {
    const insList = get().userInfo?.insList || []
    const newInsList = insList.map((item: any) => ({
      ...item,
      isCurrent: item?.institutionCode === institutionCode ? 1 : 0
    }))
    set((state) => {
      state.userInfo = {
        ...state.userInfo,
        insList: newInsList
      }
    })
    window.$message.success('切换成功')
    window.location.reload()
  },
  // 获取验证码
  fetchCaptcha: async () => {
    const { code, data } = await AuthApi.getCaptcha()
    if (code === 20000) {
      set((state) => {
        state.captchaId = data?.captchaId || ''
      })
      return data?.captcha || ''
    }
  },
  // 获取密钥对
  fetchSecret: async () => {
    const { code, data } = await AuthApi.getSecret()
    if (code === 20000) {
      set((state) => {
        state.randomId = data?.randomId + data?.random || ''
      })
      return {
        random: data?.random || '',
        publicKey: data?.publicKey || ''
      }
    }
  },
  // 获取待办任务数量
  fetchPendingCount: async () => {
    if (!get().userInfo?.currentIns) return
    const { code, data } = await ApprovalManage.getExamineCount()
    if (code === 20000) {
      set((state) => {
        state.pendingCount = data
          ? {
              dataRegisterApplyCount: data?.dataRegisterApplyCount || 0,
              userApplyCount: data?.userApplyCount || 0
            }
          : {
              dataRegisterApplyCount: 0,
              userApplyCount: 0
            }
      })
    }
  },
  // 获取异议申诉数量
  fetchObjectionCount: async () => {
    const { code, data } = await ObjectionApi.getObjectionCount()
    if (code === 20000) {
      set((state) => {
        state.objectionCount = data
          ? {
              submit: data?.submit || 0,
              receive: data?.receive || 0
            }
          : {
              submit: 0,
              receive: 0
            }
      })
    }
  },
  // 获取菜单权限
  fetchMenusPermissions: async (params: any) => {
    const { code, data } = await UserApi.getMenusPermissions(params)
    if (code === 20000) {
      return data
    }
  },
  // 用户登录
  userLogin: async (params: any) => {
    const { authCode, tokenCookie } = params
    try {
      if (tokenCookie) {
        await get().fetchCurrentUser()
        set((state) => {
          state.isLoggedIn = true
        })
        return new Promise((resolve) => {
          resolve('/portal')
        })
      }
      const { random, publicKey } = await get().fetchSecret()
      const password = Encrypt({ random, publicKey }, params.password)
      if (authCode) {
        await AuthApi.Login(authCode)
      } else {
        await AuthApi.Login(
          { ...params, password },
          {
            headers: {
              randomid: `${get().randomId}`,
              captchaId: get().captchaId
            }
          }
        )
      }
      await get().fetchCurrentUser()
      set((state) => {
        state.isLoggedIn = true
      })
      return new Promise((resolve) => {
        resolve('/portal')
      })
    } catch (error) {
      set((state) => {
        state.isLoggedIn = false
      })
      set((state) => {
        state.userInfo = null
      })
      throw error
    }
  },
  // 用户注册
  userRegister: async (params: any, apiType: 'institution' | 'personage') => {
    try {
      const { random, publicKey } = await get().fetchSecret()
      const password = Encrypt({ random, publicKey }, params.password)
      await UserApi[apiType + 'Register'](
        { ...params, password },
        {
          headers: {
            randomid: `${get().randomId}`,
            captchaId: get().captchaId
          }
        }
      )
      return Promise.resolve(true)
    } catch (error) {
      throw error
    }
  },
  // 用户退出登录
  useLogout: async () => {
    try {
      const { code, data } = await AuthApi.Logout(
        getEnvConfig().loginType === 'local' ? { redirectUri: '/' } : {}
      )
      if (code === 20000) {
        get().clearCache()
        return Promise.resolve(data?.redirectUrl || '/portal')
      }
    } catch (error) {
      throw error
    }
  },
  // 检查是否已登录 (账号密码登录需要传redirectUrl)
  checkLogin: async () => {
    const redirectUri = new URL(
      window.location.pathname,
      window.location.origin
    ).href
    const { code, data } = await AuthApi.checkLogin(
      getEnvConfig().loginType === 'local' ? { redirectUri } : null
    )
    if (code === 20000) {
      if (data?.login) {
        await get().fetchCurrentUser()
        set((state) => {
          state.isLoggedIn = true
        })
      }
    }
  },
  // 清除登录缓存
  clearCache: () => {
    document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'
    document.cookie = 'hasToken=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'
    set((state) => {
      state.isLoggedIn = false
      state.userInfo = null
      state.randomId = ''
    })
  }
})

export default createUserSlice
