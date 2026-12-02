import { ProColumns, ProTable } from '@ant-design/pro-components'
import { JoinListItem } from '@/api/types/approvalManage'
import { approvalStatusEnum, getEnumLabel } from '../../Enum'
import useTableScroll from '@/hooks/useTableScroll'
import ApprovalManageApi from '@/api/approvalManage'
import StatusView from '@/components/StatusView'
import { Button } from 'antd'
const JoinList = ({ type }: { type: 'todo' | 'complete' }) => {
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
        defaultValue: 0,
        options:
          type === 'todo'
            ? [
                {
                  label: '申请中',
                  value: 0
                },
                {
                  label: '待同意',
                  value: 2
                }
              ]
            : [
                {
                  label: '全部',
                  value: '99'
                },
                ...approvalStatusEnum.map((item) => ({
                  label: item.label,
                  value: Number(item.value)
                }))
              ]
      },
      render: (_, row) => (
        <StatusView statusName={(row.state as string) || '-'} color='#000' />
      )
    },
    {
      title: '申请时间',
      dataIndex: 'applyTime',
      width: 180,
      search: false,
      sorter: true
    },
    {
      title: '操作',
      valueType: 'option',
      width: 100,
      fixed: 'right',
      render: () => [
        <Button type='link' size='small'>
          审批
        </Button>
      ]
    }
  ]
  const getStatus = (state?: string | number) => {
    if (type === 'todo') {
      return {
        ...(typeof state === 'number'
          ? { state: Number(state) }
          : {
              state: 0
            })
      }
    } else {
      if (state !== 0 && !state) {
        return {}
      } else {
        return {
          ...(state === '99'
            ? { state: [5, -1, -2, -3, -4] }
            : { state: [Number(state)] })
        }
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
      rowKey='id'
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
