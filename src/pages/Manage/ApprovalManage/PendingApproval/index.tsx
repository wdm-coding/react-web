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
  const [searchParams, setSearchParams] = useSearchParams()
  const tab = searchParams.get('tab')
  const [activeKey, setActiveKey] = useState(tab || '1')
  const onChangeTab = (key: string) => {
    setActiveKey(key)
    // tab 写回 URL（replace 不新增历史记录），详情页 navigate(-1) 回来时据此恢复页签
    setSearchParams({ tab: key }, { replace: true })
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
        <div className='proTableContent'>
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
        <div className='proTableContent'>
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
