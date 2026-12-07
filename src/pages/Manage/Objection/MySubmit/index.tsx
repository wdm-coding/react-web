import PageContainer from '@/layouts/ManageLayout/PageContainer'
import styles from './index.module.scss'
import { Button } from 'antd'
import {
  ActionType,
  ProTable,
  type ProColumns
} from '@ant-design/pro-components'
import {
  objectionApplyStatusEnum,
  getEnumLabel
} from '@/pages/Manage/Enum/index'
import ObjectionApi from '@/api/objection'
import { ObjectionItem } from '@/api/types/objection'
import { useRef } from 'react'
import EllipsisText from '@/components/EllipsisText'
import useTableScroll from '@/hooks/useTableScroll'
import StatusView from '@/components/StatusView'
import { useNavigate } from 'react-router-dom'

const MySubmit = () => {
  const navigate = useNavigate()
  const actionRef = useRef<ActionType>(null)
  const { scroll, updateScrollY } = useTableScroll(1300)
  // 查询我提交的异议申诉列表
  const fetchObjectionList = async (params: any) => {
    const {
      current = 1,
      pageSize = 10,
      serialNumber,
      dataRegistName,
      institutionName,
      objectionApplyStatus,
      submitTime
    } = params
    const { code, data } = await ObjectionApi.getObjectionList({
      pageNum: current,
      pageSize,
      sortField: 'updatedTime',
      sortDirection: submitTime === 'ascend' ? 'ASC' : 'DESC',
      queryType: '1',
      ...(serialNumber ? { serialNumber } : {}),
      ...(dataRegistName ? { dataRegistName } : {}),
      ...(institutionName ? { institutionName } : {}),
      ...(objectionApplyStatus
        ? { examineStatus: [Number(objectionApplyStatus)] }
        : {})
    })
    const list = data?.content || []
    updateScrollY(list.length)
    return {
      success: code === 20000,
      data: list,
      total: Number(data?.totalElements) || 0
    }
  }
  const objectionColumns: ProColumns<ObjectionItem>[] = [
    {
      title: '申诉流水号',
      dataIndex: 'serialNumber',
      width: 200,
      fieldProps: { placeholder: '请输入' },
      render: (_, row) => row.serialNumber || '-'
    },
    {
      title: '登记数据名称',
      dataIndex: 'dataRegistName',
      width: 340,
      fieldProps: { placeholder: '请输入' },
      render: (_, row) => (
        <div style={{ width: '100%' }}>
          <EllipsisText text={row.dataRegistName} />
        </div>
      )
    },
    {
      title: '登记数据主体',
      dataIndex: 'institutionName',
      width: 240,
      fieldProps: { placeholder: '请输入' },
      render: (_, row) => (
        <div style={{ width: '100%' }}>
          <EllipsisText text={row.institutionName} />
        </div>
      )
    },
    {
      title: '异议状态',
      dataIndex: 'objectionApplyStatus',
      width: 160,
      valueType: 'select',
      fieldProps: {
        options: objectionApplyStatusEnum,
        placeholder: '请选择'
      },
      render: (_, row) => (
        <StatusView
          statusName={row.objectionApplyStatus}
          color={
            objectionApplyStatusEnum.find(
              (item) => item.label === row.objectionApplyStatus
            )?.color || '#000'
          }
        />
      )
    },
    {
      title: '提交时间',
      dataIndex: 'objectionApplyForTime',
      width: 180,
      search: false,
      sorter: true,
      render: (_, row) => row.objectionApplyForTime || '-'
    },
    {
      title: '操作',
      valueType: 'option',
      width: 100,
      fixed: 'right',
      render: (_, row) => (
        <Button
          type='link'
          key='detail'
          onClick={() => {
            navigate(
              `/manage/objection/objectionDetail/${row.objectionApplyId}`
            )
          }}
        >
          详情
        </Button>
      )
    }
  ]
  return (
    <PageContainer title='我提交的'>
      <div className={styles.mySubmitWrapper}>
        <div className={styles.content}>
          <ProTable<ObjectionItem>
            actionRef={actionRef}
            name='objectionMySubmit'
            rowKey='objectionApplyId'
            columns={objectionColumns}
            request={(params, sort) =>
              fetchObjectionList({ ...params, ...sort })
            }
            scroll={scroll}
            size='small'
            bordered
            options={false}
            search={{
              labelWidth: 'auto',
              span: 6
            }}
            pagination={{
              defaultPageSize: 10,
              totalBoundaryShowSizeChanger: 10
            }}
            toolBarRender={false}
          />
        </div>
      </div>
    </PageContainer>
  )
}
export default MySubmit
