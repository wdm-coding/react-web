import { Button, Popconfirm } from 'antd'
import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'

const Action = ({ row }: { row: any }) => {
  const navigate = useNavigate()
  const list = [
    {
      key: 'edit',
      label: '编辑',
      danger: false,
      onClick: () => {
        navigate(`/manage/firstReg`, {
          state: {
            dataRegistId: row?.dataRegistId || null,
            regApproType: row?.regApproType || null
          }
        })
      },
      visible: () => true
    },
    {
      key: 'detail',
      label: '详情',
      danger: false,
      onClick: () => {
        navigate(`/manage/regApply/regApplyDetail`, {
          state: {
            dataRegistId: row?.dataRegistId || null,
            regApproType: row?.regApproType || null
          }
        })
      },
      visible: () => true
    },
    {
      key: 'delete',
      label: '删除',
      popconfirm: {
        title: '温馨提示',
        description: '删除后将无法恢复，是否继续？',
        onConfirm: () => {},
        onCancel: () => {},
        okText: '确认',
        cancelText: '取消'
      },
      danger: true,
      visible: () => true
    },
    {
      key: 'cancelReg',
      label: '撤销登记',
      danger: true,
      onClick: () => {},
      visible: () => true
    }
  ]
  const actions = useMemo(() => list.filter((item) => item.visible()), [list])
  return actions.map((item) =>
    item.popconfirm ? (
      <Popconfirm key={item.key} {...item.popconfirm}>
        <Button type='link' size='small' danger={item.danger}>
          {item.label}
        </Button>
      </Popconfirm>
    ) : (
      <Button
        key={item.key}
        type='link'
        size='small'
        danger={item.danger}
        onClick={item.onClick}
      >
        {item.label}
      </Button>
    )
  )
}

export default Action
