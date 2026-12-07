import styles from './index.module.scss'
import PageContainer from '@/layouts/ManageLayout/PageContainer'
import RegGuide from './modules/RegGuide'
import SubjectInfo from './modules/SubjectInfo'
import QuicQEntry from './modules/QuicQEntry'
import TodoItems from './modules/TodoItems'
import UserMessage, { UserMessageRef } from './modules/UserMessage'
import JoinSubject from './modules/JoinSubject'
import { Alert, Flex } from 'antd'
import useModal from '@/hooks/useModal'
import manageHomeApi from '@/api/manageHome'
import { useRequest } from '@/hooks/useRequest'
import { useEffect, useMemo, useRef, useState } from 'react'
import JoinSubjectModal from './modules/JoinSubjectModal'
import SubStatistic from './modules/SubStatistic'
import SubInviteList from './modules/SubInviteList'
import { useSearchParams } from 'react-router-dom'

const RegApplyList = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const scrollTo = searchParams.get('scrollTo')
  const { userInfo } = useModal('user')
  const action = useRef<any>(null)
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
  useEffect(() => {
    if (scrollTo) {
      action?.current?.scrollTo({
        top: document.getElementById('userMessage')?.offsetTop,
        behavior: 'smooth'
      })
      setSearchParams({}, { replace: true })
    }
  }, [scrollTo])
  return (
    <PageContainer title='首页' showBack={false} action={action}>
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
              title={userInfo?.personage ? '所属主体' : '当前登记主体'}
              accountInfo={accountInfo}
              loading={loading}
              personage={userInfo?.personage}
            >
              {!userInfo?.personage && (
                <SubStatistic accountInfo={accountInfo} />
              )}
            </SubjectInfo>
            <QuicQEntry />
          </Flex>
        ) : (
          <JoinSubject openJoinSubjectModal={() => setOpen(true)} />
        )}
        <SubInviteList />
        {!userInfo?.personage && (
          <TodoItems openJoinSubjectModal={() => setOpen(true)} />
        )}
        <span id='userMessage'>
          <UserMessage ref={userMessageRef} />
        </span>
      </div>
      <JoinSubjectModal
        open={open}
        setOpen={setOpen}
        personage={userInfo?.personage}
        onSuccess={userMessageRef.current?.onRefresh}
      />
    </PageContainer>
  )
}
export default RegApplyList
