import styles from './index.module.scss'
import PageContainer from '@/layouts/ManageLayout/PageContainer'
import RegGuide from './modules/RegGuide'
import SubjectInfo from './modules/SubjectInfo'
import QuicQEntry from './modules/QuicQEntry'
import TodoItems from './modules/TodoItems'
import UserMessage from './modules/UserMessage'
import { Flex } from 'antd'
import useModal from '@/hooks/useModal'
import accountApi from '@/api/account'
import { useRequest } from '@/hooks/useRequest'
import { useMemo } from 'react'

const RegApplyList = () => {
  const { userInfo } = useModal('user')
  const { data: subInfo, loading } = useRequest(() =>
    accountApi.getAccountInfo()
  )
  const accountInfo = useMemo(
    () => (userInfo?.personage ? userInfo?.currentIns : subInfo || {}),
    [userInfo, subInfo]
  )
  return (
    <PageContainer title='首页' showBack={false}>
      <div className={styles.manageHomeWrapper}>
        <RegGuide />
        <Flex gap={20} align='stretch' style={{ margin: '20px 0' }}>
          <SubjectInfo
            title='所属主体'
            accountInfo={accountInfo}
            loading={loading}
            personage={userInfo?.personage}
          />
          <QuicQEntry />
        </Flex>
        <TodoItems />
        <UserMessage />
      </div>
    </PageContainer>
  )
}
export default RegApplyList
