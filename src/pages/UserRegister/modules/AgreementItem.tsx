import { ProFormCheckbox } from '@ant-design/pro-components'
import styles from '../index.module.scss'

// 用户协议勾选表单项
const AgreementItem = () => (
  <ProFormCheckbox
    name='agreement'
    wrapperCol={{ offset: 7, span: 17 }}
    rules={[
      {
        validator: (_, value) =>
          value
            ? Promise.resolve()
            : Promise.reject(
                new Error('请阅读并同意《用户协议》和《隐私声明》')
              )
      }
    ]}
  >
    我已阅读
    <a className={styles.agreementLink} onClick={(e) => e.preventDefault()}>
      《用户协议》
    </a>
    和
    <a className={styles.agreementLink} onClick={(e) => e.preventDefault()}>
      《隐私声明》
    </a>
  </ProFormCheckbox>
)

export default AgreementItem
