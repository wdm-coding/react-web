import { useState } from 'react'
import { Button, Card, Form } from 'antd'
import {
  EditableProTable,
  ProForm,
  ProFormDependency,
  ProFormRadio,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
  type ProColumns
} from '@ant-design/pro-components'
import ImplementOrgApi from '@/api/annualDisclosure/implementOrg'
import { REGISTER_STATUS_OPTIONS } from '@/dict'
import { GRANT_CODE_OPTIONS } from '@/pages/Manage/AnnualDisclosure/constants'
import type { BasicPublicRow, EditableSectionProps } from '../../types'
import styles from '../../index.module.scss'

interface PublicDataSectionProps extends EditableSectionProps {
  /** 修改场景下的记录 id，用于资源名称查重 */
  recordId?: string
  onRemoveBasic: (row: BasicPublicRow) => void
}

/** 生成唯一行 key，避免快速连续添加时出现重复键 */
let publicRowSeed = 0
const createRowKey = () => `basic-${Date.now()}-${publicRowSeed++}`

/** 运营期限展示：兼容字符串与 Dayjs 两种值 */
const formatTerm = (term?: BasicPublicRow['operationTerm']) =>
  (term ?? [])
    .map((item) =>
      typeof item === 'string' ? item : item.format('YYYY-MM-DD')
    )
    .filter(Boolean)
    .join('至')

/** 需要逐字段校验的必填列 */
const VALIDATE_FIELDS = [
  'institutionName',
  'institutionCode',
  'operationTerm'
] as const

type ValidateField = (typeof VALIDATE_FIELDS)[number]

/** 单字段校验：机构名称、信用代码需非空，运营期限需为完整起止区间 */
const isFieldValid = (field: ValidateField, row?: BasicPublicRow) => {
  const value = row?.[field]
  if (field === 'operationTerm') {
    const term = Array.isArray(value) ? value : []
    return term.length === 2 && term.every(Boolean)
  }
  return typeof value === 'string' ? value.trim() !== '' : Boolean(value)
}

