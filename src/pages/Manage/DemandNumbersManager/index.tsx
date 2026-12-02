import PageContainer from '@/layouts/ManageLayout/PageContainer'
import styles from './index.module.scss'
import { Button } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import {
  ProTable,
  type ActionType,
  type ProColumns
} from '@ant-design/pro-components'
import DemandNumbersApi, {
  type DemandManagerItem,
  type IndustryItem
} from '@/api/portal/demandNumbers'
import {
  DEMAND_DATA_TYPE_MAP,
  DEMAND_DATA_TYPE_OPTIONS,
  DEMAND_FEEDBACK_STATUS_MAP
} from '@/dict'
import EllipsisText from '@/components/EllipsisText'
import StatusView from '@/components/StatusView'
import useTableScroll from '@/hooks/useTableScroll'
import dayjs from 'dayjs'
import { useEffect, useRef, useState } from 'react'
import PublishDrawer from './modules/PublishDrawer'
import DetailDrawer from './modules/DetailDrawer'

const DemandNumbersManager = () => {
  const actionRef = useRef<ActionType>(null)
  const { scroll, updateScrollY } = useTableScroll(2200)
  const [industryList, setIndustryList] = useState<IndustryItem[]>([])
  const [publishOpen, setPublishOpen] = useState(false)
  const [detailOpen, setDetailOpen] = useState(false)
  const [detailRecord, setDetailRecord] = useState<DemandManagerItem | null>(
    null
  )

  // 行业分类下拉数据
  useEffect(() => {
    const fetchIndustryList = async () => {
      const res = await DemandNumbersApi.getIndustryList({})
      if (res?.code === 20000) setIndustryList(res.data ?? [])
    }
    fetchIndustryList()
  }, [])

  // 查询用数需求列表
  const fetchDemandList = async (params: any) => {
    const {
      current = 1,
      pageSize = 10,
      demandNo,
      dataType,
      industryId
    } = params
    const { code, data } = await DemandNumbersApi.getDemandManagerList({
      pageNum: current - 1,
      pageSize,
      ...(demandNo ? { demandNo } : {}),
      ...(dataType ? { dataType } : {}),
      ...(industryId ? { industryId } : {}),
      isHome: 0
    })
    const list = data?.content || []
    updateScrollY(list.length)
    return {
      success: code === 20000,
      data: list,
      total: Number(data?.totalElements) || 0
    }
  }

  // 反馈状态颜色
  const feedbackStatusEnum = [
    { value: 'UN_FEEDBACK', color: '#ff7925' },
    { value: 'FEEDBACK_ED', color: '#52c41a' }
  ]

  const demandColumns: ProColumns<DemandManagerItem>[] = [
    {
      title: '需求编号',
      dataIndex: 'demandNo',
      width: 180,
      fixed: 'left',
      fieldProps: { placeholder: '需求编号' }
    },
    {
      title: '需求名称',
      dataIndex: 'demandName',
      width: 180,
      search: false,
      render: (_, row) => (
        <div style={{ width: '100%' }}>
          <EllipsisText text={row.demandName} />
        </div>
      )
    },
    {
      title: '数据类型',
      dataIndex: 'dataType',
      width: 160,
      valueType: 'select',
      fieldProps: {
        options: DEMAND_DATA_TYPE_OPTIONS
      },
      render: (_, row) =>
        DEMAND_DATA_TYPE_MAP[row.dataType ?? ''] ?? row.dataType ?? ''
    },
    {
      title: '行业分类',
      dataIndex: 'industryId',
      hideInTable: true,
      valueType: 'select',
      fieldProps: {
        options: industryList.map((item) => ({
          label: item.name,
          value: item.industryId
        }))
      }
    },
    {
      title: '行业分类',
      dataIndex: 'industryName',
      width: 140,
      search: false
    },
    {
      title: '区域范围',
      dataIndex: 'regionName',
      width: 180,
      search: false
    },
    {
      title: '登记机构',
      dataIndex: 'organizationName',
      width: 180,
      search: false
    },
    {
      title: '反馈状态',
      dataIndex: 'feedbackStatus',
      width: 100,
      search: false,
      render: (_, row) => (
        <StatusView
          statusName={
            DEMAND_FEEDBACK_STATUS_MAP[row.feedbackStatus ?? ''] || '-'
          }
          color={
            feedbackStatusEnum.find((item) => item.value === row.feedbackStatus)
              ?.color || '#000'
          }
        />
      )
    },
    {
      title: '需求描述',
      dataIndex: 'description',
      search: false,
      render: (_, row) => (
        <div style={{ width: '100%' }}>
          <EllipsisText text={row.description} />
        </div>
      )
    },
    {
      title: '联系人',
      dataIndex: 'contactPerson',
      width: 130,
      search: false
    },
    {
      title: '联系电话',
      dataIndex: 'contactPhone',
      width: 130,
      search: false
    },
    {
      title: '申请时间',
      dataIndex: 'createdTime',
      width: 180,
      search: false,
      render: (_, row) =>
        row?.createdTime
          ? dayjs(row.createdTime).format('YYYY-MM-DD HH:mm:ss')
          : '-'
    },
    {
      title: '操作',
      valueType: 'option',
      width: 80,
      fixed: 'right',
      render: (_, row: DemandManagerItem) => (
        <Button
          type='link'
          size='small'
          onClick={() => {
            setDetailRecord(row)
            setDetailOpen(true)
          }}
        >
          详情
        </Button>
      )
    }
  ]

  return (
    <PageContainer title='用数需求'>
      <div className={styles.demandNumbersWrapper}>
        <div className={styles.content}>
          <ProTable<DemandManagerItem>
            actionRef={actionRef}
            name='demandNumbersManager'
            rowKey='demandNo'
            columns={demandColumns}
            request={fetchDemandList}
            scroll={scroll}
            size='small'
            bordered
            options={false}
            search={{
              labelWidth: 'auto',
              defaultCollapsed: false,
              collapseRender: false
            }}
            pagination={{
              defaultPageSize: 10,
              totalBoundaryShowSizeChanger: 10
            }}
            toolBarRender={() => [
              <Button
                key='publish'
                type='primary'
                icon={<PlusOutlined />}
                onClick={() => setPublishOpen(true)}
              >
                发布需求
              </Button>
            ]}
          />
        </div>
      </div>
      <PublishDrawer
        open={publishOpen}
        industryList={industryList}
        onClose={() => setPublishOpen(false)}
        onSuccess={() => actionRef.current?.reload()}
      />
      <DetailDrawer
        open={detailOpen}
        record={detailRecord}
        onClose={() => setDetailOpen(false)}
      />
    </PageContainer>
  )
}
export default DemandNumbersManager
