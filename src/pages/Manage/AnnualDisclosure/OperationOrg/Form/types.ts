import type { Key } from 'react'
import type { Dayjs } from 'dayjs'
import type { FormInstance } from 'antd'

/** 已授权的公共数据资源信息表单行 */
export interface BasicPublicRow {
  key: string
  id?: string
  /** 实施机构名称 */
  institutionName?: string
  /** 登记完成情况 */
  registerStatus?: string
  /** 已授权的公共数据资源名称 */
  dataRegistName?: string
  /** 确认单编号 */
  confirmNo?: string
  /** 运营期限 */
  operationTerm?: Array<string | Dayjs>
  isSaved?: boolean
}

/** 数据管理部门表单行 */
export interface DepartRow {
  key: string
  id?: string
  unitName?: string
  contactName?: string
  contactPhone?: string
  isSaved?: boolean
}

/** 信息维护表单值 */
export interface FormValues {
  disclosureName?: string
  disclosureCode?: string
  address?: string
  email?: string
  telephone?: string
  disclosureIndicator: '0' | '1'
  registerStatus?: '0' | '1'
  resourceName?: string
  confirmNo?: string
  productServiceMethodCode?: string
  productServiceMethod?: string
  sceneCode?: string
  scene?: string
  pricing?: string
  basicPublicList?: BasicPublicRow[]
  dataMngDepartList?: DepartRow[]
}

/** 可编辑表格区块公共属性 */
export interface EditableSectionProps {
  form: FormInstance<FormValues>
  editableKeys: Key[]
  onEditableKeysChange: (keys: Key[]) => void
  /** 是否管理员，影响表格可编辑状态 */
  isAdmin: boolean
}
