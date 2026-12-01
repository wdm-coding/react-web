import { useRef, useState } from 'react'
import {
  ProForm,
  ProFormInstance,
  ProFormSelect,
  ProFormText,
  ProFormUploadButton
} from '@ant-design/pro-components'
import { Button, Space, Steps } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import useCustomUpload from '@/hooks/useCustomUpload'
import {
  countryEnum,
  idTypeEnum,
  institutionRegTypeEnum
} from '@/pages/Manage/Enum'
import CaptchaFormItem from './CaptchaFormItem'
import AgreementItem from './AgreementItem'
import styles from '../index.module.scss'

// 登记主体类型选项
const subjectTypeOptions = [
  { label: '中国国家机关及其直属机构或中央企业', value: '1' },
  { label: '地方国家机关', value: '2' },
  { label: '事业单位', value: '3' },
  { label: '社会团体', value: '4' },
  { label: '企业', value: '5' },
  { label: '其他', value: '6' }
]

// 第一步（主体信息）字段
const step1Fields = [
  'country',
  'region',
  'institutionName',
  'institutionType',
  'institutionSubjectType',
  'institutionCode',
  'agreement'
]

// 主体注册（两步：主体信息 -> 法人信息）
const SubjectReg = () => {
  const navigate = useNavigate()
  const formRef = useRef<ProFormInstance | undefined>(undefined)
  const [step, setStep] = useState(0)
  // 下一步：仅校验第一步字段
  const handleNext = async () => {
    try {
      await formRef.current?.validateFields(step1Fields)
      setStep(1)
    } catch {
      // 校验失败提示由表单展示
    }
  }
  // 注册提交
  const onFinish = async (values: any) => {
    console.log('主体注册提交', values)
    window.$message.success('注册成功')
    navigate('/login')
  }
  return (
    <>
      <Steps
        className={styles.steps}
        current={step}
        items={[{ title: '主体信息' }, { title: '法人信息' }]}
      />
      <ProForm
        style={{ width: '100%' }}
        size='medium'
        className={styles.regForm}
        layout='horizontal'
        labelCol={{ span: 7 }}
        wrapperCol={{ span: 17 }}
        formRef={formRef}
        submitter={false}
        initialValues={{ country: 'CHN', agreement: true }}
        onFinish={onFinish}
      >
        {/* 第一步：主体信息 */}
        <div style={{ display: step === 0 ? 'block' : 'none' }}>
          <ProFormSelect
            name='country'
            label='注册国家'
            options={countryEnum}
            rules={[{ required: true, message: '请选择注册国家' }]}
          />
          <ProForm.Item
            label='注册地'
            required
            name='region'
            rules={[
              {
                validator: () => {
                  const province = formRef?.current?.getFieldValue('province')
                  const street = formRef?.current?.getFieldValue('street')
                  if (!province) {
                    return Promise.reject(new Error('请选择注册地'))
                  }
                  if (!street) {
                    return Promise.reject(new Error('请输入详细地址'))
                  }
                  return Promise.resolve()
                }
              }
            ]}
          >
            <Space.Compact block>
              <ProFormSelect
                name='province'
                noStyle
                options={[
                  {
                    label: '甘肃省',
                    value: '甘肃省'
                  }
                ]}
                fieldProps={{
                  style: {
                    width: '150px',
                    borderRadius: 0
                  }
                }}
              />
              <ProFormText name='street' noStyle placeholder='请输入详细地址' />
            </Space.Compact>
          </ProForm.Item>
          <ProFormText
            name='institutionName'
            label='登记主体名称'
            placeholder='登记主体名称'
            rules={[{ required: true, message: '请输入登记主体名称' }]}
          />
          <ProFormSelect
            name='institutionType'
            label='登记主体性质'
            options={institutionRegTypeEnum}
            rules={[{ required: true, message: '请选择登记主体性质' }]}
          />
          <ProFormSelect
            name='institutionSubjectType'
            label='登记主体类型'
            options={[
              {
                label: '中国国家机关及其指数机构或中央企业',
                value: '中国国家机关及其指数机构或中央企业'
              },
              {
                label: '其他',
                value: '其他'
              }
            ]}
            rules={[{ required: true, message: '请选择登记主体类型' }]}
          />
          <ProFormText
            name='institutionCode'
            label='统一社会信用代码'
            placeholder='请输入统一社会信用代码'
            rules={[
              { required: true, message: '请输入统一社会信用代码' },
              {
                pattern: /^[0-9A-HJ-NPQRTUWXY]{2}\d{6}[0-9A-HJ-NPQRTUWXY]{10}$/,
                message: '统一社会信用代码格式不正确'
              }
            ]}
          />
          <ProFormUploadButton
            name='businessLicense'
            label='上传营业执照\法人证书'
            title='Upload'
            icon={<PlusOutlined />}
            max={1}
            listType='picture-card'
            extra={
              <div className={styles.uploadTip}>
                1、支持jpg、png、jpeg格式图片，大小控制在1MB以内。
                <br />
                2、图片拍摄完整、质量清晰，请勿歪斜、倒置，图像边缘清晰，参考示例图。
              </div>
            }
            fieldProps={{
              ...useCustomUpload({
                maxSizeMB: 1,
                accept: ['.jpg', '.png', '.jpeg'],
                listType: 'picture-card'
              })
            }}
          />
          <AgreementItem />
        </div>
        {/* 第二步：法人信息 */}
        <div style={{ display: step === 1 ? 'block' : 'none' }}>
          <ProFormText
            name='corpnName'
            label='法人姓名'
            placeholder='请输入'
            rules={[{ required: true, message: '请输入法人姓名' }]}
          />
          <ProFormSelect
            name='corpnIdType'
            label='法人证件类型'
            options={idTypeEnum}
            rules={[{ required: true, message: '请选择法人证件类型' }]}
          />
          <ProFormText
            name='corpnIdNumber'
            label='法人证件号码'
            placeholder='请输入'
            rules={[{ required: true, message: '请输入法人证件号码' }]}
          />
          <ProForm.Item label='身份证件照片'>
            <div className={styles.idCardRow}>
              <ProFormUploadButton
                name='idCardPhoto'
                noStyle
                title='Upload'
                icon={<PlusOutlined />}
                max={1}
                listType='picture-card'
                fieldProps={{
                  ...useCustomUpload({
                    maxSizeMB: 1,
                    accept: ['.jpg', '.png', '.jpeg'],
                    listType: 'picture-card'
                  })
                }}
              />
              <ProFormUploadButton
                name='idCardBack'
                noStyle
                title='Upload'
                icon={<PlusOutlined />}
                max={1}
                listType='picture-card'
                fieldProps={{
                  ...useCustomUpload({
                    maxSizeMB: 1,
                    accept: ['.jpg', '.png', '.jpeg'],
                    listType: 'picture-card'
                  })
                }}
              />
            </div>
          </ProForm.Item>
          <ProFormText
            name='idValidIssued'
            label='身份证颁发机构'
            placeholder='请输入证件颁发机构'
            rules={[{ required: true, message: '请输入证件颁发机构' }]}
          />
          <ProFormText
            name='corpnTelephone'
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
        </div>
      </ProForm>
      {step === 0 ? (
        <Button
          className={styles.submitBtn}
          type='primary'
          block
          onClick={handleNext}
        >
          下一步
        </Button>
      ) : (
        <div className={styles.btnRow}>
          <Button className={styles.btnItem} onClick={() => setStep(0)}>
            上一步
          </Button>
          <Button
            className={styles.btnItem}
            type='primary'
            onClick={() => formRef.current?.submit()}
          >
            注册
          </Button>
        </div>
      )}
    </>
  )
}

export default SubjectReg
