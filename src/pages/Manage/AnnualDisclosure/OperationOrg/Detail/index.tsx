import { useEffect, useState } from 'react'
import { Spin, Table } from 'antd'
import { useParams } from 'react-router-dom'
import PageContainer from '@/layouts/ManageLayout/PageContainer'
import OperationOrgApi, {
  type OperationOrgBasicPublicItem,
  type OperationOrgDepartItem,
  type OperationOrgDisclosure
} from '@/api/annualDisclosure/operationOrg'
import { REGISTER_STATUS_MAP } from '@/dict'
import {
  PRODUCT_SERVICE_METHOD_MAP,
  PRODUCT_SERVICE_TYPE_MAP
} from '@/pages/Manage/AnnualDisclosure/constants'
import styles from './index.module.scss'

const OperationOrgDetail = () => {
  const { detailId } = useParams<{ detailId: string }>()
  const [detail, setDetail] = useState<OperationOrgDisclosure | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!detailId) return
    let ignore = false
    setLoading(true)
    setDetail(null)
    OperationOrgApi.getDetail({ id: detailId })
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

  const disclosureIndicator = Number(detail?.disclosureIndicator) === 1

  const productServiceMethod =
    detail?.productServiceMethod ||
    PRODUCT_SERVICE_METHOD_MAP[
      detail?.productServiceMethodCode || detail?.grantCode || ''
    ] ||
    '-'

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

  return (
    <PageContainer title='运营机构信息详情'>
      <div className={styles.detailWrapper}>
        <Spin spinning={loading}>
          {/* 运营机构基础信息 */}
          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>运营机构基础信息</h3>
            <div className={styles.fieldGrid}>
              <div className={styles.fieldItem}>
                <span className={styles.fieldLabel}>运营机构名称：</span>
                <span className={styles.fieldValue}>
                  {detail?.disclosureName || '-'}
                </span>
              </div>
              <div className={styles.fieldItem}>
                <span className={styles.fieldLabel}>统一社会信用代码：</span>
                <span className={styles.fieldValue}>
                  {detail?.disclosureCode || '-'}
                </span>
              </div>
              <div className={styles.fieldItem}>
                <span className={styles.fieldLabel}>地址（含邮编）：</span>
                <span className={styles.fieldValue}>
                  {detail?.address || '-'}
                </span>
              </div>
              <div className={styles.fieldItem}>
                <span className={styles.fieldLabel}>邮箱：</span>
                <span className={styles.fieldValue}>
                  {detail?.email || '-'}
                </span>
              </div>
              <div className={styles.fieldItem}>
                <span className={styles.fieldLabel}>固定电话：</span>
                <span className={styles.fieldValue}>
                  {detail?.telephone || '-'}
                </span>
              </div>
              <div className={styles.fieldItem}>
                <span className={styles.fieldLabel}>指标披露：</span>
                <span className={styles.fieldValue}>
                  {disclosureIndicator ? '是' : '否'}
                </span>
              </div>
            </div>
          </section>

          {disclosureIndicator ? (
            <>
              {/* 已授权的公共数据资源信息 */}
              <section className={styles.section}>
                <h3 className={styles.sectionTitle}>
                  已授权的公共数据资源信息
                </h3>
                <div className={styles.fieldGrid}>
                  <div className={styles.fieldItem}>
                    <span className={styles.fieldLabel}>登记完成情况：</span>
                    <span className={styles.fieldValue}>
                      {REGISTER_STATUS_MAP[
                        String(detail?.registerStatus ?? '')
                      ] || '-'}
                    </span>
                  </div>
                  <div className={styles.fieldItem}>
                    <span className={styles.fieldLabel}>产品和服务名称：</span>
                    <span className={styles.fieldValue}>
                      {detail?.resourceName || '-'}
                    </span>
                  </div>
                  <div className={styles.fieldItem}>
                    <span className={styles.fieldLabel}>登记确认单编号：</span>
                    <span className={styles.fieldValue}>
                      {detail?.confirmNo || '-'}
                    </span>
                  </div>
                  <div className={styles.fieldItem}>
                    <span className={styles.fieldLabel}>产品和服务方式：</span>
                    <span className={styles.fieldValue}>
                      {productServiceMethod}
                    </span>
                  </div>
                  <div className={styles.fieldItem}>
                    <span className={styles.fieldLabel}>产品和服务类型：</span>
                    <span className={styles.fieldValue}>
                      {PRODUCT_SERVICE_TYPE_MAP[detail?.sceneCode ?? ''] || '-'}
                    </span>
                  </div>
                  <div className={styles.fieldItem}>
                    <span className={styles.fieldLabel}>
                      产品和服务应用场景：
                    </span>
                    <span className={styles.fieldValue}>
                      {detail?.scene || '-'}
                    </span>
                  </div>
                  <div className={styles.fieldItem}>
                    <span className={styles.fieldLabel}>
                      产品和服务的收费标准：
                    </span>
                    <span className={styles.fieldValue}>
                      {detail?.pricing || '-'}
                    </span>
                  </div>
                </div>
                <Table<OperationOrgBasicPublicItem>
                  className={styles.table}
                  rowKey={(row) => row.id || row.dataRegistName || ''}
                  size='small'
                  bordered
                  pagination={{ defaultPageSize: 10, showSizeChanger: false }}
                  scroll={{ x: 900 }}
                  columns={basicColumns}
                  dataSource={detail?.basicPublicList ?? []}
                />
              </section>

              {/* 数据管理部门信息 */}
              <section className={styles.section}>
                <h3 className={styles.sectionTitle}>数据管理部门信息</h3>
                <Table<OperationOrgDepartItem>
                  rowKey={(row) => row.id || row.unitName || ''}
                  size='small'
                  bordered
                  pagination={{ defaultPageSize: 10, showSizeChanger: false }}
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

export default OperationOrgDetail
