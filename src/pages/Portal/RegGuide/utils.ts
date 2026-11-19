import type { SystemConfigItem } from '@/api/system'

/** 登记指南配置项 */
export interface RegistGuideItem {
  id?: string
  title: string
  description?: string
  detail?: string
  icon?: string
  index?: number
}

/** 常见问题配置项 */
export interface QuestionItem {
  id?: string
  title: string
  content?: string
  goWord?: string
  url?: string
}

/** 解析系统配置中指定 mark 的 JSON 值 */
export const parseSystemConfig = <T>(
  list: SystemConfigItem[],
  mark: string
): T[] =>
  list
    .filter((item) => item.mark === mark && typeof item.value === 'string')
    .flatMap((item) => {
      try {
        return [JSON.parse(item.value) as T]
      } catch {
        return []
      }
    })
