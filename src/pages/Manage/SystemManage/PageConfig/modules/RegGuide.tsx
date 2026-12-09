import {
  EditableProTable,
  ProColumns,
  ProForm
} from '@ant-design/pro-components'
import { normalizeText } from '@/pages/Manage/FirstReg/modules/RegForm/utils/index'
import TableUpload from '@/pages/Manage/FirstReg/modules/RegForm/components/TableUpload'
import { Button, Form, Popconfirm } from 'antd'
import { uuid } from '@/utils/common'
import { Key, useState } from 'react'
interface regGuideItem {
  id: string
  keyName?: string
  title?: string
  description?: string
  detail?: string
  icon?: any[]
}
interface PortalConfigProps {
  setUploadCount: any
  uploadOnlyId: string
}
const RegGuide: React.FC<PortalConfigProps> = ({
  setUploadCount,
  uploadOnlyId
}) => {
  const formIns = Form.useFormInstance()
  const [editableKeys, setEditableKeys] = useState<any[]>([])
  // 登记指南内容列表
  const regGuideColumns: ProColumns<regGuideItem>[] = [
    {
      title: '标题',
      dataIndex: 'title',
      fieldProps: {
        normalize: normalizeText,
        maxLength: 300,
        showCount: true
      }
    },
    {
      title: '描述',
      dataIndex: 'description',
      valueType: 'textarea',
      fieldProps: {
        normalize: normalizeText,
        maxLength: 300,
        showCount: true
      }
    },
    {
      title: '详情(弹窗内容)',
      dataIndex: 'detail',
      valueType: 'textarea',
      fieldProps: {
        normalize: normalizeText,
        maxLength: 300,
        showCount: true
      }
    },
    {
      title: '图标',
      dataIndex: 'icon',
      className: 'uploadColumn',
      // 只读态展示文件名，避免直接显示存储路径
      render: (_, row: any) => row?.icon?.[0]?.response.split('/').pop() || '-',
      formItemRender: () => (
        <TableUpload
          uploadOnlyId={uploadOnlyId}
          setUploadCount={setUploadCount}
          fieldName='icon'
        />
      )
    },
    {
      title: '操作',
      valueType: 'option',
      render: (_, row, __, action) => {
        return (
          <>
            <Button
              type='text'
              onClick={() => {
                action?.startEditable?.(row.id)
              }}
              style={{ color: '#1890FF' }}
            >
              编辑
            </Button>
            <Popconfirm
              title='删除此项?'
              onConfirm={async () => {
                await onDelete(row.id, row)
                const currentData = formIns?.getFieldValue('regGuideList')
                if (currentData?.length) {
                  const newData = currentData.filter(
                    (item: regGuideItem) => item.id !== row.id
                  )
                  formIns?.setFieldValue('regGuideList', newData)
                }
              }}
            >
              <Button type='text' style={{ color: '#FF4D4F' }}>
                删除
              </Button>
            </Popconfirm>
          </>
        )
      }
    }
  ]
  const onDelete = async (key: Key, row: regGuideItem) => {
    console.log(key, row)
    return Promise.resolve()
  }
  return (
    <ProForm.Item
      name='regGuideList'
      labelCol={{ span: 0 }}
      wrapperCol={{ span: 24 }}
    >
      <EditableProTable<regGuideItem>
        rowKey='id'
        columns={regGuideColumns}
        scroll={{ x: 1200 }}
        toolBarRender={false}
        className='editableProTable'
        recordCreatorProps={{
          position: 'bottom',
          newRecordType: 'dataSource',
          record: () => ({
            id: uuid()
          }),
          creatorButtonText: '添加一行数据'
        }}
        editable={{
          type: 'multiple',
          editableKeys: editableKeys,
          onChange: setEditableKeys,
          onDelete: onDelete
        }}
      />
    </ProForm.Item>
  )
}

export default RegGuide
