import { useEffect, useState } from 'react'
import { Button, Card, Descriptions, Drawer, Spin, Table } from 'antd'
import type { DescriptionsProps } from 'antd'
import OperationOrgApi, {
  type OperationOrgBasicPublicItem,
  type OperationOrgDepartItem,
  type OperationOrgDisclosure
} from '@/api/annualDisclosure/operationOrg'
import { REGISTER_STATUS_MAP } from '@/dict'
import {
  PRODUCT_SERVICE_METHOD_MAP,
  PRODUCT_SERVICE_TYPE_MAP
} from '../../../constants'
import styles from './index.module.scss'

interface DetailDrawerProps {
  open: boolean
  id?: string
  onClose: () => void
}

const DetailDrawer = ({ open, id, onClose }: DetailDrawerProps) => {
  const [detail, setDetail] = useState<OperationOrgDisclosure | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!open || !id) return
    let ignore = false
    setLoading(true)
    setDetail(null)
    OperationOrgApi.getDetail({ id })
      .then((res) => {
        if (!ignore && res?.code === 20000) setDetail(res.data)
      })
      .catch(() => {
        // 错误提示由响应拦截器统一处理
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })
    return () => {
      ignore = true
    }
  }, [open, id])

  const baseItems: DescriptionsProps['items'] = [
    {
      key: 'disclosureName',
      label: '运营机构名称',
      children: detail?.disclosureName || '-'
    },
    {
      key: 'disclosureCode',
      label: '统一社会信用代码',
      children: detail?.disclosureCode || '-'
    },
    {
      key: 'address',
      label: '地址（含邮编）',
      children: detail?.address || '-'
    },
    {
      key: 'email',
      label: '邮箱',
      children: detail?.email || '-'
    },
    {
      key: 'telephone',
      label: '固定电话',
      children: detail?.telephone || '-'
    },
    {
      key: 'disclosureIndicator',
      label: '指标披露',
      children: Number(detail?.disclosureIndicator) === 1 ? '是' : '否'
    }
  ]

  const productServiceMethod =
    detail?.productServiceMethod ||
    PRODUCT_SERVICE_METHOD_MAP[
      detail?.productServiceMethodCode || detail?.grantCode || ''
    ] ||
    '-'

  const publicItems: DescriptionsProps['items'] = [
    {
      key: 'registerStatus',
      label: '登记完成情况',
      children: REGISTER_STATUS_MAP[String(detail?.registerStatus ?? '')] || '-'
    },
    {
      key: 'resourceName',
      label: '产品和服务名称',
      children: detail?.resourceName || '-'
    },
    {
      key: 'confirmNo',
      label: '登记确认单编号',
      children: detail?.confirmNo || '-'
    },
    {
      key: 'productServiceMethod',
      label: '产品和服务方式',
      children: productServiceMethod
    },
    {
      key: 'sceneCode',
      label: '产品和服务类型',
      children: PRODUCT_SERVICE_TYPE_MAP[detail?.sceneCode ?? ''] || '-'
    },
    {
      key: 'scene',
      label: '产品和服务应用场景',
      children: detail?.scene || '-'
    },
    {
      key: 'pricing',
      label: '产品和服务的收费标准',
      children: detail?.pricing || '-'
    }
  ]

  const basicColumns = [
    {
      title: '实施机构名称',
      dataIndex: 'institutionName',
      key: 'institutionName',
      ellipsis: true
    },
    {
      title: '登记完成情况',
      dataIndex: 'registerStatus',
      key: 'registerStatus',
      render: (value: unknown) =>
        REGISTER_STATUS_MAP[String(value ?? '')] || '-'
    },
    {
      title: '已授权的公共数据资源名称',
      dataIndex: 'dataRegistName',
      key: 'dataRegistName',
      ellipsis: true
    },
    {
      title: '确认单编号',
      dataIndex: 'confirmNo',
      key: 'confirmNo'
    },
    {
      title: '运营期限',
      key: 'operationTerm',
      render: (_: unknown, row: OperationOrgBasicPublicItem) =>
        [row.operateBeginDate, row.operateEndDate]
          .filter(Boolean)
          .join(' 至 ') || '-'
    }
  ]

  const departColumns = [
    {
      title: '单位名称',
      dataIndex: 'unitName',
      key: 'unitName',
      ellipsis: true
    },
    { title: '联系人', dataIndex: 'contactName', key: 'contactName' },
    { title: '联系电话', dataIndex: 'contactPhone', key: 'contactPhone' }
  ]

  const disclosureIndicator = Number(detail?.disclosureIndicator) === 1

  return (
    <Drawer
      title='运营机构信息详情'
      open={open}
      size={960}
      closable={false}
      mask={{ closable: false }}
      styles={{ body: { paddingBottom: 80 } }}
      onClose={onClose}
      footer={
        <div className={styles.footer}>
          <Button onClick={onClose}>关闭</Button>
        </div>
      }
    >
      <Spin spinning={loading}>
        <Card size='small' title='运营机构基础信息'>
          <Descriptions
            bordered
            size='small'
            column={1}
            styles={{ label: { width: 150 } }}
            items={baseItems}
          />
        </Card>
        {disclosureIndicator ? (
          <>
            <Card
              size='small'
              title='已授权的公共数据资源信息'
              className={styles.card}
            >
              <Descriptions
                bordered
                size='small'
                column={1}
                styles={{ label: { width: 220 } }}
                items={publicItems}
              />
              <Table<OperationOrgBasicPublicItem>
                className={styles.table}
                rowKey={(row) => row.id || row.dataRegistName || ''}
                size='small'
                bordered
                pagination={false}
                scroll={{ x: 900 }}
                columns={basicColumns}
                dataSource={detail?.basicPublicList ?? []}
              />
            </Card>
            <Card size='small' title='数据管理部门信息' className={styles.card}>
              <Table<OperationOrgDepartItem>
                rowKey={(row) => row.id || row.unitName || ''}
                size='small'
                bordered
                pagination={false}
                scroll={{ x: 560 }}
                columns={departColumns}
                dataSource={detail?.dataMngDepartList ?? []}
              />
            </Card>
          </>
        ) : null}
      </Spin>
    </Drawer>
  )
}

export default DetailDrawer
