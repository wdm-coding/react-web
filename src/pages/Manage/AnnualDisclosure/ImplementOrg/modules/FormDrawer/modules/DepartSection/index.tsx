import { Button, Card, Form } from 'antd'
import {
  EditableProTable,
  ProForm,
  type ProColumns
} from '@ant-design/pro-components'
import type { DepartRow, EditableSectionProps } from '../../types'
import styles from '../../index.module.scss'

/** 生成唯一行 key，避免快速连续添加时出现重复键 */
let departRowSeed = 0
const createRowKey = () => `depart-${Date.now()}-${departRowSeed++}`

interface DepartSectionProps extends EditableSectionProps {
  onRemoveDepart: (row: DepartRow) => void
}

/** 数据管理部门信息区 */
const DepartSection = ({
  form,
  editableKeys,
  onEditableKeysChange,
  onRemoveDepart
}: DepartSectionProps) => {
  const getList = (): DepartRow[] =>
    form.getFieldValue('dataMngDepartList') ?? []

  // 进入编辑态
  const handleEdit = (row: DepartRow) => {
    if (editableKeys.some((key) => String(key) === String(row.key))) return
    onEditableKeysChange([...editableKeys, row.key])
  }

  // 直接删除当前行，并同步数据源与可编辑状态
  const handleDelete = (row: DepartRow) => {
    form.setFieldValue(
      'dataMngDepartList',
      getList().filter((item) => item.key !== row.key)
    )
    onEditableKeysChange(
      editableKeys.filter((key) => String(key) !== String(row.key))
    )
    if (row.id) onRemoveDepart(row)
  }

  // 取消编辑：未保存的新增行直接移除，其余行保留已填写内容并退出编辑
  const handleCancel = (row: DepartRow) => {
    if (!row.isSaved) {
      form.setFieldValue(
        'dataMngDepartList',
        getList().filter((item) => item.key !== row.key)
      )
    }
    onEditableKeysChange(
      editableKeys.filter((key) => String(key) !== String(row.key))
    )
  }

  const columns: ProColumns<DepartRow>[] = [
    {
      title: '单位名称',
      dataIndex: 'unitName',
      key: 'unitName',
      width: 260,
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
      width: 200,
      fieldProps: { maxLength: 128, showCount: true }
    },
    {
      title: '操作',
      valueType: 'option',
      width: 120,
      // 普通展示态：仅已保存的行展示「编辑」「删除」
      render: (_, row) =>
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
    }
  ]

  return (
    <Card size='small' title='数据管理部门信息区' className={styles.card}>
      <ProForm.Item name='dataMngDepartList' wrapperCol={{ span: 24 }}>
        <EditableProTable<DepartRow>
          name='dataMngDepartList'
          rowKey='key'
          columns={columns}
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
          }}
          recordCreatorProps={{
            position: 'bottom',
            record: () => ({
              key: createRowKey(),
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
