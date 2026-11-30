import styles from './index.module.scss'
import PageContainer from '@/layouts/ManageLayout/PageContainer'
import RegGuide from './modules/RegGuide'
import SubjectInfo from './modules/SubjectInfo'
import QuicQEntry from './modules/QuicQEntry'
import TodoItems from './modules/TodoItems'
import UserMessage from './modules/UserMessage'
import { Card, Flex } from 'antd'

const RegApplyList = () => {
  return (
    <PageContainer title='首页' showBack={false}>
      <div className={styles.manageHomeWrapper}>
        <RegGuide />
        <Flex gap={20} style={{ margin: '20px 0' }}>
          <SubjectInfo />
          <QuicQEntry />
        </Flex>
        <TodoItems />
        <UserMessage />
      </div>
    </PageContainer>
  )
}
export default RegApplyList
