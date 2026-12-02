import { useEffect, useRef } from 'react'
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
import useModal from '@/hooks/useModal'
import { transformDateRange } from '@/pages/Manage/FirstReg/modules/RegForm/utils/index'
import { validateIdNumber } from '@/utils/validate'

// 个人注册（单步）
const PersonReg = () => {
  const captchaRef = useRef<any>(null)
  const { userRegister } = useModal('user')
  const navigate = useNavigate()
  const formRef = useRef<ProFormInstance | null>(null)
  useEffect(() => {
    captchaRef.current?.refresh()
  }, [])
  // 注册提交
  const onFinish = async (values: any) => {
    try {
      const success = await userRegister(
        {
          userName: values?.userName,
          idType: values?.idType,
          idNumber: values?.idNumber,
          telephone: values?.telephone,
          captchaCode: values?.captchaCode,
          password: values?.password,
          idStartTime: transformDateRange(values?.idTimeRange)[0],
          idEndTime: transformDateRange(values?.idTimeRange)[1]
        },
        'personage'
      )
      if (success) {
        window.$message.success('注册成功')
        navigate('/login')
      }
    } catch (error) {
      captchaRef.current?.refresh()
    }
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
        initialValues={{
          userName: '若泽',
          idType: '1',
          idNumber: '620122199412121212',
          idTimeRange: ['2025-12-01', '2030-12-31'],
          telephone: '17693198620',
          password: 'Admin123#$',
          repassword: 'Admin123#$'
        }}
      >
        <ProFormText
          name='userName'
          label='真实姓名'
          placeholder='请输入真实姓名'
          rules={[{ required: true, message: '请输入真实姓名' }]}
          fieldProps={{
            maxLength: 20
          }}
        />
        <ProForm.Item
          label='证件信息'
          required
          name='idInfo'
          dependencies={['idType', 'idNumber']}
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
                // 校验证件号格式
                const { valid, message } = validateIdNumber(idNumber)
                if (!valid) {
                  return Promise.reject(new Error(message))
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
        <CaptchaFormItem name='captchaCode' ref={captchaRef} />
        <ProFormText.Password
          name='password'
          label='登录密码'
          placeholder='请输入用户密码'
          rules={[{ required: true, message: '请输入用户密码' }]}
          fieldProps={{
            maxLength: 20
          }}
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
          fieldProps={{
            maxLength: 20
          }}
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
