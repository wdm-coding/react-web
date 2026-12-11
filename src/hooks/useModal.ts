import { useShallow } from 'zustand/react/shallow'
import { useBoundStore } from '@/store'
import type {
  UserSlice,
  GlobalSlice,
  SystemSlice,
  BoundState,
  FileSlice
} from '@/store/types'

/** 切片名 → 切片状态类型映射 */
export interface SliceMap {
  user: Partial<UserSlice>
  global: GlobalSlice
  system: SystemSlice
  file: FileSlice
}

/**
 * 新增切片时：store/modules 下新增模块文件（自动扫描），并在此补充 SliceMap 类型与选择器
 */
const sliceSelectors: {
  [K in keyof SliceMap]: (state: BoundState) => SliceMap[K]
} = {
  user: ({
    isLoggedIn,
    userInfo,
    userLogin,
    userRegister,
    fetchCaptcha,
    captchaId,
    checkLogin,
    useLogout,
    pendingCount,
    objectionCount,
    fetchPendingCount,
    fetchObjectionCount,
    setDefaultIns,
    switchIns,
    menuPermission
  }) => ({
    isLoggedIn,
    userInfo,
    userLogin,
    userRegister,
    fetchCaptcha,
    captchaId,
    checkLogin,
    useLogout,
    pendingCount,
    objectionCount,
    fetchPendingCount,
    fetchObjectionCount,
    setDefaultIns,
    switchIns,
    menuPermission
  }),
  global: ({
    env,
    storage,
    authModal,
    setItem,
    getItem,
    removeItem,
    clearStorage,
    loginType,
    menuOpenKeys,
    setMenuOpenKeys,
    menuCurrentKey,
    setMenuCurrentKey
  }) => ({
    env,
    loginType,
    storage,
    authModal,
    setItem,
    getItem,
    removeItem,
    clearStorage,
    menuOpenKeys,
    setMenuOpenKeys,
    menuCurrentKey,
    setMenuCurrentKey
  }),
  file: ({ previewSrc, previewOpen, setPreview }) => ({
    previewSrc,
    previewOpen,
    setPreview
  }),
  system: ({
    doorTitle,
    platformTitle,
    favicon,
    userGuider,
    fetchSystemConfig
  }) => ({
    doorTitle,
    platformTitle,
    favicon,
    userGuider,
    fetchSystemConfig
  })
}

const useModal = <T extends keyof SliceMap>(name: T): SliceMap[T] => {
  return useBoundStore(useShallow(sliceSelectors[name]))
}

export default useModal
