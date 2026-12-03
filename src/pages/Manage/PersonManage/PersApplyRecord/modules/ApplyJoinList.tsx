import {
  ActionType,
  ProTable,
  type ProColumns
} from '@ant-design/pro-components'
import { useRef, useState } from 'react'
import accountApi from '@/api/account'
import { PersonInviteRecordItem } from '@/api/types/account'
import { approvalCompleteStatusEnum } from '@/pages/Manage/Enum/index'
import useTableScroll from '@/hooks/useTableScroll'
import styles from '../index.module.scss'
import { Button } from 'antd'
import JoinSubjectModal from '@/pages/Manage/ManageHome/modules/JoinSubjectModal'
import StatusView from '@/components/StatusView'
import dayjs from 'dayjs'

const ApplyJoinList = () => {
  const actionRef = useRef<ActionType>(null)
  const [open, setOpen] = useState(false)
  const { scroll, updateScrollY } = useTableScroll(1200)
  // 查询申请加入机构列表
  const fetchApplyJoinList = async (params: any) => {
    const { current = 1, pageSize = 10, institutionName } = params
    const { code, data } = await accountApi.getPersonInviteRecord({
      pageNum: current,
      pageSize,
      joinType: '0',
      ...(institutionName ? { institutionName } : {})
    })
    const list = data?.content || []
    updateScrollY(list.length)
    return {
      success: code === 20000,
      data: list,
      total: Number(data?.totalElements) || 0
    }
  }
  const onRefresh = () => {
    actionRef.current?.reload()
  }
  const statusEmum = [
    { label: '通过', value: '6', color: '#52C41A' },
    { label: '申请中', value: '0', color: '#1677FF' },
    { label: '拒绝', value: '-2', color: '#FA541C' }
  ]
  const columns: ProColumns<PersonInviteRecordItem>[] = [
    {
      title: '序号',
      valueType: 'index',
      width: 80,
      search: false
    },
    {
      title: '机构名称',
      dataIndex: 'institutionName',
      width: 200
    },
    {
      title: '机构编码',
      dataIndex: 'institutionCode',
      width: 100,
      search: false
    },
    {
      title: '申请状态',
      dataIndex: 'status',
      width: 80,
      search: false,
      render: (_, row) => (
        <StatusView
          statusName={row.state}
          color={
            statusEmum.find((item) => item.label === row.state)?.color || '-'
          }
        />
      )
    },
    {
      title: '不通过说明',
      dataIndex: 'refuseReason',
      width: 200,
      search: false,
      render: (_, row) => row.refuseReason || '-'
    },
    {
      title: '申请时间',
      dataIndex: 'applyForTime',
      width: 130,
      search: false,
      render: (_, row) =>
        row.applyForTime
          ? dayjs(row.applyForTime).format('YYYY-MM-DD HH:mm:ss')
          : '-'
    },
    {
      title: '审核时间',
      dataIndex: 'examineTime',
      width: 130,
      search: false,
      render: (_, row) =>
        row.examineTime
          ? dayjs(row.examineTime).format('YYYY-MM-DD HH:mm:ss')
          : '-'
    }
  ]
  return (
    <div className={styles.tableWrapper}>
      <ProTable<PersonInviteRecordItem>
        actionRef={actionRef}
        name='applyJoinList'
        rowKey='entityApplyForId'
        columns={columns}
        request={(params, filters) =>
          fetchApplyJoinList({ ...params, ...filters })
        }
        scroll={scroll}
        size='small'
        bordered
        options={false}
        search={{
          labelWidth: 'auto'
        }}
        pagination={{
          defaultPageSize: 10,
          totalBoundaryShowSizeChanger: 10
        }}
        toolBarRender={() => [
          <Button type='primary' onClick={() => setOpen(true)}>
            申请加入
          </Button>
        ]}
      />
      <JoinSubjectModal
        open={open}
        setOpen={setOpen}
        personage={true}
        onSuccess={onRefresh}
      />
    </div>
  )
}
export default ApplyJoinList
