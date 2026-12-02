import { ProForm, ProFormText } from '@ant-design/pro-components'
import { Flex, Spin } from 'antd'
import { useEffect, useImperativeHandle, useState } from 'react'
import type { Ref } from 'react'
import useModal from '@/hooks/useModal'
import styles from './index.module.scss'

export interface CaptchaFormItemRef {
  refresh: () => void
}
interface Props {
  name?: string
  fieldProps?: any
  label?: string
  ref?: Ref<CaptchaFormItemRef>
}

// 图形验证码表单项（输入框 + 验证码图片，点击图片刷新；ref.refresh 供外部刷新）
const CaptchaFormItem = ({
  name = 'captchaCode',
  fieldProps,
  label = '图形验证码',
  ref
}: Props) => {
  const { fetchCaptcha } = useModal('user')
  const [captcha, setCaptcha] = useState({ loading: false, captchaImg: '' })
  const getCaptcha = async () => {
    setCaptcha((prev) => ({ ...prev, loading: true }))
    const base64Str = await fetchCaptcha?.()
    setCaptcha({ loading: false, captchaImg: base64Str || '' })
  }
  useImperativeHandle(ref, () => ({ refresh: getCaptcha }))
  useEffect(() => {
    getCaptcha()
  }, [])
  return (
    <ProForm.Item label={label} required>
      <Flex gap={8} align='stretch'>
        <ProFormText
          name={name}
          noStyle
          placeholder='请输入验证码'
          rules={[{ required: true, message: '请输入验证码' }]}
          fieldProps={{
            ...fieldProps,
            style: { flex: 1, ...fieldProps?.style }
          }}
        />
        <div className={styles.captchaContainer} style={{ height: '100%' }}>
          <Spin size='small' spinning={captcha.loading}>
            {captcha.loading ? (
              <div className={styles.captchaLoading}>加载中</div>
            ) : (
              <img
                src={`data:image/png;base64,${captcha?.captchaImg}`}
                style={{
                  width: 150,
                  height: fieldProps?.style?.height || '30px'
                }}
                onClick={() => getCaptcha()}
                alt='验证码'
              />
            )}
          </Spin>
        </div>
      </Flex>
    </ProForm.Item>
  )
}

export default CaptchaFormItem
