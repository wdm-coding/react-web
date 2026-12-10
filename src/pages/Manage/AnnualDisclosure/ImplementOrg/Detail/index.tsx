import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { Spin, Table } from 'antd'
import { useParams } from 'react-router-dom'
import PageContainer from '@/layouts/ManageLayout/PageContainer'
import ImplementOrgApi, {
  type ImplementOrgBasicPublicItem,
  type ImplementOrgDepartItem,
  type ImplementOrgDisclosure
} from '@/api/annualDisclosure/implementOrg'
import { GRANT_CODE_MAP } from '../../constants'
import { REGISTER_STATUS_MAP } from '@/dict'
import styles from './index.module.scss'

/** 详情信息字段 */
interface DetailField {
  key: string
  label: string
  value: ReactNode
}

/** 实施机构信息详情页 */
const ImplementOrgDetail = () => {
  const { detailId } = useParams()
  const [detail, setDetail] = useState<ImplementOrgDisclosure | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!detailId) return
    let ignore = false
    setLoading(true)
    setDetail(null)
    ImplementOrgApi.getDetail({ id: detailId })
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
  }, [detailId])

  const baseFields: DetailField[] = [
    {
      key: 'disclosureName',
      label: '实施机构名称',
      value: detail?.disclosureName || '-'
    },
    {
      key: 'disclosureCode',
      label: '统一社会信用代码',
      value: detail?.disclosureCode || '-'
    },
    {
      key: 'address',
      label: '地址（含邮编）',
      value: detail?.address || '-'
    },
    {
      key: 'email',
      label: '邮箱',
      value: detail?.email || '-'
    },
    {
      key: 'telephone',
      label: '固定电话',
      value: detail?.telephone || '-'
    },
    {
      key: 'disclosureIndicator',
      label: '指标披露',
      value: Number(detail?.disclosureIndicator) === 1 ? '是' : '否'
    }
  ]

  const publicFields: DetailField[] = [
    {
      key: 'registerStatus',
      label: '登记完成情况',
      value: REGISTER_STATUS_MAP[String(detail?.registerStatus ?? '')] || '-'
    },
    {
      key: 'resourceName',
      label: '已授权公共数据资源名称',
      value: detail?.resourceName || '-'
    },
    {
      key: 'confirmNo',
      label: '登记确认单编号',
      value: detail?.confirmNo || '-'
    },
    {
      key: 'grantCodeList',
      label: '授权运营方式',
      value:
        (detail?.grantCodeList ?? [])
          .map((code) => GRANT_CODE_MAP[code] || code)
          .join(',') || '-'
    },
    {
      key: 'pricing',
      label: '已授权的公共数据资源运营服务上限收费标准',
      value: detail?.pricing || '-'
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

  /** 渲染「标签：值」信息区 */
  const renderFields = (fields: DetailField[]) => (
    <div className={styles.fieldGrid}>
      {fields.map((field) => (
        <div key={field.key} className={styles.fieldItem}>
          <span className={styles.fieldLabel}>{field.label}：</span>
          <span className={styles.fieldValue}>{field.value}</span>
        </div>
      ))}
    </div>
  )

  return (
    <PageContainer title='实施机构信息详情'>
      <div className={styles.detailWrapper}>
        <Spin spinning={loading}>
          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>实施机构基础信息</h3>
            {renderFields(baseFields)}
          </section>
          {disclosureIndicator ? (
            <>
              <section className={styles.section}>
                <h3 className={styles.sectionTitle}>公共数据资源授权信息</h3>
                {renderFields(publicFields)}
                <Table<ImplementOrgBasicPublicItem>
                  className={styles.table}
                  bordered
                  rowKey={(row) => row.id || row.institutionCode || ''}
                  size='small'
                  pagination={{
                    pageSize: 10,
                    size: 'small',
                    showSizeChanger: false
                  }}
                  scroll={{ x: 560 }}
                  columns={basicColumns}
                  dataSource={detail?.basicPublicList ?? []}
                />
              </section>
              <section className={styles.section}>
                <h3 className={styles.sectionTitle}>数据管理部门信息</h3>
                <Table<ImplementOrgDepartItem>
                  className={styles.table}
                  bordered
                  rowKey={(row) => row.id || row.unitName || ''}
                  size='small'
                  pagination={{
                    pageSize: 10,
                    size: 'small',
                    showSizeChanger: false
                  }}
                  scroll={{ x: 560 }}
                  columns={departColumns}
                  dataSource={detail?.dataMngDepartList ?? []}
                />
              </section>
            </>
          ) : null}
        </Spin>
      </div>
    </PageContainer>
  )
}

export default ImplementOrgDetail
