import { Modal, Button, Flex, Form } from 'antd'
import RegApplyApi from '@/api/regApply'
import { ProForm, ProFormUploadButton } from '@ant-design/pro-components'
import useCustomUpload from '@/hooks/useCustomUpload'
import { useState } from 'react'
import { exportByBlob } from '@/utils/files'
interface RegDataImportProps {
  open: boolean
  onCancel: () => void
  onConfirm: () => void
}
const RegDataImport: React.FC<RegDataImportProps> = ({
  open,
  onCancel,
  onConfirm
}) => {
  const [form] = Form.useForm()
  const [file, setFile] = useState<any>(null)
  const onManualUpload = async () => {
    if (!file) {
      window.$message.error('请上传登记数据文件')
      return
    }
    const formData = new FormData()
    formData.append('file', file)
    const { code, data } = await RegApplyApi.importRegAppData(formData)
    if (code === 20000 && data) {
      window.$message.success('导入成功')
      onConfirm()
    }
  }
  return (
    <Modal
      title='登记数据导入'
      open={open}
      width={900}
      onCancel={onCancel}
      afterClose={() => {
        form.resetFields()
        setFile(null)
      }}
      mask={{ closable: false }}
      footer={
        <Flex justify='flex-end' gap={20}>
          <Button onClick={onCancel}>取消</Button>
          <Button type='primary' onClick={onManualUpload}>
            导入
          </Button>
        </Flex>
      }
    >
      <div style={{ padding: 20 }}>
        <Flex align='center' justify='space-between'>
          <p>请下载模版后根据要求录入字段</p>
          <Button
            type='link'
            onClick={async () => {
              const { code, data } = await RegApplyApi.downloadRegAppTem()
              if (code === 20000 && data) {
                exportByBlob(data, '登记数据导入模版.xlsx')
              }
            }}
          >
            下载模版
          </Button>
        </Flex>
        <p>
          系统支持导入登记数据部分字段，导入后审核状态为草稿状态，请补充完整后提交审核。
        </p>
        <ProForm
          form={form}
          submitter={false}
          layout='horizontal'
          style={{ marginTop: 20 }}
        >
          <ProFormUploadButton
            title='选择Excel文件'
            max={1}
            label='登记数据'
            name='infoSecurityAssessReport'
            rules={[{ required: true, message: '请上传登记数据文件' }]}
            extra={
              <div style={{ paddingTop: 10 }}>
                支持上传Excel格式，文件大小不能超过5M
              </div>
            }
            fieldProps={{
              ...useCustomUpload({
                manual: true,
                accept: ['.xlsx', '.xlsx'],
                maxCount: 1,
                maxSizeMB: 5
              }),
              onChange: ({ file }) => {
                setFile(file)
              }
            }}
          />
        </ProForm>
      </div>
    </Modal>
  )
}

export default RegDataImport
