import { useRequest as useRequestHook } from 'ahooks'
import type { Options } from 'ahooks/lib/useRequest/src/types'
interface ApiResponse<T> {
  code: number
  message: string
  data: T
}

export const useRequest = <T>(
  fetcher: (params?: any) => Promise<ApiResponse<T>>,
  options?: Options<any, any>
) => {
  const { run, data, loading, error, cancel, refresh, params, runAsync } =
    useRequestHook(
      async (params?: any): Promise<ApiResponse<T>> => {
        const { code, message, data: result } = await fetcher(params)
        if (code === 20000) {
          return {
            code,
            message,
            data: result
          }
        } else {
          return {
            code,
            message,
            data: null
          }
        }
      },
      {
        ...options
      }
    )
  return {
    run,
    data: data?.data,
    loading,
    code: data?.code,
    message: data?.message,
    runAsync,
    params,
    refresh,
    cancel,
    error
  }
}
