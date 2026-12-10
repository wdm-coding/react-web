import { Card } from 'antd'
import type { FormInstance, RadioChangeEvent } from 'antd'
import { ProFormRadio, ProFormText } from '@ant-design/pro-components'
import { DISCLOSURE_INDICATOR_OPTIONS } from '@/dict'
import type { FormValues } from '../../types'
import styles from '../../index.module.scss'

interface BasicInfoSectionProps {
  form: FormInstance<FormValues>
  isAdmin: boolean
  onIndicatorChange: (event: RadioChangeEvent) => void
}

/** 实施机构基础信息区 */
const BasicInfoSection = ({
  isAdmin,
  onIndicatorChange
}: BasicInfoSectionProps) => {
  return (
    <Card size='small' title='实施机构基础信息区' className={styles.card}>
      <ProFormText
        label='实施机构名称'
        name='disclosureName'
        placeholder='请输入内容'
        disabled={!isAdmin}
        rules={[{ required: true, message: '请输入实施机构名称' }]}
        fieldProps={{ maxLength: 300, showCount: true }}
        tooltip='县级以上地方各级人民政府或国家行业主管部门结合授权模式确定的、具体负责组织开展授权运营活动的单位全称。示例：XX省XX市大数据管理中心'
      />
      <ProFormText
        label='统一社会信用代码'
        name='disclosureCode'
        placeholder='请输入内容'
        disabled={!isAdmin}
        fieldProps={{ maxLength: 20, showCount: true }}
        tooltip='实施机构作为法人或其他社会组织在全国范围内唯一的法定身份识别码。如实施机构是单位内设机构，没有统一社会信用代码则不填。示例：11110000MBXXXXXXXX'
      />
      <ProFormText
        label='地址（含邮编）'
        name='address'
        placeholder='请输入内容'
        rules={[{ required: true, message: '请输入地址' }]}
        fieldProps={{ maxLength: 300, showCount: true }}
        tooltip='地址（含邮编）'
      />
      <ProFormText
        label='邮箱'
        name='email'
        placeholder='请输入内容'
        rules={[
          { required: true, message: '请输入邮箱' },
          { type: 'email', message: '请输入正确的邮箱' }
        ]}
        fieldProps={{ maxLength: 100, showCount: true }}
        tooltip='请提供可接收邮件的邮箱'
      />
      <ProFormText
        label='固定电话'
        name='telephone'
        placeholder='请输入固定电话'
        rules={[{ required: true, message: '请输入固定电话' }]}
        fieldProps={{ maxLength: 100, showCount: true }}
        tooltip='请提供可联系的电话号码'
      />
      <ProFormRadio.Group
        label='指标披露'
        name='disclosureIndicator'
        options={DISCLOSURE_INDICATOR_OPTIONS}
        rules={[{ required: true, message: '请选择指标披露' }]}
        tooltip='登记完成情况'
        fieldProps={{ onChange: onIndicatorChange }}
      />
    </Card>
  )
}

export default BasicInfoSection
