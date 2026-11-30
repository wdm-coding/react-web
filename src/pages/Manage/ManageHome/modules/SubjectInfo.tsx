import { Card, Flex } from 'antd'
import styles from '../index.module.scss'
import Icon from '@/components/Icon'
import Field from '@/components/Field'
import logo from '@/assets/images/manage/company-logo.png'
import useModal from '@/hooks/useModal'
import accountApi from '@/api/account'
import { useRequest } from '@/hooks/useRequest'
const SubjectInfo = () => {
  const { userInfo } = useModal('user')
  const { data: accountInfo, loading } = useRequest(() =>
    accountApi.getAccountInfo()
  )
  return (
    <div className={styles.subjectInfo}>
      <Card
        title={userInfo?.personage ? '所属主体' : ''}
        loading={loading}
        style={{ marginBottom: 20, height: '100%' }}
      >
        {userInfo?.personage ? null : (
          <Flex>
            <Icon name={logo} />
            <Flex
              align='center'
              style={{ minWidth: '80%' }}
              justify='space-between'
            >
              <div className={styles.companyInfo}>
                <span style={{ fontSize: 18, fontWeight: 'bold' }}>
                  {accountInfo?.institutionName || '-'}{' '}
                </span>
                <Field
                  label='统一社会信用代码:'
                  value={accountInfo?.institutionCode || '-'}
                />
              </div>
              <div className={styles.fielditem}>
                <Field
                  label='机构类型:'
                  value={accountInfo?.institutionType || '-'}
                />
              </div>
              <div className={styles.fielditem}>
                <Field label='注册国家:' value={accountInfo?.country || '-'} />
              </div>
              <div className={styles.fielditem}>
                <Field label='区划名称:' value={accountInfo?.region || '-'} />
              </div>
            </Flex>
          </Flex>
        )}
      </Card>
    </div>
  )
}
export default SubjectInfo
