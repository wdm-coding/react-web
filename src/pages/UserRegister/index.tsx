import styles from './index.module.scss'
import classnames from 'classnames'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useModal from '@/hooks/useModal'
import SubjectReg from './modules/SubjectReg'
import PersonReg from './modules/PersonReg'
import { Tabs } from 'antd'

const UserRegister = () => {
  const navigate = useNavigate()
  const { siteName } = useModal('global')
  const [regType, setRegType] = useState<'subject' | 'person'>('subject')
  const onChange = (key: 'subject' | 'person') => {
    setRegType(key)
  }
  return (
    <div className={styles.userRegisterWrapper}>
      {/* 顶部标题 */}
      <h1 className={styles.title}>{siteName}</h1>
      {/* 注册卡片 */}
      <div className={styles.registerCard}>
        <div className={styles.tabs}>
          <Tabs
            centered
            activeKey={regType}
            items={[
              {
                label: <span className={styles.tabItem}>主体注册</span>,
                key: 'subject',
                children: <SubjectReg />
              },
              {
                label: <span className={styles.tabItem}>个人注册</span>,
                key: 'person',
                children: <PersonReg />
              }
            ]}
            onChange={onChange}
          />
        </div>
        <div className={styles.loginLink}>
          已有账号?<a onClick={() => navigate('/login')}>直接登录</a>
        </div>
      </div>
    </div>
  )
}

export default UserRegister
