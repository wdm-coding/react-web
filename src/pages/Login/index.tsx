import styles from './index.module.scss'
import useModal from '@/hooks/useModal'
import { SafetyOutlined, UnlockOutlined, UserOutlined } from '@ant-design/icons'
import { Input, Button, Modal } from 'antd'
import classnames from 'classnames'
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CaptchaFormItem, {
  type CaptchaFormItemRef
} from '@/pages/UserRegister/modules/CaptchaFormItem'
import {
  ProForm,
  ProFormInstance,
  ProFormText
} from '@ant-design/pro-components'

interface FieldType {
  username: string
  password: string
  captcha: string
}
const loginMethodOptions = [
  {
    label: '主体账号',
    value: 'subject'
  },
  {
    label: '个人账号',
    value: 'personal'
  }
]
const Login = () => {
  const formRef = useRef<ProFormInstance>(null)
  const captchaRef = useRef<CaptchaFormItemRef>(null)
  const navigate = useNavigate()
  const [loginMethod, setLoginMethod] = useState<'subject' | 'personal'>(
    'subject'
  )
  const { platformTitle } = useModal('system')
  const { env } = useModal('global')
  const [modalOpen, setModalOpen] = useState(false)
  const [tokenCookie, setTokenCookie] = useState('')
  const { userLogin } = useModal('user')
  const onFinish = async (values: FieldType) => {
    const params: any = {
      captcha: values.captcha,
      password: values.password,
      loginAfter: '/portal',
      loginMethod: 1
    }
    if (loginMethod === 'subject') {
      params.institutioncode = values.username
    } else {
      params.idnumber = values.username
    }
    try {
      const redirectUrl = await userLogin(params)
      navigate(redirectUrl, { replace: true })
      window.$message.success('登录成功')
    } catch (error) {
      // 登录失败，刷新验证码
      captchaRef.current?.refresh()
      console.log('账号密码-登录失败', error)
    }
  }

  // token登录成功后，设置cookie
  const handleOk = async () => {
    setModalOpen(false)
    setTokenCookie(tokenCookie)
    const date = new Date()
    date.setTime(date.getTime() + 7 * 24 * 60 * 60 * 1000)
    document.cookie = `token=${tokenCookie}; expires=${date}; path=/`
    document.cookie = `hasToken=hasToken; expires=${date}; path=/`
    window.location.reload()
  }
  // token登录取消后，清除cookie
  const handleCancel = () => {
    setModalOpen(false)
    setTokenCookie('')
    document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'
    document.cookie = 'hasToken=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'
  }
  // token登录成功后，跳转到首页
  const tokenLogin = async () => {
    const cookie = document.cookie
    if (cookie.indexOf('hasToken=hasToken') !== -1) {
      try {
        const redirectUrl = await userLogin({ tokenCookie: '1' })
        navigate(redirectUrl, { replace: true })
        window.$message.success('登录成功')
      } catch (error) {
        // 登录失败，刷新验证码
        captchaRef.current?.refresh()
        console.log('token-登录失败', error)
      }
    }
  }
  useEffect(() => {
    if (env === 'dev') {
      tokenLogin()
    }
  }, [env])
  return (
    <div className={styles.loginWrapper}>
      {/* 顶部标题 */}
      <h1 className={styles.title}>{platformTitle}</h1>
      {/* 登录卡片 */}
      <div className={styles.loginCard}>
        <h2 className={styles.welcome}>欢迎登录</h2>
        <div className={styles.segmented}>
          {loginMethodOptions.map(
            (item: { label: string; value: 'subject' | 'personal' }) => (
              <div
                onClick={() => {
                  formRef?.current?.resetFields()
                  setLoginMethod(item.value)
                }}
                key={item.value}
                className={classnames(styles.segmentedItem, {
                  [styles.active]: loginMethod === item.value
                })}
              >
                {item.label}
              </div>
            )
          )}
        </div>
        <ProForm<FieldType>
          name='loginForm'
          formRef={formRef}
          labelCol={{ span: 0 }}
          wrapperCol={{ span: 24 }}
          style={{ width: 400 }}
          onFinish={onFinish}
          autoComplete='off'
          initialValues={{
            username: '', //91620000MA74W8AH20 620122199412121212  91620000MA74W8AH21
            password: '' //Admin123#$ Admin123#$  Wdm-shumei0620
          }}
          submitter={false}
        >
          <ProFormText
            label='Username'
            name='username'
            rules={[{ required: true, message: '请输入用户名' }]}
            fieldProps={{
              style: { height: '50px' },
              prefix: (
                <UserOutlined style={{ fontSize: '16px', color: '#006BD3' }} />
              )
            }}
          />

          <ProFormText.Password
            label='Password'
            name='password'
            rules={[{ required: true, message: '请输入密码' }]}
            fieldProps={{
              style: { height: '50px' },
              prefix: (
                <UnlockOutlined
                  style={{ fontSize: '16px', color: '#006BD3' }}
                />
              )
            }}
          />
          <CaptchaFormItem
            name='captcha'
            ref={captchaRef}
            fieldProps={{
              style: { height: '50px' },
              prefix: (
                <SafetyOutlined
                  style={{ fontSize: '16px', color: '#006BD3' }}
                />
              )
            }}
          />
        </ProForm>
        <div className={styles.loginButton}>
          <Button
            type='primary'
            htmlType='submit'
            style={{
              width: '100%',
              height: '50px',
              background: 'linear-gradient( 271deg, #006BD3 0%, #0091FF 100%)'
            }}
            onClick={() => formRef?.current?.submit()}
          >
            登录
          </Button>
        </div>
        <div
          className='text-center cursor-pointer'
          style={{ color: '#006BD3', marginBottom: 20 }}
          onClick={() => navigate('/userRegister')}
        >
          注册
        </div>
        <div
          className='text-center cursor-pointer'
          style={{ color: '#006BD3' }}
          onClick={() => navigate(-1)}
        >
          返回上一页
        </div>
      </div>

      {/*开发环境展示 token登录弹窗 */}
      {env === 'dev' && (
        <>
          <div className={styles.tokenLogin} onClick={() => setModalOpen(true)}>
            token登录
          </div>
          <Modal
            title='token登录'
            closable={{ 'aria-label': 'Custom Close Button' }}
            okText='登录'
            cancelText='取消'
            open={modalOpen}
            onOk={handleOk}
            onCancel={handleCancel}
          >
            <Input
              placeholder='请输入token'
              value={tokenCookie}
              onChange={(e) => setTokenCookie(e.target.value)}
            />
          </Modal>
        </>
      )}
    </div>
  )
}

export default Login
