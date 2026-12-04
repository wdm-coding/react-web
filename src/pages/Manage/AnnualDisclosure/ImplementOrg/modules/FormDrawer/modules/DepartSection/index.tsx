import { Card } from 'antd'
import {
  EditableProTable,
  ProForm,
  type ProColumns
} from '@ant-design/pro-components'
import type { DepartRow, EditableSectionProps } from '../../types'
import styles from '../../index.module.scss'

interface DepartSectionProps extends EditableSectionProps {
  onRemoveDepart: (row: DepartRow) => void
}

/** 数据管理部门信息区 */
const DepartSection = ({
  editableKeys,
  onEditableKeysChange,
  onRemoveDepart
}: DepartSectionProps) => {
  const columns: ProColumns<DepartRow>[] = [
    {
      title: '单位名称',
      dataIndex: 'unitName',
      key: 'unitName',
      width: 200,
      fieldProps: { maxLength: 128, showCount: true }
    },
    {
      title: '联系人',
      dataIndex: 'contactName',
      key: 'contactName',
      width: 200,
      fieldProps: { maxLength: 128, showCount: true }
    },
    {
      title: '联系电话',
      dataIndex: 'contactPhone',
      key: 'contactPhone',
      width: 260,
      fieldProps: { maxLength: 128, showCount: true }
    },
    {
      title: '操作',
      valueType: 'option',
      width: 120
    }
  ]

  return (
    <Card size='small' title='数据管理部门信息区' className={styles.card}>
      <ProForm.Item name='dataMngDepartList' wrapperCol={{ span: 24 }}>
        <EditableProTable<DepartRow>
          name='dataMngDepartList'
          rowKey='key'
          columns={columns}
          maxLength={1}
          scroll={{ x: 900 }}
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
              if (row.id) onRemoveDepart(row)
            }
          }}
          recordCreatorProps={{
            position: 'bottom',
            record: () => ({
              key: String(Date.now()),
              unitName: '',
              contactName: '',
              contactPhone: ''
            })
          }}
        />
      </ProForm.Item>
    </Card>
  )
}

export default DepartSection
