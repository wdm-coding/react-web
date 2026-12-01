import { useRef } from 'react'
import {
  ProForm,
  ProFormDateRangePicker,
  ProFormInstance,
  ProFormSelect,
  ProFormText
} from '@ant-design/pro-components'
import { Button, Space } from 'antd'
import { useNavigate } from 'react-router-dom'
import { idTypeEnum } from '@/pages/Manage/Enum'
import CaptchaFormItem from './CaptchaFormItem'
import AgreementItem from './AgreementItem'
import styles from '../index.module.scss'
import UserApi from '@/api/user'

// 个人注册（单步）
const PersonReg = () => {
  const navigate = useNavigate()
  const formRef = useRef<ProFormInstance | undefined>(undefined)
  // 注册提交
  const onFinish = async (values: any) => {
    console.log('个人注册提交', values)
    // window.$message.success('注册成功')
    // navigate('/login')
  }
  return (
    <>
      <ProForm
        className={styles.regForm}
        layout='horizontal'
        labelCol={{ span: 7 }}
        wrapperCol={{ span: 17 }}
        formRef={formRef}
        submitter={false}
        onFinish={onFinish}
      >
        <ProFormText
          name='userName'
          label='真实姓名'
          placeholder='请输入真实姓名'
          rules={[{ required: true, message: '请输入真实姓名' }]}
        />
        <ProForm.Item
          label='证件信息'
          required
          name='idInfo'
          rules={[
            {
              validator: () => {
                const idType = formRef?.current?.getFieldValue('idType')
                const idNumber = formRef?.current?.getFieldValue('idNumber')
                if (!idType) {
                  return Promise.reject(new Error('请选择证件类型'))
                }
                if (!idNumber) {
                  return Promise.reject(new Error('请输入证件号'))
                }
                return Promise.resolve()
              }
            }
          ]}
        >
          <Space.Compact block>
            <ProFormSelect
              name='idType'
              noStyle
              options={idTypeEnum}
              fieldProps={{
                style: {
                  width: '150px',
                  borderRadius: 0
                }
              }}
            />
            <ProFormText name='idNumber' noStyle placeholder='请输入证件号' />
          </Space.Compact>
        </ProForm.Item>
        <ProFormDateRangePicker
          name='idTimeRange'
          label='证件有效期'
          rules={[{ required: true, message: '请选择证件有效期' }]}
          fieldProps={{
            style: { width: '100%' }
          }}
        />
        <ProFormText
          name='telephone'
          label='手机号'
          placeholder='请输入手机号'
          rules={[
            { required: true, message: '请输入手机号' },
            { pattern: /^1[3-9]\d{9}$/, message: '手机号格式不正确' }
          ]}
        />
        <CaptchaFormItem name='captchaCode' />
        <ProFormText.Password
          name='password'
          label='登录密码'
          placeholder='请输入用户密码'
          rules={[{ required: true, message: '请输入用户密码' }]}
        />
        <ProFormText.Password
          name='repassword'
          label='确认登录密码'
          placeholder='请输入用户密码'
          rules={[
            { required: true, message: '请输入用户密码' },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue('password') === value) {
                  return Promise.resolve()
                }
                return Promise.reject(new Error('两次输入的密码不一致'))
              }
            })
          ]}
        />
        <AgreementItem />
      </ProForm>
      <Button
        className={styles.submitBtn}
        type='primary'
        block
        onClick={() => formRef.current?.submit()}
      >
        注册
      </Button>
    </>
  )
}

export default PersonReg
