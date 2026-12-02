import { ProColumns, ProTable } from '@ant-design/pro-components'
import { JoinListItem } from '@/api/types/approvalManage'
import {
  approvalPendingStatusEnum,
  approvalCompleteStatusEnum
} from '../../Enum'
import useTableScroll from '@/hooks/useTableScroll'
import ApprovalManageApi from '@/api/approvalManage'
import StatusView from '@/components/StatusView'
import { Button } from 'antd'
import { useNavigate } from 'react-router-dom'
import dayjs from 'dayjs'
const JoinList = ({ type }: { type: 'todo' | 'complete' }) => {
  const navigate = useNavigate()
  const { scroll, updateScrollY } = useTableScroll()
  const columns: ProColumns<JoinListItem>[] = [
    {
      title: '序号',
      valueType: 'index',
      width: 80,
      search: false
    },
    {
      title: '用户姓名',
      dataIndex: 'userName',
      width: 160,
      fieldProps: { placeholder: '请输入' }
    },
    {
      title: '手机号',
      dataIndex: 'telephone',
      width: 180,
      search: false
    },
    {
      title: '申请状态',
      dataIndex: 'state',
      width: 120,
      valueType: 'select',
      fieldProps: {
        defaultValue: type === 'todo' ? 0 : 99,
        options:
          type === 'todo'
            ? [
                ...approvalPendingStatusEnum.map((item) => ({
                  label: item.label,
                  value: Number(item.value)
                }))
              ]
            : [
                {
                  label: '全部',
                  value: 99
                },
                ...approvalCompleteStatusEnum.map((item) => ({
                  label: item.label,
                  value: Number(item.value)
                }))
              ]
      },
      render: (_, row) => (
        <StatusView
          statusName={
            type === 'todo'
              ? (row.state as string) || '-'
              : approvalCompleteStatusEnum.find(
                  (item) => item.value === row.state.toString()
                )?.label || '-'
          }
          color={
            type === 'todo'
              ? approvalPendingStatusEnum.find(
                  (item) => item.label === row.state
                )?.color || '#000'
              : approvalCompleteStatusEnum.find(
                  (item) => item.value === row.state.toString()
                )?.color || '-'
          }
        />
      )
    },
    {
      title: type === 'todo' ? '申请时间' : '处理时间',
      dataIndex: type === 'todo' ? 'applyForTime' : 'handleTime',
      width: 180,
      search: false,
      sorter: true,
      render: (_, row) =>
        row?.[type === 'todo' ? 'applyForTime' : 'handleTime']
          ? dayjs(
              row?.[type === 'todo' ? 'applyForTime' : 'handleTime']
            ).format('YYYY-MM-DD HH:mm:ss')
          : '-'
    },
    {
      title: '操作',
      valueType: 'option',
      width: 100,
      fixed: 'right',
      render: (_, row) => [
        <Button
          key='approval'
          type='link'
          size='small'
          onClick={() =>
            navigate(
              `/manage/approvalManage/approvalDetail/${row?.entityApplyForId}`
            )
          }
        >
          {type === 'todo' ? '审批' : '详情'}
        </Button>
      ]
    }
  ]
  const getStatus = (state?: number) => {
    if (type === 'todo') {
      return {
        ...(typeof state === 'number'
          ? { state: Number(state) }
          : {
              state: 0
            })
      }
    } else {
      return {
        ...(state === 99 || !state
          ? { states: [5, -1, -2, -3, -4] }
          : { states: [Number(state)] })
      }
    }
  }
  const fetchList = async (params?: any) => {
    const extraParams = getStatus(params?.state)
    const ApiFun =
      type === 'todo'
        ? ApprovalManageApi.getJoinTodoList
        : ApprovalManageApi.getJoinCompletedList
    const {
      current = 1,
      pageSize = 10,
      userName,
      applyTime = 'descend'
    } = params
    const { code, data } = await ApiFun({
      pageNum: current,
      pageSize,
      sortField: 'updatedTime',
      sortDirection: applyTime === 'descend' ? 'DESC' : 'ASC',
      ...(userName ? { userName } : {}),
      ...extraParams
    })
    const list = data?.content || []
    updateScrollY(list.length)
    return {
      success: code === 20000,
      data: list,
      total: Number(data?.totalElements) || 0
    }
  }
  return (
    <ProTable<JoinListItem>
      name={type === 'todo' ? 'todoJoinApplyList' : 'completeJoinApplyList'}
      rowKey='entityApplyForId'
      columns={columns}
      request={(params, filters) => fetchList({ ...params, ...filters })}
      rowSelection={{ columnWidth: 50 }}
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
  )
}

export default JoinList
