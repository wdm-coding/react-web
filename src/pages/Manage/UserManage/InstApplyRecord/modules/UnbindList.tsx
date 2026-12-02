import {
  ActionType,
  ProTable,
  type ProColumns
} from '@ant-design/pro-components'
import { useRef } from 'react'
import accountApi from '@/api/account'
import { SubjectInviteRecordItem } from '@/api/types/account'
import useTableScroll from '@/hooks/useTableScroll'
import styles from '../index.module.scss'
import dayjs from 'dayjs'

const UnbindList = () => {
  const actionRef = useRef<ActionType>(null)
  const { scroll, updateScrollY } = useTableScroll(1300)
  // 查询解绑列表
  const fetchUnbindList = async (params: any) => {
    const { current = 1, pageSize = 10, userName } = params
    const { code, data } = await accountApi.getBodyInviteRecord({
      pageNum: current,
      pageSize,
      state: '-3',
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
      title: '解绑时间',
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
        name='unbindList'
        rowKey='entityApplyForId'
        columns={columns}
        request={(params, filters) =>
          fetchUnbindList({ ...params, ...filters })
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
export default UnbindList
