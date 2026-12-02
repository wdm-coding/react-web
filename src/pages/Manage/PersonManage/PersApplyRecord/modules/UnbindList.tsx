import {
  ActionType,
  ProTable,
  type ProColumns
} from '@ant-design/pro-components'
import { useRef } from 'react'
import accountApi from '@/api/account'
import { PersonInviteRecordItem } from '@/api/types/account'
import useTableScroll from '@/hooks/useTableScroll'
import styles from '../index.module.scss'
import dayjs from 'dayjs'

const UnbindList = () => {
  const actionRef = useRef<ActionType>(null)
  const { scroll, updateScrollY } = useTableScroll(1200)
  // 查询解绑机构列表
  const fetchUnbindList = async (params: any) => {
    const { current = 1, pageSize = 10, institutionName } = params
    const { code, data } = await accountApi.getPersonInviteRecord({
      pageNum: current,
      pageSize,
      state: '-3',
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
      title: '解绑时间',
      dataIndex: 'examineTime',
      width: 130,
      search: false,
      render: (_, row) =>
        dayjs(row.examineTime).format('YYYY-MM-DD HH:mm:ss') || '-'
    }
  ]
  return (
    <div className={styles.tableWrapper}>
      <ProTable<PersonInviteRecordItem>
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
      />
    </div>
  )
}
export default UnbindList
