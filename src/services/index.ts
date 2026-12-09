import axios, { InternalAxiosRequestConfig, AxiosResponse } from 'axios'
import { BaseResponse, RequestOpt } from './types'
import { useBoundStore } from '@/store'

// 创建实例
const http = axios.create({
  baseURL: '/api',
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求拦截
http.interceptors.request.use(
  (config: InternalAxiosRequestConfig & RequestOpt) => {
    const { userInfo } = useBoundStore.getState()
    config.headers['institutioncode'] =
      userInfo?.currentIns?.institutionCode || ''
    if (config.contentType) {
      config.headers['Content-Type'] = config.contentType
    }
    if (config.extraParams) {
      const { headers } = config.extraParams
      config.headers = { ...config.headers, ...headers }
    }
    return config
  }
)

// 响应拦截
http.interceptors.response.use(
  async (res: AxiosResponse<BaseResponse>): Promise<any> => {
    let resData: any = res.data
    // blob响应：文件流直接返回；错误JSON体先解码再走统一业务逻辑
    if (resData instanceof Blob) {
      if (
        resData.type === 'application/json' ||
        resData.type.includes('json')
      ) {
        resData = JSON.parse(await resData.text())
      } else {
        return {
          code: 20000,
          data: resData,
          msg: '成功'
        }
      }
    }
    if (resData.return_code === 20000) {
      return {
        code: 20000,
        data: resData.data,
        msg: resData.return_subMsg
      }
    } else {
      // 处理token过期情况
      const tokenMissMsg = ['当前会话未登录', '未提供有效的Token']
      if (
        resData.return_code === 50001 &&
        tokenMissMsg.includes(resData.return_subMsg)
      ) {
        const { clearCache } = useBoundStore.getState()
        clearCache()
        window.$message.error(`${resData.return_subMsg}，请重新登录`)
        return
      }
      window.$message.error(resData.return_subMsg || '系统异常')
      throw {
        code: resData.return_code,
        data: resData.data,
        msg: resData.return_subMsg
      }
    }
  },
  async (err) => {
    const status = err.response?.status
    // responseType为blob时错误响应体也是Blob，解码后才能拿到后端真实错误信息
    let respData = err.response?.data
    if (respData instanceof Blob) {
      try {
        respData = JSON.parse(await respData.text())
      } catch {
        respData = null
      }
    }
    let errorMsg = ''
    switch (status) {
      case 400:
        errorMsg = '请求参数错误'
        break
      case 401:
        const { message } = respData || {}
        errorMsg = message || 'token过期'
        window.location.href = '/login'
        // 需要重新登录
        break
      case 403:
        errorMsg = '无访问权限'
        break
      case 404:
        errorMsg = '路径不存在'
        break
      case 500:
        errorMsg = respData?.return_subMsg || respData?.message || '服务器异常'
        break
      default:
        errorMsg = '网络异常'
        break
    }
    window.$message.error(errorMsg)
    return Promise.reject(err)
  }
)

export default http
