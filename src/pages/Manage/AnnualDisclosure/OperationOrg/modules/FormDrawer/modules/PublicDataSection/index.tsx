import { Card } from 'antd'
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
import OperationOrgApi from '@/api/annualDisclosure/operationOrg'
import { REGISTER_STATUS_OPTIONS } from '@/dict'
import {
  PRODUCT_SERVICE_METHOD_OPTIONS,
  PRODUCT_SERVICE_TYPE_OPTIONS
} from '../../../../../constants'
import type { BasicPublicRow, EditableSectionProps } from '../../types'
import styles from '../../index.module.scss'

interface PublicDataSectionProps extends EditableSectionProps {
  /** 修改场景下的记录 id，用于名称查重 */
  recordId?: string
  onRemoveBasic: (row: BasicPublicRow) => void
}

/** 已授权的公共数据资源信息区 */
const PublicDataSection = ({
  form,
  recordId,
  editableKeys,
  onEditableKeysChange,
  onRemoveBasic
}: PublicDataSectionProps) => {
  const columns: ProColumns<BasicPublicRow>[] = [
    {
      title: '实施机构名称',
      dataIndex: 'institutionName',
      key: 'institutionName',
      width: 280,
      formItemProps: {
        rules: [{ required: true, message: '请输入实施机构名称' }]
      },
      fieldProps: { maxLength: 300, showCount: true },
      tooltip:
        '县级以上地方各级人民政府或国家行业主管部门结合授权模式确定的、具体负责组织开展授权运营活动的单位全称。示例：XX市政务服务和数据中心'
    },
    {
      title: '登记完成情况',
      dataIndex: 'registerStatus',
      key: 'registerStatus',
      width: 140,
      valueType: 'select',
      valueEnum: Object.fromEntries(
        REGISTER_STATUS_OPTIONS.map((item) => [item.value, item.label])
      ),
      formItemProps: {
        rules: [{ required: true, message: '请输入登记完成情况' }]
      }
    },
    {
      title: '已授权的公共数据资源名称',
      dataIndex: 'dataRegistName',
      key: 'dataRegistName',
      width: 220,
      formItemProps: (_, { entity }) => ({
        validateTrigger: 'onBlur',
        rules: [
          {
            required: true,
            message: '请输入已授权的公共数据资源名称'
          },
          {
            validator: async (_, value: string) => {
              if (!value) return
              const res = await OperationOrgApi.checkResourceName({
                type: 2,
                dataRegistName: value,
                ...(entity?.id ? { id: entity.id } : {})
              })
              if (!res?.data) throw new Error('数据资源名称已存在')
              const list: BasicPublicRow[] =
                form.getFieldValue('basicPublicList') ?? []
              const duplicated = list
                .filter((row) => row.key !== entity?.key)
                .some((row) => row.dataRegistName === value)
              if (duplicated) throw new Error('数据资源名称名称已存在')
            }
          }
        ]
      }),
      fieldProps: { maxLength: 150, showCount: true },
      tooltip:
        '授权运营机构加工使用和开发的公共数据资源名称，应与公共数据资源登记平台有关数据资源名称及登记确认单编号一致，如有多个应分别列出，暂时未完成在公共数据资源平台登记的应明确列为拟登记。示例：XX地区卫星遥感监测数据服务'
    },
    {
      title: '确认单编号',
      dataIndex: 'confirmNo',
      key: 'confirmNo',
      width: 220,
      formItemProps: {
        rules: [{ required: true, message: '请输入确认单编号' }]
      },
      fieldProps: { maxLength: 33, showCount: true },
      tooltip:
        '实施机构加工使用和开发的公共数据资源名称，应与公共数据资源登记平台有关数据资源名称及登记确认单编号一致。示例：XXXXX'
    },
    {
      title: '运营期限',
      dataIndex: 'operationTerm',
      key: 'operationTerm',
      valueType: 'dateRange',
      width: 250,
      formItemProps: {
        rules: [{ required: true, message: '请输入运营期限' }]
      },
      render: (_, row) => row.operationTerm?.join('至') || '',
      tooltip:
        '与运营机构签订运营协议期限。示例：2026年XX月XX日至2028年XX月XX日'
    },
    {
      title: '操作',
      valueType: 'option',
      width: 140
    }
  ]

  return (
    <Card
      size='small'
      title='已授权的公共数据资源信息区'
      className={styles.card}
    >
      <ProFormRadio.Group
        label='登记完成情况'
        name='registerStatus'
        options={REGISTER_STATUS_OPTIONS}
        rules={[{ required: true, message: '请选择登记完成情况' }]}
        tooltip='登记完成情况'
      />
      <ProFormText
        label='产品和服务名称'
        name='resourceName'
        placeholder='请输入产品和服务名称'
        validateTrigger='onBlur'
        rules={[
          { required: true, message: '请输入产品和服务名称' },
          {
            validator: async (_, value: string) => {
              if (!value) return
              try {
                const res = await OperationOrgApi.checkResourceName({
                  type: 2,
                  resourceName: value,
                  ...(recordId ? { id: recordId } : {})
                })
                if (!res?.data) throw new Error('产品和服务名称已存在')
              } catch (error) {
                throw error instanceof Error
                  ? error
                  : new Error('名称唯一性校验失败')
              }
            }
          }
        ]}
        fieldProps={{ maxLength: 150, showCount: true }}
        tooltip='运营机构基于已授权的公共数据资源开发的公共数据产品和服务名称，应与公共数据资源登记平台有关数据产品和服务名称及登记确认单编号一致，如有多个应分别列示，暂时未完成在公共数据资源平台登记的应明确列为拟登记。示例：XX地区卫星遥感产品'
      />
      <ProFormDependency name={['registerStatus']}>
        {({ registerStatus }) => (
          <ProFormText
            label='登记确认单编号'
            name='confirmNo'
            placeholder='请输入登记确认单编号'
            rules={[
              {
                required: registerStatus === '1',
                message: '请输入登记确认单编号'
              }
            ]}
            fieldProps={{ maxLength: 33, showCount: true }}
            tooltip='运营机构基于已授权的公共数据资源开发的公共数据产品和服务名称，应与公共数据资源登记平台有关数据产品和服务名称及登记确认单编号一致。示例：XXXXX'
          />
        )}
      </ProFormDependency>
      <ProFormSelect
        label='产品和服务方式'
        name='productServiceMethodCode'
        options={PRODUCT_SERVICE_METHOD_OPTIONS}
        placeholder='请选择'
        rules={[{ required: true, message: '请选择产品和服务方式' }]}
        tooltip='对外提供公共数据产品和服务的方式，包括模型、核验（反馈是或否等核验结果）、指数、报告等。示例：核验接口'
      />
      <ProFormDependency name={['productServiceMethodCode']}>
        {({ productServiceMethodCode }) =>
          productServiceMethodCode === 'OTHER' ? (
            <ProFormTextArea
              label='其他产品和服务方式'
              name='productServiceMethod'
              placeholder='请输入其他产品和服务方式'
              rules={[{ required: true, message: '请输入其他产品和服务方式' }]}
              fieldProps={{ maxLength: 100, showCount: true }}
            />
          ) : null
        }
      </ProFormDependency>
      <ProFormRadio.Group
        label='产品和服务类型'
        name='sceneCode'
        options={PRODUCT_SERVICE_TYPE_OPTIONS}
        rules={[{ required: true, message: '请选择产品和服务类型' }]}
        tooltip='运营机构基于已授权的公共数据资源开发形成的公共数据产品和服务，在用于公共治理、公益事业等方面的具体模式。示例：农村义务教育学生营养改善评估'
      />
      <ProFormTextArea
        label='产品和服务应用场景'
        name='scene'
        placeholder='请输入'
        rules={[{ required: true, message: '请输入产品和服务的应用场景' }]}
        fieldProps={{ maxLength: 1000, showCount: true }}
      />
      <ProFormTextArea
        label='产品和服务的收费标准'
        name='pricing'
        placeholder='请输入'
        rules={[{ required: true, message: '请输入产品和服务的收费标准' }]}
        fieldProps={{ maxLength: 1000, showCount: true }}
        tooltip='运营机构根据授权主体（国家行业主管部门或地方人民政府）制定的公共数据运营服务费上限收费标准确定的具体收费标准。对用于公共治理、公益事业的产品和服务，应列明免费使用。示例：使用量小于XX万条，每条0.X元'
      />
      <ProForm.Item
        label='实施机构信息'
        name='basicPublicList'
        rules={[
          {
            validator: (_, value?: BasicPublicRow[]) =>
              value && value.length > 0
                ? Promise.resolve()
                : Promise.reject(new Error('请添加实施机构'))
          }
        ]}
        labelCol={{ span: 5 }}
        wrapperCol={{ span: 19 }}
      >
        <EditableProTable<BasicPublicRow>
          name='basicPublicList'
          rowKey='key'
          columns={columns}
          scroll={{ x: 1120 }}
          pagination={false}
          editable={{
            type: 'multiple',
            editableKeys,
            onChange: onEditableKeysChange,
            onSave: async (_, row) => {
              row.isSaved = true
              return row
            },
            onDelete: async (_, row) => {
              if (row.id) onRemoveBasic(row)
            }
          }}
          recordCreatorProps={{
            position: 'bottom',
            record: () => ({
              key: String(Date.now()),
              institutionName: '',
              registerStatus: undefined,
              dataRegistName: '',
              confirmNo: '',
              operationTerm: []
            })
          }}
        />
      </ProForm.Item>
    </Card>
  )
}

export default PublicDataSection
