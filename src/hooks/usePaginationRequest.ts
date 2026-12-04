import { useRequest as useRequestHook } from 'ahooks'
import type { Options } from 'ahooks/lib/useRequest/src/types'
import { useMemo, useState } from 'react'
interface ApiResponse<T> {
  code: number
  message: string
  data: {
    content: T[]
    totalElements: number
    totalPages: number
    pageSize: string
  } | null
}
const usePaginationRequest = <T, U = any>(
  fetcher: (params?: U) => Promise<ApiResponse<T>>,
  // ahooks 的 TParams 为服务函数参数元组，故将 U 包装为 [params?: U]
  options?: Options<T, [params?: U]> & {
    defaultCurrent?: number
    defaultPageSize?: number
  }
) => {
  // 1. 处理默认分页参数
  const { defaultCurrent = 1, defaultPageSize = 10 } = options || {}
  const reqOptions: any = { ...options }
  delete reqOptions.defaultCurrent
  delete reqOptions.defaultPageSize

  // 2. 统一管理分页状态
  const [pageConfig, setPageConfig] = useState({
    current: defaultCurrent,
    pageSize: defaultPageSize,
    total: 0
  })

  // 3. 提供请求函数
  const { run, data, loading, error, cancel, refresh, params, runAsync } =
    useRequestHook(
      async (params?: U): Promise<ApiResponse<T>> => {
        const {
          code,
          message,
          data: result
        } = await fetcher({
          pageNum: pageConfig.current,
          pageSize: pageConfig.pageSize,
          ...params
        } as U)
        if (code === 20000) {
          setPageConfig((prev) => ({
            ...prev,
            total: Number(result?.totalElements || 0)
          }))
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
        ...reqOptions,
        refreshDeps: [
          pageConfig.current,
          pageConfig.pageSize,
          ...(reqOptions.refreshDeps || [])
        ]
      }
    )

  // 4. 提供分页组件的 props
  const paginationProps = useMemo(() => {
    return {
      current: pageConfig.current,
      pageSize: pageConfig.pageSize,
      total: pageConfig.total,
      showSizeChanger: true,
      showTotal: (total: number) => `共 ${total} 条`,
      onChange: (page: number, pageSize: number) => {
        setPageConfig((prev) => ({
          ...prev,
          current: pageSize === prev.pageSize ? page : 1,
          pageSize
        }))
      }
    }
  }, [pageConfig.current, pageConfig.pageSize, pageConfig.total])

  // 5. 提供重置分页的方法（用于搜索条件改变时）
  const resetPagination = () => {
    setPageConfig((prev) => ({ ...prev, current: 1 }))
  }

  return {
    run,
    list: data?.data?.content || ([] as T[]),
    loading,
    code: data?.code,
    message: data?.message,
    runAsync,
    params,
    refresh,
    cancel,
    error,
    total: pageConfig.total,
    paginationProps,
    resetPagination
  }
}
export default usePaginationRequest
