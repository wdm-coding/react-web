import { Button, Card, Form, Input, Popconfirm } from 'antd'
import styles from '../index.module.scss'
import AccountApi from '@/api/account'
import ApprovalApi from '@/api/approvalManage'
import { useRef, useState } from 'react'
import { ActionType, ProColumns, ProTable } from '@ant-design/pro-components'
import useTableScroll from '@/hooks/useTableScroll'
const SubInviteList = () => {
  const actionRef = useRef<ActionType>(null)
  const [rejectForm] = Form.useForm()
  const { scroll, updateScrollY } = useTableScroll(1300)
  const [isEmpty, setIsEmpty] = useState(false)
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
  const onAudit = async (entityApplyForId: string, type: -1 | 1) => {
    let refuseReason = ''
    if (type === -1) {
      refuseReason = await rejectForm.validateFields()
      if (!refuseReason) {
        return
      }
    }
    const { code } = await ApprovalApi.subjectApproveJoinApply({
      entityApplyForId,
      type, // -1 拒绝 1 同意
      ...(type === -1 ? { refuseReason } : {})
    })
    if (code === 20000) {
      window.$message.success(type === -1 ? '拒绝成功' : '加入成功')
      if (type === -1) {
        actionRef.current?.reload()
      } else {
        window.location.reload()
      }
    }
  }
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
        <Popconfirm
          key='agree'
          title='确认加入吗？'
          onConfirm={() => onAudit(row?.entityApplyForId || null, 1)}
          okText='确认'
          cancelText='取消'
        >
          <Button type='link'>立即加入</Button>
        </Popconfirm>,
        <Popconfirm
          key='reject'
          title='确认拒绝吗？'
          description={
            <Form style={{ width: 400 }} form={rejectForm}>
              <Form.Item
                label='拒绝原因'
                name='rejectReason'
                rules={[{ required: true, message: '请输入拒绝原因' }]}
              >
                <Input.TextArea rows={4} placeholder='请输入拒绝原因' />
              </Form.Item>
            </Form>
          }
          onConfirm={() => onAudit(row?.entityApplyForId || null, -1)}
          okText='确认'
          cancelText='取消'
        >
          <Button type='link' danger>
            拒绝
          </Button>
        </Popconfirm>
      ]
    }
  ]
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
                defaultPageSize: 1000,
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