/** 公共数据资源授权信息区 */
const PublicDataSection = ({
  form,
  recordId,
  editableKeys,
  onEditableKeysChange,
  onRemoveBasic,
  isAdmin
}: PublicDataSectionProps) => {
  // 记录已触发过保存校验的行，仅该行展示错误态
  const [validatedRowKey, setValidatedRowKey] = useState<string>()

  // 已存在数据时隐藏添加按钮
  const hasAnyRow = Form.useWatch(
    (values) => (values.basicPublicList ?? []).length > 0,
    form
  )

  // 实时监听表格数据，字段值变化后同步刷新对应字段的校验状态
  const basicPublicList = Form.useWatch('basicPublicList', form)
  const currentRow = basicPublicList?.[0]

  /** 已触发校验且字段不合法时展示错误态，补全后自动恢复 */
  const getValidateStatus = (field: ValidateField): 'validating' | 'error' =>
    validatedRowKey != null &&
    currentRow?.key === validatedRowKey &&
    !isFieldValid(field, currentRow)
      ? 'error'
      : 'validating'

  const getList = (): BasicPublicRow[] => {
    return form.getFieldValue('basicPublicList') ?? []
  }

  // 进入编辑态
  const handleEdit = (row: BasicPublicRow) => {
    if (editableKeys.some((key) => String(key) === String(row.key))) return
    onEditableKeysChange([...editableKeys, row.key])
  }

  // 直接删除当前行，并同步数据源与可编辑状态
  const handleDelete = (row: BasicPublicRow) => {
    form.setFieldValue(
      'basicPublicList',
      getList().filter((item) => item.key !== row.key)
    )
    onEditableKeysChange(
      editableKeys.filter((key) => String(key) !== String(row.key))
    )
    if (row.id) onRemoveBasic(row)
  }

  // 取消编辑：未保存的新增行直接移除，其余行保留已填写内容并退出编辑
  const handleCancel = (row: BasicPublicRow) => {
    if (!row.isSaved) {
      form.setFieldValue(
        'basicPublicList',
        getList().filter((item) => item.key !== row.key)
      )
    }
    onEditableKeysChange(
      editableKeys.filter((key) => String(key) !== String(row.key))
    )
  }

  const columns: ProColumns<BasicPublicRow>[] = [
    {
      title: (
        <span>
          <em style={{ color: '#ff4d4f', margin: '0 4px' }}>*</em>
          已授权的运营机构名称
        </span>
      ),
      dataIndex: 'institutionName',
      key: 'institutionName',
      width: 280,
      formItemProps: {
        required: true,
        validateStatus: getValidateStatus('institutionName')
      },
      fieldProps: { maxLength: 150, showCount: true },
      tooltip:
        '按照规范程序获得授权，对授权范围内的公共数据资源进行开发运营的法人组织全称，应分别列示目前授权运营状态正常的运营机构，如为暂停或已终止状态则不列示，下面相同处理。示例：XXXX有限公司'
    },
    {
      title: (
        <span>
          <em style={{ color: '#ff4d4f', margin: '0 4px' }}>*</em>
          统一社会信用代码
        </span>
      ),
      dataIndex: 'institutionCode',
      key: 'institutionCode',
      width: 260,
      formItemProps: {
        validateStatus: getValidateStatus('institutionCode')
      },
      fieldProps: { maxLength: 20, showCount: true },
      tooltip:
        '按规范程序获得授权进行开发运营活动的法人组织在全国范围内唯一的法定身份识别码。示例：11110000MBXXXXXXXX'
    },
    {
      title: (
        <span>
          <em style={{ color: '#ff4d4f', margin: '0 4px' }}>*</em>
          运营期限
        </span>
      ),
      dataIndex: 'operationTerm',
      key: 'operationTerm',
      valueType: 'dateRange',
      width: 260,
      formItemProps: {
        validateStatus: getValidateStatus('operationTerm')
      },
      render: (_, row) => formatTerm(row.operationTerm),
      tooltip:
        '与运营机构签订运营协议期限。示例：2026年XX月XX日至2028年XX月XX日'
    },
    {
      title: '操作',
      valueType: 'option',
      width: 140,
      // 非管理员不展示自定义操作列
      render: isAdmin
        ? (_, row) =>
            row.isSaved
              ? [
                  <Button
                    key='edit'
                    type='link'
                    size='small'
                    onClick={() => handleEdit(row)}
                  >
                    编辑
                  </Button>,
                  <Button
                    key='delete'
                    type='link'
                    size='small'
                    danger
                    onClick={() => handleDelete(row)}
                  >
                    删除
                  </Button>
                ]
              : null
        : undefined
    }
  ]

  return (
    <Card size='small' title='公共数据资源授权信息区' className={styles.card}>
      <ProFormRadio.Group
        label='登记完成情况'
        name='registerStatus'
        options={REGISTER_STATUS_OPTIONS}
        rules={[{ required: true, message: '请选择登记完成情况' }]}
        tooltip='登记完成情况'
      />
      <ProFormText
        label='已授权公共数据资源名称'
        name='resourceName'
        placeholder='请输入内容'
        validateTrigger='onBlur'
        rules={[
          { required: true, message: '请输入已授权公共数据资源名称' },
          {
            validator: async (_, value: string) => {
              if (!value) return
              try {
                const res = await ImplementOrgApi.checkResourceName({
                  type: 1,
                  resourceName: value,
                  ...(recordId ? { id: recordId } : {})
                })
                if (!res?.data) {
                  throw new Error('数据资源名称已存在')
                }
              } catch (error) {
                throw error instanceof Error
                  ? error
                  : new Error('数据资源名称校验失败')
              }
            }
          }
        ]}
        fieldProps={{ maxLength: 300, showCount: true }}
        tooltip='授权运营机构加工使用和开发的公共数据资源名称，应与公共数据资源登记平台有关数据资源名称及登记确认单编号一致，如有多个应分别列出，暂时未完成在公共数据资源平台登记的应明确列为拟登记。示例：XX地区卫星遥感数据'
      />
      <ProFormDependency name={['registerStatus']}>
        {({ registerStatus }) => (
          <ProFormText
            label='登记确认单编号'
            name='confirmNo'
            placeholder='请输入内容'
            rules={[
              {
                required: registerStatus === '1',
                message: '请输入登记确认单编号'
              }
            ]}
            fieldProps={{ maxLength: 33, showCount: true }}
            tooltip='授权运营机构加工使用和开发的公共数据资源名称，应与公共数据资源登记平台有关数据资源名称及登记确认单编号一致。示例：XXXXX；'
          />
        )}
      </ProFormDependency>
      <ProFormSelect
        label='授权运营方式'
        name='grantCodeList'
        options={GRANT_CODE_OPTIONS}
        placeholder='请选择'
        rules={[{ required: true, message: '请选择授权运营方式' }]}
        fieldProps={{ mode: 'multiple' }}
        tooltip='整体授权、分领域授权、依场景授权等，如是多种授权方式结合，可填写XXX+XXX方式。示例：分领域授权'
      />
      <ProFormTextArea
        label='公共数据收费标准'
        name='pricing'
        placeholder='请输入'
        rules={[{ required: true, message: '请输入公共数据收费标准' }]}
        fieldProps={{ maxLength: 1000, showCount: true }}
        tooltip='授权主体（国家行业主管部门或地方人民政府）应统筹考虑不同应用场景下各类产品和服务的数据、算力、存储等资源使用，人力资源投入，以及销售规模等因素，制定运营机构提供的公共数据产品和服务的上限收费标准。具体可按产品数量、服务次数、服务时间、数据调用量等形式收费。'
      />
      <ProForm.Item
        label='授权机构信息'
        name='basicPublicList'
        required
        rules={[
          {
            validator: (_, value?: BasicPublicRow[]) =>
              value && value.length > 0
                ? Promise.resolve()
                : Promise.reject(new Error('请添加已授权的运营机构'))
          }
        ]}
        labelCol={{ span: 5 }}
        wrapperCol={{ span: 19 }}
      >
        <EditableProTable<BasicPublicRow>
          name='basicPublicList'
          rowKey='key'
          columns={columns}
          className={styles.editableTableNoHelp}
          scroll={{ x: 900 }}
          pagination={false}
          editable={
            isAdmin
              ? {
                  type: 'multiple',
                  editableKeys,
                  onChange: onEditableKeysChange,
                  onSave: async (_, row) => {
                    // 记录本行已触发校验，三个必填字段逐一校验
                    setValidatedRowKey(row.key)
                    const hasInvalidField = VALIDATE_FIELDS.some(
                      (field) => !isFieldValid(field, row)
                    )
                    if (hasInvalidField) return false
                    row.isSaved = true
                    // 归一化运营期限，避免 Dayjs 值携带时间部分
                    row.operationTerm = (row.operationTerm ?? []).map((item) =>
                      typeof item === 'string'
                        ? item
                        : item.format('YYYY-MM-DD')
                    )
                    return row
                  },
                  actionRender: (row, _config, defaultDoms) => [
                    defaultDoms.save,
                    <Button
                      key='cancel'
                      type='link'
                      size='small'
                      onClick={() => handleCancel(row)}
                    >
                      取消
                    </Button>
                  ]
                }
              : undefined
          }
          recordCreatorProps={
            isAdmin && !hasAnyRow
              ? {
                  position: 'bottom',
                  record: () => ({
                    key: createRowKey(),
                    institutionName: '',
                    institutionCode: '',
                    operationTerm: []
                  })
                }
              : false
          }
        />
      </ProForm.Item>
    </Card>
  )
}

export default PublicDataSection
