import { useRef, useState } from 'react'
import {
  ActionType,
  ProTable,
  type ProColumns
} from '@ant-design/pro-components'
import { Button, Popconfirm } from 'antd'
import dayjs from 'dayjs'
import accountApi from '@/api/account'
import type { InsUserItem } from '@/api/types/account'
import useTableScroll from '@/hooks/useTableScroll'
import StatusView from '@/components/StatusView'
import PageContainer from '@/layouts/ManageLayout/PageContainer'
import JoinSubjectModal from '@/pages/Manage/ManageHome/modules/JoinSubjectModal'
import AuthMenu from './AuthMenu'
import styles from './index.module.scss'
import { useNavigate } from 'react-router-dom'

// 账号状态
const accountStateEnum = [
  { label: '申请中', value: 0, color: '#1471FF' },
  { label: '正常', value: 5, color: '#52C41A' },
  { label: '待同意', value: 2, color: '#1471FF' },
  { label: '拒绝', value: -2, color: '#FF4D4F' },
  { label: '解绑', value: -3, color: '#FF4D4F' },
  { label: '撤销', value: -4, color: '#FF4D4F' },
  { label: '失败', value: -1, color: '#FF4D4F' }
]

const InstUserList = () => {
  const navigate = useNavigate()
  const actionRef = useRef<ActionType>(null)
  const [open, setOpen] = useState(false)
  const [currentUserId, setCurrentUserId] = useState(null)
  const [authOpen, setAuthOpen] = useState(false)
  const { scroll, updateScrollY } = useTableScroll(1200)
  // 查询机构用户管理列表
  const fetchUserList = async (params: any) => {
    const { current = 1, pageSize = 10, userName, state } = params
    const { code, data } = await accountApi.getInsUserList({
      pageNum: current,
      pageSize,
      ...(userName ? { userName } : {}),
      ...(typeof state === 'number' && state !== 99
        ? { state }
        : {
            state: 5
          })
    })
    const list = data?.content || []
    updateScrollY(list.length)
    return {
      success: code === 20000,
      data: list,
      total: Number(data?.totalElements) || 0
    }
  }

  // 移除机构用户
  const onRemove = async (id: string) => {
    const { code } = await accountApi.removeInsUser({
      entityApplyForIds: [id]
    })
    if (code === 20000) {
      window.$message.success('移除成功')
      actionRef.current?.reload()
    }
  }
  const columns: ProColumns<InsUserItem>[] = [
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
      formItemProps: { label: '用户名称' },
      fieldProps: { placeholder: '请输入' }
    },
    {
      title: '所属机构',
      dataIndex: 'institutionName',
      width: 220,
      search: false
    },
    {
      title: '手机号',
      dataIndex: 'telephone',
      width: 180,
      search: false,
      render: (_, row) => row.telephone || '-'
    },
    {
      title: '账号状态',
      dataIndex: 'state',
      width: 120,
      valueType: 'select',
      fieldProps: {
        defaultValue: 5,
        options: accountStateEnum
      },
      render: (_, row) => {
        const item = accountStateEnum.find((s) => s.value === row.state)
        return (
          <StatusView
            statusName={item?.label || '-'}
            color={item?.color || '#000'}
          />
        )
      }
    },
    {
      title: '加入时间',
      dataIndex: 'joinTime',
      width: 180,
      search: false,
      render: (_, row) =>
        row.joinTime ? dayjs(row.joinTime).format('YYYY-MM-DD HH:mm:ss') : '-'
    },
    {
      title: '操作',
      valueType: 'option',
      width: 220,
      fixed: 'right',
      render: (_, row) => [
        <Button
          key='detail'
          type='link'
          onClick={() =>
            navigate(
              `/manage/approvalManage/approvalDetail/${row?.entityApplyForId}`
            )
          }
        >
          详情
        </Button>,
        ...(row.state === 5
          ? [
              <Button
                key='auth'
                type='link'
                onClick={() => {
                  setCurrentUserId(row?.userId)
                  setAuthOpen(true)
                }}
              >
                授权
              </Button>
            ]
          : []),
        <Popconfirm
          key='remove'
          title='确认移除吗？'
          onConfirm={() => {
            onRemove(row?.entityApplyForId)
          }}
        >
          <Button type='link' size='small'>
            移除
          </Button>
        </Popconfirm>
      ]
    }
  ]
  return (
    <PageContainer title='用户管理' showBack={false}>
      <div className={styles.instUserList}>
        <div className={styles.tableWrapper}>
          <ProTable<InsUserItem>
            actionRef={actionRef}
            name='instUserList'
            rowKey='entityApplyForId'
            columns={columns}
            request={(params, filters) =>
              fetchUserList({ ...params, ...filters })
            }
            scroll={scroll}
            size='small'
            bordered
            options={false}
            search={{
              labelWidth: 'auto',
              searchText: '搜索',
              resetText: '重置'
            }}
            pagination={{
              defaultPageSize: 10,
              totalBoundaryShowSizeChanger: 10
            }}
            toolBarRender={() => [
              <Button key='invite' onClick={() => setOpen(true)}>
                邀请用户
              </Button>
            ]}
          />
        </div>
        <JoinSubjectModal
          open={open}
          setOpen={setOpen}
          personage={false}
          onSuccess={() => actionRef.current?.reload()}
        />
        <AuthMenu
          open={authOpen}
          setOpen={setAuthOpen}
          userId={currentUserId}
        />
      </div>
    </PageContainer>
  )
}
export default InstUserList
