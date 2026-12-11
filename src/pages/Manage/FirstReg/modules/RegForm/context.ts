import { createContext } from 'react'
import type { Dispatch, SetStateAction } from 'react'

export interface FormContextValue {
  detail: any
  extraParams: any
  setExtraParams: Dispatch<SetStateAction<any>>
}

// 默认值仅作类型占位，实际使用时始终处于 RegForm 的 Provider 内
export const FormContext = createContext<FormContextValue>({
  detail: null,
  extraParams: null,
  setExtraParams: () => {}
})
