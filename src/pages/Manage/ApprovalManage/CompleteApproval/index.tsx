import PageContainer from '@/layouts/ManageLayout/PageContainer'
import styles from './index.module.scss'
import { Tabs } from 'antd'
import { useState } from 'react'
import ApprovaList from '../modules/ApprovaList'
import JoinList from '../modules/JoinList'
import { useSearchParams } from 'react-router-dom'

const CompleteApproval = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [activeKey, setActiveKey] = useState(searchParams.get('tab') || '0')
  const onChangeTab = (key: string) => {
    setActiveKey(key)
    // tab 写回 URL（replace 不新增历史记录），详情页 navigate(-1) 回来时据此恢复页签
    setSearchParams({ tab: key }, { replace: true })
  }
  const tabItems = [
    {
      label: <span style={{ padding: '0 10px' }}>登记审批</span>,
      key: '0',
      children: (
        <div className='proTableContent'>
          <ApprovaList type='complete' />
        </div>
      )
    },
    {
      label: <span style={{ padding: '0 10px' }}>申请加入处理</span>,
      key: '1',
      children: (
        <div className='proTableContent'>
          <JoinList type='complete' />
        </div>
      )
    }
  ]
  return (
    <PageContainer title='我的已办'>
      <div className={styles.completeApprovalWrapper}>
        <Tabs activeKey={activeKey} items={tabItems} onChange={onChangeTab} />
      </div>
    </PageContainer>
  )
}
export default CompleteApproval
