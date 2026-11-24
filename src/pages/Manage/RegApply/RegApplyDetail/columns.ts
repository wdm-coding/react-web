import { ReactNode } from 'react'
interface Column {
  key: string
  label: string
  content?: string | number | ReactNode
  span?: number
  visible?: (record: any) => boolean
}
const columns: Record<string, Column[]> = {
  baseData: [
    {
      label: '登记数据名称',
      key: 'dataRegistName',
      span: 24
    },
    {
      label: '资源覆盖地区',
      key: 'coverArea'
    },
    {
      label: '行业分类',
      key: 'industryType'
    },
    {
      label: '数据类型',
      key: 'dataType'
    },
    {
      label: '登记数据类型',
      key: 'regApproType'
    }
  ]
}

export default columns
