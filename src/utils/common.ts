import dayjs from 'dayjs'

// 获取环境变量
interface EnvConfig {
  mode: 'dev' | 'prod' | 'test'
  loginType: 'local' | 'third'
}
const envEmun = {
  development: 'dev',
  production: 'prod',
  test: 'test'
}
// 获取环境变量
export const getEnvConfig = (): EnvConfig => {
  const config = {
    mode: envEmun[import.meta.env.MODE],
    loginType: import.meta.env.VITE_LOGIN_TYPE
  }
  return config
}

// 生成唯一id
export const uuid = () => {
  return crypto.randomUUID()
}

// 输入性文本去空格
export const normalizeText = (value: string) => value?.replace(/\s/g, '') || ''

// 日期范围格式化
export const dateRangeFormat = (value: any[], format: string = 'YYYY-MM-DD') =>
  value?.map((item) => item?.format(format)) || []

// 设置回显日期范围
export const getDateRange = (
  start: string,
  end: string,
  format: string = 'YYYY-MM-DD'
) => {
  if (!start || !end) {
    return []
  }
  return [start, end].map((item) => dayjs(item).format(format))
}
