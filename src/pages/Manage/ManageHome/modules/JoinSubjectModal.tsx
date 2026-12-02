import { validateIdNumber } from '@/utils/validate'
import { ModalForm, ProForm, ProFormText } from '@ant-design/pro-components'
import { Button } from 'antd'
import { useState } from 'react'
import ManageHomeApi from '@/api/manageHome'
import UserApi from '@/api/user'
interface JoinSubjectModalProps {
  open: boolean
  setOpen: (v: boolean) => void
  personage: boolean
  onSuccess?: () => void
}
const JoinSubjectModal = ({
  open,
  personage,
  setOpen,
  onSuccess
}: JoinSubjectModalProps) => {
  const [form] = ProForm.useForm<any>()
  const [loading, setLoading] = useState(false)
  const onFinish = async (values: any) => {
    setLoading(true)
    if (personage) {
      try {
        // 检查主体是否存在
        const { code, data } = await UserApi.checkInstitutionExist({
          institutionName: values.institutionName,
          institutionCode: values.institutionCode
        })
        if (code === 20000 && data) {
          const res = await ManageHomeApi.personApplyJoinSubject({
            institutionName: values.institutionName,
            institutionCode: values.institutionCode
          })
          if (res.code === 20000) {
            onSuccess?.()
            form.resetFields()
            setOpen(false)
            window.$message.success('提交成功')
          }
        }
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    } else {
      try {
        // 检查用户是否存在
        const { code, data } = await UserApi.getUserId({
          userName: values.userName,
          idNumber: values.idNumber
        })
        if (code === 20000 && data?.userId) {
          const res = await UserApi.subJectInviteUser({
            userId: data?.userId
          })
          if (res.code === 20000) {
            onSuccess?.()
            form.resetFields()
            setOpen(false)
            window.$message.success('提交成功')
          }
        }
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }
  }
  return (
    <ModalForm
      modalProps={{
        mask: { closable: false }
      }}
      form={form}
      width={650}
      layout='horizontal'
      labelCol={{
        span: 6
      }}
      wrapperCol={{
        span: 18
      }}
      title={personage ? '申请加入' : '邀请用户加入主体'}
      open={open}
      onOpenChange={(v: boolean) => {
        if (!v) {
          form.resetFields()
        }
        setOpen(v)
      }}
      submitter={{
        render: (props) => [
          <Button
            key='cancel'
            onClick={() => {
              props.reset()
              setOpen(false)
            }}
          >
            取消
          </Button>,
          <Button
            key='submit'
            type='primary'
            onClick={() => form.submit()}
            loading={loading}
          >
            提交
          </Button>
        ]
      }}
      onFinish={onFinish}
    >
      <div style={{ paddingTop: 20 }}>
        {personage ? (
          <>
            <ProFormText
              name='institutionName'
              label='主体名称'
              rules={[{ required: true, message: '请输入主体名称' }]}
              fieldProps={{
                maxLength: 50
              }}
            />
            <ProFormText
              name='institutionCode'
              label='统一社会信用代码'
              rules={[{ required: true, message: '请输入统一社会信用代码' }]}
              fieldProps={{
                maxLength: 20
              }}
            />
          </>
        ) : (
          <>
            <ProFormText
              name='userName'
              label='用户姓名'
              rules={[{ required: true, message: '请输入用户姓名' }]}
              fieldProps={{
                maxLength: 20
              }}
            />
            <ProFormText
              name='idNumber'
              label='身份证号'
              rules={[
                { required: true, message: '请输入身份证号' },
                {
                  validator: (_, values) => {
                    if (!values) {
                      return Promise.reject(new Error('请输入身份证号'))
                    }
                    // 校验证件号格式
                    const { valid, message } = validateIdNumber(values)
                    if (!valid) {
                      return Promise.reject(new Error(message))
                    }
                    return Promise.resolve()
                  }
                }
              ]}
            />
          </>
        )}
      </div>
    </ModalForm>
  )
}

export default JoinSubjectModal
