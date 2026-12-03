import {
  ActionType,
  ProTable,
  type ProColumns
} from '@ant-design/pro-components'
import { useRef } from 'react'
import accountApi from '@/api/account'
import { SubjectInviteRecordItem } from '@/api/types/account'
import { approvalCompleteStatusEnum } from '@/pages/Manage/Enum/index'
import useTableScroll from '@/hooks/useTableScroll'
import styles from '../index.module.scss'
import StatusView from '@/components/StatusView'
import dayjs from 'dayjs'

const InviteList = () => {
  const actionRef = useRef<ActionType>(null)
  const { scroll, updateScrollY } = useTableScroll(1300)
  // 查询邀请加入列表
  const fetchInviteList = async (params: any) => {
    const { current = 1, pageSize = 10, userName } = params
    const { code, data } = await accountApi.getBodyInviteRecord({
      pageNum: current,
      pageSize,
      joinType: '1',
      ...(userName ? { userName } : {})
    })
    const list = data?.content || []
    updateScrollY(list.length)
    return {
      success: code === 20000,
      data: list,
      total: Number(data?.totalElements) || 0
    }
  }
  const pendingStatusEnum = [
    { label: '通过', value: '6', color: '#52C41A' },
    { label: '待同意', value: '2', color: '#1677FF' },
    { label: '拒绝', value: '-2', color: '#FA541C' }
  ]
  const columns: ProColumns<SubjectInviteRecordItem>[] = [
    {
      title: '序号',
      valueType: 'index',
      width: 80,
      search: false
    },
    {
      title: '用户账号（证件号码）',
      dataIndex: 'idNumber',
      width: 150,
      search: false
    },
    {
      title: '用户姓名',
      dataIndex: 'userName',
      width: 160,
      fieldProps: { placeholder: '请输入' }
    },
    {
      title: '申请状态',
      dataIndex: 'status',
      width: 100,
      search: false,
      render: (_, row) => (
        <StatusView
          statusName={row.state}
          color={
            pendingStatusEnum.find((item) => item.label === row.state)?.color ||
            '-'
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
      title: '邀请时间',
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
      <ProTable<SubjectInviteRecordItem>
        actionRef={actionRef}
        name='inviteList'
        rowKey='entityApplyForId'
        columns={columns}
        request={(params, filters) =>
          fetchInviteList({ ...params, ...filters })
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
        toolBarRender={false}
      />
    </div>
  )
}
export default InviteList
