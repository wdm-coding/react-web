import { useRef } from 'react'
import { Button, ConfigProvider, Popconfirm } from 'antd'
import {
  ProTable,
  type ActionType,
  type ProColumns
} from '@ant-design/pro-components'
import { useNavigate } from 'react-router-dom'
import PageContainer from '@/layouts/ManageLayout/PageContainer'
import ImplementOrgApi, {
  type ImplementOrgDisclosure
} from '@/api/annualDisclosure/implementOrg'
import styles from './index.module.scss'

/** 实施机构信息维护页路由（新增 / 修改共用） */
const FORM_PATH = '/manage/annualDisclosure/implementOrgForm'
/** 实施机构信息详情页路由 */
const DETAIL_PATH = '/manage/annualDisclosure/implementOrgDetail'

/** 表格展示行（按已授权运营机构展开） */
interface ImplementOrgRow {
  key: string
  id: string
  disclosureName?: string
  resourceName?: string
  institutionName?: string
  operateBeginDate?: string
  operateEndDate?: string
  createTime?: string
  rowSpan: number
  editable?: boolean
}

/** 将接口数据按已授权运营机构展开为表格行 */
const flattenRows = (list: ImplementOrgDisclosure[]): ImplementOrgRow[] => {
  const rows: ImplementOrgRow[] = []
  list.forEach((item) => {
    const basicList = item.basicPublicList ?? []
    if (basicList.length === 0) {
      rows.push({
        key: item.id,
        id: item.id,
        disclosureName: item.disclosureName,
        resourceName: '',
        institutionName: '',
        operateBeginDate: '',
        operateEndDate: '',
        createTime: item.createTime,
        rowSpan: 1,
        editable: item.editable
      })
      return
    }
    basicList.forEach((basic, index) => {
      rows.push({
        key: `${item.id}-${index}`,
        id: item.id,
        disclosureName: item.disclosureName,
        resourceName: item.resourceName,
        institutionName: basic.institutionName,
        operateBeginDate: basic.operateBeginDate,
        operateEndDate: basic.operateEndDate,
        createTime: item.createTime,
        rowSpan: index === 0 ? basicList.length : 0,
        editable: item.editable
      })
    })
  })
  return rows
}

const ImplementOrg = () => {
  const actionRef = useRef<ActionType>(null)
  const navigate = useNavigate()

  // 查询实施机构列表
  const fetchList = async (params: any) => {
    const { current = 1, authorizedTime } = params
    const hasValidTimeRange =
      authorizedTime?.length === 2 && authorizedTime[0] && authorizedTime[1]
    const query = {
      type: 1,
      pageNum: current,
      pageSize: 10,
      ...(hasValidTimeRange
        ? {
            operateBeginDate: authorizedTime[0],
            operateEndDate: authorizedTime[1]
          }
        : {})
    }
    const { code, data } = await ImplementOrgApi.getList(query)
    return {
      success: code === 20000,
      data: flattenRows(data?.content ?? []),
      total: Number(data?.totalElements) || 0
    }
  }

  // 删除实施机构
  const handleDelete = async (id: string) => {
    try {
      const res = await ImplementOrgApi.delete({ id })
      if (res?.code === 20000) {
        window.$message.success('删除成功')
        actionRef.current?.reload()
      } else {
        window.$message.error(res?.msg ?? '删除失败')
      }
    } catch {
      // 错误提示由响应拦截器统一处理
    }
  }

  // 跳转详情页
  const handleDetail = (row: ImplementOrgRow) => {
    if (!row.id) return
    navigate(`${DETAIL_PATH}/${row.id}`)
  }

  // 跳转新增/修改页
  const handleForm = (row?: ImplementOrgRow) => {
    if (row && !row.id) return
    navigate(row ? `${FORM_PATH}?id=${row.id}` : FORM_PATH)
  }

  const columns: ProColumns<ImplementOrgRow>[] = [
    {
      title: '授权时间',
      dataIndex: 'authorizedTime',
      key: 'authorizedTime',
      valueType: 'dateRange',
      hideInTable: true
    },
    {
      title: '实施机构名称',
      dataIndex: 'disclosureName',
      key: 'disclosureName',
      search: false,
      ellipsis: true,
      width: 250,
      onCell: (row) => ({ rowSpan: row.rowSpan })
    },
    {
      title: '已授权公共数据资源名称',
      dataIndex: 'resourceName',
      key: 'resourceName',
      ellipsis: true,
      width: 250,
      onCell: (row) => ({ rowSpan: row.rowSpan })
    },
    {
      title: '运营机构名称',
      dataIndex: 'institutionName',
      key: 'institutionName',
      ellipsis: true,
      width: 250
    },
    {
      title: '授权开始时间',
      dataIndex: 'operateBeginDate',
      key: 'operateBeginDate',
      search: false,
      width: 140
    },
    {
      title: '授权结束时间',
      dataIndex: 'operateEndDate',
      key: 'operateEndDate',
      search: false,
      width: 140
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime',
      search: false,
      width: 200,
      onCell: (row) => ({ rowSpan: row.rowSpan })
    },
    {
      title: '操作',
      key: 'option',
      valueType: 'option',
      width: 200,
      fixed: 'right',
      onCell: (row) => ({ rowSpan: row.rowSpan }),
      render: (_, row) => [
        <Button key='detail' type='link' onClick={() => handleDetail(row)}>
          详情
        </Button>,
        row.editable ? (
          <Button key='edit' type='link' onClick={() => handleForm(row)}>
            修改
          </Button>
        ) : null,
        row.editable ? (
          <Popconfirm
            key='delete'
            title='确认删除吗？'
            onConfirm={() => handleDelete(row.id)}
          >
            <Button type='link'>删除</Button>
          </Popconfirm>
        ) : null
      ]
    }
  ]

  return (
    <PageContainer title='实施机构信息管理'>
      <div className={styles.implementOrgWrapper}>
        <div className={styles.content}>
          <ConfigProvider
            theme={{
              token: {
                colorBgContainer: '#fff',
                borderRadius: 2,
                fontWeightStrong: 500
              },
              components: {
                Table: {
                  headerBg: 'rgb(242, 243, 245)',
                  headerColor: 'rgba(0, 0, 0, 0.45)',
                  headerSplitColor: '#DCDCDC',
                  colorBorder: '#DCDCDC',
                  cellPaddingBlock: 8,
                  cellPaddingBlockSM: 8
                },
                Pagination: {
                  colorBorder: '#DCDCDC'
                }
              }
            }}
          >
            <ProTable<ImplementOrgRow>
              actionRef={actionRef}
              name='implementOrg'
              rowKey='key'
              columns={columns}
              request={fetchList}
              scroll={{ x: 1550 }}
              dateFormatter='string'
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
                showSizeChanger: false
              }}
              headerTitle={
                <Button type='primary' onClick={() => handleForm()}>
                  增加
                </Button>
              }
            />
          </ConfigProvider>
        </div>
      </div>
    </PageContainer>
  )
}

export default ImplementOrg
