import {
  EditableProTable,
  ProColumns,
  ProForm,
  ProFormUploadButton
} from '@ant-design/pro-components'
import { normalizeText } from '@/pages/Manage/FirstReg/modules/RegForm/utils/index'
import { Button, Form } from 'antd'
import { uuid } from '@/utils/common'
import { useState } from 'react'
import useCustomUpload from '@/hooks/useCustomUpload'
interface questionItem {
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
const Question: React.FC<PortalConfigProps> = ({
  setUploadCount,
  uploadOnlyId
}) => {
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
    <>
      <ProForm.Item
        name='questionList'
        label='用户指南列表'
        labelCol={{ span: 3 }}
        wrapperCol={{ span: 21 }}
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
      <ProFormUploadButton
        labelCol={{ span: 3 }}
        wrapperCol={{ span: 21 }}
        title='上传'
        max={1}
        label='用户手册'
        name='userGuider'
        extra={
          <div style={{ paddingTop: 10 }}>
            支持上传xlsx、xls、docx、doc格式，文件大小不能超过50M，最多支持上传1个
          </div>
        }
        fieldProps={{
          ...useCustomUpload({
            accept: ['.xlsx', '.xls', '.docx', '.doc'],
            maxCount: 1,
            maxSizeMB: 50,
            setUploadCount,
            extraParams: {
              dataRegistCode: uploadOnlyId,
              field: 'infoSecurityAssessReport'
            }
          })
        }}
      />
    </>
  )
}

export default Question
