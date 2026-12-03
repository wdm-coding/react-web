import { Button, Card } from 'antd'
import styles from '../index.module.scss'
import AccountApi from '@/api/account'
import { useRef, useState } from 'react'
import { ActionType, ProColumns, ProTable } from '@ant-design/pro-components'
import useTableScroll from '@/hooks/useTableScroll'
const SubInviteList = () => {
  const actionRef = useRef<ActionType>(null)
  const { scroll, updateScrollY } = useTableScroll(1300)
  const [isEmpty, setIsEmpty] = useState(true)
  const columns: ProColumns<any>[] = [
    {
      title: '登记主体名称',
      key: 'institutionName',
      dataIndex: 'institutionName',
      width: 200,
      search: false
    },
    {
      title: '统一社会信用代码',
      key: 'institutionCode',
      dataIndex: 'institutionCode',
      width: 130,
      search: false
    },
    {
      title: '申请状态',
      key: 'state',
      dataIndex: 'state',
      width: 80,
      search: false
    },
    {
      title: '事务类型',
      key: 'joinType',
      dataIndex: 'joinType',
      width: 80,
      search: false
    },
    {
      title: '申请时间',
      key: 'applyForTime',
      dataIndex: 'applyForTime',
      width: 130,
      search: false
    },
    {
      title: '操作',
      valueType: 'option',
      width: 100,
      fixed: 'right',
      render: (_, row) => [
        <Button type='link' key='agree'>
          立即加入
        </Button>,
        <Button type='link' danger key='reject'>
          拒绝
        </Button>
      ]
    }
  ]
  const fetchList = async ({ current, pageSize }) => {
    const { code, data } = await AccountApi.getPersonInviteRecord({
      pageNum: current,
      pageSize
    })
    if (code === 20000) {
      const list =
        data?.content?.filter((item) => item?.state === '待同意') || []
      updateScrollY(list.length)
      setIsEmpty(list?.length === 0)
      return {
        success: code === 20000,
        data: list,
        total: Number(list?.length) || 0
      }
    }
  }
  return (
    <>
      {isEmpty ? null : (
        <Card title='主体邀请'>
          <div className={styles.joinSubject}>
            <ProTable<any>
              actionRef={actionRef}
              name='applyJoinList'
              rowKey='entityApplyForId'
              columns={columns}
              request={fetchList}
              scroll={scroll}
              size='small'
              bordered
              options={false}
              search={false}
              pagination={{
                defaultPageSize: 10,
                totalBoundaryShowSizeChanger: 10
              }}
              toolBarRender={false}
            />
          </div>
        </Card>
      )}
    </>
  )
}
export default SubInviteList
