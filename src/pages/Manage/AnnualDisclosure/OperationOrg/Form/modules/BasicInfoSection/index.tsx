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

/** 运营机构基础信息区 */
const BasicInfoSection = ({
  isAdmin,
  onIndicatorChange
}: BasicInfoSectionProps) => {
  return (
    <Card size='small' title='运营机构基础信息区' className={styles.card}>
      <ProFormText
        label='运营机构名称'
        name='disclosureName'
        placeholder='请输入内容'
        disabled={!isAdmin}
        rules={[{ required: true, message: '请输入运营机构名称' }]}
        fieldProps={{ maxLength: 300, showCount: true }}
        tooltip='按照规范程序获得授权，对授权范围内的公共数据资源进行开发运营的法人组织名称。示例：XXX数据公司'
      />
      <ProFormText
        label='统一社会信用代码'
        name='disclosureCode'
        placeholder='请输入内容'
        disabled={!isAdmin}
        fieldProps={{ maxLength: 20, showCount: true }}
        tooltip='按规范程序获得授权进行开发运营活动的法人组织在全国范围内唯一的法定身份识别码。示例：11110000MBXXXXXXXX'
      />
      <ProFormText
        label='地址（含邮编）'
        name='address'
        placeholder='请输入内容'
        rules={[{ required: true, message: '请输入地址' }]}
        fieldProps={{ maxLength: 300, showCount: true }}
        tooltip='运营机构实际办公地址（含邮编）'
      />
      <ProFormText
        label='邮箱'
        name='email'
        placeholder='请输入邮箱'
        rules={[{ required: true, message: '请输入正确的邮箱', type: 'email' }]}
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
        rules={[{ required: true, message: '请选择登记完成情况' }]}
        tooltip='登记完成情况'
        fieldProps={{ onChange: onIndicatorChange }}
      />
    </Card>
  )
}

export default BasicInfoSection
