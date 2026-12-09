import {
  ProForm,
  ProFormInstance,
  ProFormRadio,
  ProFormTextArea
} from '@ant-design/pro-components'
import { Button, Card, Flex } from 'antd'
import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import approvalManageApi from '@/api/approvalManage'
import useModal from '@/hooks/useModal'
const Approval = ({ dataRegistId }: { dataRegistId: string }) => {
  const { fetchPendingCount } = useModal('user')
  const navigate = useNavigate()
  const formRef = useRef<ProFormInstance | undefined>(undefined)
  const onFinish = async (values: any) => {
    const { code, data } = await approvalManageApi.examineRegister({
      dataRegistId,
      description: values.description,
      examine: values.examine
    })
    if (code === 20000 && data) {
      fetchPendingCount()
      window.$message.success('审批成功')
      navigate(-1)
    }
  }
  return (
    <Card title={<div className='detailCardTitle'>审批处理</div>}>
      <ProForm
        layout='horizontal'
        labelCol={{ span: 3 }}
        wrapperCol={{ span: 21 }}
        formRef={formRef}
        submitter={false}
        initialValues={{ approvalResult: 'pass' }}
        onFinish={onFinish}
      >
        <ProFormRadio.Group
          name='examine'
          label='审批结果'
          options={[
            { label: '同意', value: 1 },
            { label: '拒绝', value: 2 },
            { label: '退回', value: 3 }
          ]}
          rules={[{ required: true, message: '请选择审批结果' }]}
        />
        <ProFormTextArea
          name='description'
          label='意见'
          placeholder='请输入意见'
          rules={[{ required: true, message: '请输入意见' }]}
          fieldProps={{ maxLength: 500, showCount: true, rows: 4 }}
        />
        <Flex justify='end' gap={12}>
          <Button onClick={() => navigate(-1)}>返回</Button>
          <Button type='primary' onClick={() => formRef.current?.submit()}>
            提交审批
          </Button>
        </Flex>
      </ProForm>
    </Card>
  )
}
export default Approval
