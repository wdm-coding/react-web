import PageContainer from '@/layouts/ManageLayout/PageContainer'
import styles from './index.module.scss'
import { Badge, Tabs } from 'antd'
import { useState } from 'react'
import ApprovaList from '../modules/ApprovaList'
import JoinList from '../modules/JoinList'
import { useSearchParams } from 'react-router-dom'
import useModal from '@/hooks/useModal'

const TodoApproval = () => {
  const { pendingCount } = useModal('user')
  const [searchParams] = useSearchParams()
  const tab = searchParams.get('tab')
  console.log(tab)
  const [activeKey, setActiveKey] = useState(tab || '1')
  const onChangeTab = (key: string) => {
    setActiveKey(key)
  }
  const tabItems = [
    {
      label: (
        <span style={{ padding: '0 10px' }}>
          <Badge
            count={pendingCount?.dataRegisterApplyCount}
            offset={[18, 0]}
            size='small'
          >
            登记审批
          </Badge>
        </span>
      ),
      key: '1',
      children: (
        <div className={styles.content}>
          <ApprovaList type='todo' />
        </div>
      )
    },
    {
      label: (
        <span style={{ padding: '0 10px' }}>
          <Badge
            count={pendingCount?.userApplyCount}
            offset={[15, 0]}
            size='small'
          >
            申请加入处理
          </Badge>
        </span>
      ),
      key: '2',
      children: (
        <div className={styles.content}>
          <JoinList type='todo' />
        </div>
      )
    }
  ]
  return (
    <PageContainer title='我的待办'>
      <div className={styles.todoApprovalWrapper}>
        <Tabs activeKey={activeKey} items={tabItems} onChange={onChangeTab} />
      </div>
    </PageContainer>
  )
}
export default TodoApproval
