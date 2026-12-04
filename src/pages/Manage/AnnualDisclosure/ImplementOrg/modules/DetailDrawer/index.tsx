import { useEffect, useState } from 'react'
import { Button, Card, Descriptions, Drawer, Spin, Table } from 'antd'
import type { DescriptionsProps } from 'antd'
import ImplementOrgApi, {
  type ImplementOrgBasicPublicItem,
  type ImplementOrgDepartItem,
  type ImplementOrgDisclosure
} from '@/api/annualDisclosure/implementOrg'
import { GRANT_CODE_MAP } from '../../../constants'
import { REGISTER_STATUS_MAP } from '@/dict'
import styles from './index.module.scss'

interface DetailDrawerProps {
  open: boolean
  id?: string
  onClose: () => void
}

const DetailDrawer = ({ open, id, onClose }: DetailDrawerProps) => {
  const [detail, setDetail] = useState<ImplementOrgDisclosure | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!open || !id) return
    let ignore = false
    setLoading(true)
    setDetail(null)
    ImplementOrgApi.getDetail({ id })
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
      label: '实施机构名称',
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

  const publicItems: DescriptionsProps['items'] = [
    {
      key: 'registerStatus',
      label: '登记完成情况',
      children: REGISTER_STATUS_MAP[String(detail?.registerStatus ?? '')] || '-'
    },
    {
      key: 'resourceName',
      label: '已授权公共数据资源名称',
      children: detail?.resourceName || '-'
    },
    {
      key: 'confirmNo',
      label: '登记确认单编号',
      children: detail?.confirmNo || '-'
    },
    {
      key: 'grantCodeList',
      label: '授权运营方式',
      children:
        (detail?.grantCodeList ?? [])
          .map((code) => GRANT_CODE_MAP[code] || code)
          .join(',') || '-'
    },
    {
      key: 'pricing',
      label: '已授权的公共数据资源运营服务上限收费标准',
      children: detail?.pricing || '-'
    }
  ]

  const basicColumns = [
    {
      title: '运营机构名称',
      dataIndex: 'institutionName',
      key: 'institutionName',
      ellipsis: true
    },
    {
      title: '统一社会信用代码',
      dataIndex: 'institutionCode',
      key: 'institutionCode'
    },
    {
      title: '运营服务期限',
      key: 'operationTerm',
      render: (_: unknown, row: ImplementOrgBasicPublicItem) =>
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
      title='实施机构信息详情'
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
        <Card size='small' title='实施机构基础信息'>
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
              title='公共数据资源授权信息'
              className={styles.card}
            >
              <Descriptions
                bordered
                size='small'
                column={1}
                styles={{ label: { width: 150 } }}
                items={publicItems}
              />
              <Table<ImplementOrgBasicPublicItem>
                className={styles.table}
                rowKey={(row) => row.id || row.institutionCode || ''}
                size='small'
                bordered
                pagination={false}
                scroll={{ x: 560 }}
                columns={basicColumns}
                dataSource={detail?.basicPublicList ?? []}
              />
            </Card>
            <Card size='small' title='数据管理部门信息' className={styles.card}>
              <Table<ImplementOrgDepartItem>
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
