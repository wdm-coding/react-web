import {
  EditableProTable,
  ProColumns,
  ProForm
} from '@ant-design/pro-components'
import { normalizeText } from '@/pages/Manage/FirstReg/modules/RegForm/utils/index'
import TableUpload from '@/pages/Manage/FirstReg/modules/RegForm/components/TableUpload'
import { Button, Form } from 'antd'
import { uuid } from '@/utils/common'
import { useState } from 'react'
interface questionItem {
  id: string
  keyName?: string
  title?: string
  description?: string
  detail?: string
  icon?: any[]
}
const Question = () => {
  const formIns = Form.useFormInstance()
  const [editableKeys, setEditableKeys] = useState<any[]>([])
  // 登记指南内容列表
  const questionColumns: ProColumns<questionItem>[] = [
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
      dataIndex: 'content',
      valueType: 'textarea',
      fieldProps: {
        normalize: normalizeText,
        maxLength: 300,
        showCount: true
      }
    },
    {
      title: '跳转字段',
      dataIndex: 'goWord',
      fieldProps: {
        normalize: normalizeText,
        maxLength: 300,
        showCount: true
      }
    },
    {
      title: '跳转地址',
      dataIndex: 'url',
      fieldProps: {
        normalize: normalizeText,
        maxLength: 300,
        showCount: true
      }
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
            <Button
              type='text'
              onClick={() => {
                const currentData = formIns?.getFieldValue('questionList')
                if (currentData?.length) {
                  const newData = currentData.filter(
                    (item: questionItem) => item.id !== row.id
                  )
                  formIns?.setFieldValue('questionList', newData)
                }
              }}
              style={{ color: '#FF4D4F' }}
            >
              删除
            </Button>
          </>
        )
      }
    }
  ]
  return (
    <ProForm.Item
      name='questionList'
      labelCol={{ span: 0 }}
      wrapperCol={{ span: 24 }}
    >
      <EditableProTable<questionItem>
        rowKey='id'
        columns={questionColumns}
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
          onChange: setEditableKeys
        }}
      />
    </ProForm.Item>
  )
}

export default Question
