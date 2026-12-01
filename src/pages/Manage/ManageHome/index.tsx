import styles from './index.module.scss'
import PageContainer from '@/layouts/ManageLayout/PageContainer'
import RegGuide from './modules/RegGuide'
import SubjectInfo from './modules/SubjectInfo'
import QuicQEntry from './modules/QuicQEntry'
import TodoItems from './modules/TodoItems'
import UserMessage from './modules/UserMessage'
import { Flex, Statistic } from 'antd'
import useModal from '@/hooks/useModal'
import manageHomeApi from '@/api/manageHome'
import { useRequest } from '@/hooks/useRequest'
import { useMemo } from 'react'

const RegApplyList = () => {
  const { userInfo } = useModal('user')
  const { data: subInfo, loading } = useRequest(() =>
    manageHomeApi.getBodyInfo()
  )
  const accountInfo = useMemo(
    () => (userInfo?.personage ? userInfo?.currentIns : subInfo || {}),
    [userInfo, subInfo]
  )
  const items = [
    {
      label: '用户数',
      key: 'userCount',
      color: '#1471ff'
    },
    {
      label: '登记申请',
      key: 'applyForCount',
      color: '#F7A500'
    },
    {
      label: '登记公示',
      key: 'publicityCount',
      color: '#F54747'
    },
    {
      label: '登记成功',
      key: 'successCount',
      color: '#33C358'
    }
  ]
  return (
    <PageContainer title='首页' showBack={false}>
      <div className={styles.manageHomeWrapper}>
        <RegGuide />
        <Flex gap={20} align='stretch' style={{ margin: '20px 0' }}>
          <SubjectInfo
            accountInfo={accountInfo}
            loading={loading}
            personage={userInfo?.personage}
          >
            <div className={styles.subjectStatistics}>
              {items.map((item, index) => (
                <div
                  key={item.key}
                  style={{
                    borderRight:
                      index < items.length - 1
                        ? '1px solid rgba(0, 0, 0, 0.1)'
                        : 'none'
                  }}
                  className={styles.statisticItem}
                >
                  <Statistic
                    styles={() => ({
                      value: {
                        color: item.color,
                        fontWeight: 600
                      }
                    })}
                    value={accountInfo?.[item.key] || 0}
                  />
                  <span style={{ color: '#999' }}>{item.label}</span>
                </div>
              ))}
            </div>
          </SubjectInfo>
          <QuicQEntry />
        </Flex>
        {!userInfo?.personage && <TodoItems />}
        <UserMessage />
      </div>
    </PageContainer>
  )
}
export default RegApplyList
