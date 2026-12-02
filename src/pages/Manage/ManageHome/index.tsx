import styles from './index.module.scss'
import PageContainer from '@/layouts/ManageLayout/PageContainer'
import RegGuide from './modules/RegGuide'
import SubjectInfo from './modules/SubjectInfo'
import QuicQEntry from './modules/QuicQEntry'
import TodoItems from './modules/TodoItems'
import UserMessage, { UserMessageRef } from './modules/UserMessage'
import JoinSubject from './modules/JoinSubject'
import { Alert, Flex, Statistic } from 'antd'
import useModal from '@/hooks/useModal'
import manageHomeApi from '@/api/manageHome'
import { useRequest } from '@/hooks/useRequest'
import { useMemo, useRef, useState } from 'react'
import JoinSubjectModal from './modules/JoinSubjectModal'

const RegApplyList = () => {
  const { userInfo } = useModal('user')
  const userMessageRef = useRef<UserMessageRef>(null)
  const [open, setOpen] = useState(false)
  const { data: subInfo, loading } = useRequest(
    () => manageHomeApi.getBodyInfo(),
    {
      ready: !userInfo?.personage
    }
  )
  const accountInfo = useMemo(
    () => (userInfo?.personage ? userInfo?.currentIns : subInfo || {}),
    [userInfo, subInfo]
  )
  const isJoinSub = useMemo(
    () => userInfo?.insList?.length > 0,
    [userInfo?.insList]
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
        {!isJoinSub && (
          <Alert
            type='warning'
            title='您当前还未加入任何登记主体，暂无法开展相关公共数据登记业务'
            showIcon
            closable
            style={{ marginBottom: 20 }}
          />
        )}
        <RegGuide />
        {isJoinSub ? (
          <Flex gap={20} align='stretch' style={{ margin: '20px 0' }}>
            <SubjectInfo
              accountInfo={accountInfo}
              loading={loading}
              personage={userInfo?.personage}
            >
              {!userInfo?.personage && (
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
              )}
            </SubjectInfo>
            <QuicQEntry />
          </Flex>
        ) : (
          <JoinSubject openJoinSubjectModal={() => setOpen(true)} />
        )}
        {!userInfo?.personage && (
          <TodoItems openJoinSubjectModal={() => setOpen(true)} />
        )}
        <UserMessage ref={userMessageRef} />
      </div>
      <JoinSubjectModal
        open={open}
        setOpen={setOpen}
        personage={userInfo?.personage}
        onSuccess={userMessageRef.current?.refresh}
      />
    </PageContainer>
  )
}
export default RegApplyList
