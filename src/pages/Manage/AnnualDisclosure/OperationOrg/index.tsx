import { useRef, useState } from 'react'
import { Button, ConfigProvider, Popconfirm } from 'antd'
import {
  ProTable,
  type ActionType,
  type ProColumns
} from '@ant-design/pro-components'
import PageContainer from '@/layouts/ManageLayout/PageContainer'
import OperationOrgApi, {
  type OperationOrgDisclosure
} from '@/api/annualDisclosure/operationOrg'
import { PRODUCT_SERVICE_METHOD_OPTIONS } from '../constants'
import DetailDrawer from './modules/DetailDrawer'
import FormDrawer from './modules/FormDrawer'
import styles from './index.module.scss'

const productServiceMethodValueEnum = Object.fromEntries(
  PRODUCT_SERVICE_METHOD_OPTIONS.map((item) => [item.value, item.label])
)

const OperationOrg = () => {
  const actionRef = useRef<ActionType>(null)
  const [detailOpen, setDetailOpen] = useState(false)
  const [detailId, setDetailId] = useState<string>()
  const [formOpen, setFormOpen] = useState(false)
  const [formRecord, setFormRecord] = useState<OperationOrgDisclosure | null>(
    null
  )

  // 查询运营机构列表
  const fetchList = async (params: any) => {
    const {
      current = 1,
      resourceName,
      confirmNo,
      productServiceMethodCode
    } = params
    const query = {
      type: 2,
      pageNum: current,
      pageSize: 10,
      ...(resourceName ? { resourceName } : {}),
      ...(confirmNo ? { confirmNo } : {}),
      ...(productServiceMethodCode ? { productServiceMethodCode } : {})
    }
    const { code, data } = await OperationOrgApi.getList(query)
    return {
      success: code === 20000,
      data: data?.content ?? [],
      total: Number(data?.totalElements) || 0
    }
  }

  // 删除运营机构
  const handleDelete = async (id: string) => {
    try {
      const res = await OperationOrgApi.delete({ id })
      if (res?.code === 20000) {
        window.$message.success('删除成功')
        actionRef.current?.reload()
      }
    } catch {
      // 错误提示由响应拦截器统一处理
    }
  }

  // 打开详情抽屉
  const handleDetail = (row: OperationOrgDisclosure) => {
    setDetailId(row.id)
    setDetailOpen(true)
  }

  // 打开新增/修改抽屉
  const handleForm = (row?: OperationOrgDisclosure) => {
    setFormRecord(row ? { id: row.id, editable: row.editable } : null)
    setFormOpen(true)
  }

  const columns: ProColumns<OperationOrgDisclosure>[] = [
    {
      title: '运营机构名称',
      dataIndex: 'disclosureName',
      key: 'disclosureName',
      search: false,
      ellipsis: true,
      width: 250
    },
    {
      title: '产品和服务名称',
      dataIndex: 'resourceName',
      key: 'resourceName',
      ellipsis: true,
      width: 400
    },
    {
      title: '登记确认单编号',
      dataIndex: 'confirmNo',
      key: 'confirmNo',
      width: 300
    },
    {
      title: '产品和服务方式',
      dataIndex: 'productServiceMethodCode',
      key: 'productServiceMethodCode',
      ellipsis: true,
      width: 200,
      valueEnum: productServiceMethodValueEnum,
      render: (_, row) => row.productServiceMethod
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime',
      search: false,
      width: 200
    },
    {
      title: '操作',
      key: 'option',
      valueType: 'option',
      width: 300,
      fixed: 'right',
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
    <PageContainer title='运营机构信息管理'>
      <div className={styles.operationOrgWrapper}>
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
            <ProTable<OperationOrgDisclosure>
              actionRef={actionRef}
              name='operationOrg'
              rowKey='id'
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
      <DetailDrawer
        open={detailOpen}
        id={detailId}
        onClose={() => setDetailOpen(false)}
      />
      <FormDrawer
        open={formOpen}
        record={formRecord}
        onClose={() => setFormOpen(false)}
        onSuccess={() => actionRef.current?.reload()}
      />
    </PageContainer>
  )
}

export default OperationOrg
