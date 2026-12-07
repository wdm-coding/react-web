import DetailCard from '@/components/DetailCard'
import PageContainer from '@/layouts/ManageLayout/PageContainer'
import { Card, Table } from 'antd'
import ObjectionApi from '@/api/objection'
import { useRequest } from '@/hooks/useRequest'
import { useParams } from 'react-router-dom'
import styles from './index.module.scss'
import {
  getIndustryNames,
  renderCoverageArea
} from '@/pages/Manage/RegApply/RegApplyDetail/columns'
import { getEnumLabel } from '../../Enum'
import { getDateRange } from '@/utils/dataTransform.ts'
import FileView from '@/pages/Manage/RegApply/RegApplyDetail/modules/FileView'

const ObjectionDetail = () => {
  const { detailId } = useParams()
  const { data: detail, loading } = useRequest(() =>
    ObjectionApi.getObjectionDetail({ objectionApplyId: detailId })
  )
  return (
    <PageContainer title='异议详情'>
      <div className={styles.objectionDetailContainer}>
        <Card
          loading={loading}
          title={<div className='detailCardTitle'>异议申诉流程记录</div>}
          style={{ marginBottom: 20 }}
        >
          <Table<any>
            rowKey={(record) => record.id}
            className={styles.processTable}
            columns={[
              {
                title: '提交时间',
                dataIndex: 'submitTime'
              },
              {
                title: '申诉主体',
                dataIndex: 'applyDisplayName'
              },
              {
                title: '异议申诉理由',
                dataIndex: 'reason'
              },
              {
                title: '异议申诉附件',
                dataIndex: 'applyMaterial',
                render: (_, record) => (
                  <FileView files={record?.applyMaterial} />
                )
              }
            ]}
            dataSource={detail?.flows || []}
            pagination={false}
          />
        </Card>
        <DetailCard
          loading={loading}
          title='数据基本信息'
          detailData={{
            dataRegistName: detail?.registration?.dataRegistName || '-',
            institutionName: detail?.registration?.institutionName || '-',
            industryList: detail?.registration?.industrys || [],
            dataRegistType: detail?.registration?.dataRegistType,
            startDate: detail?.startDate,
            endDate: detail?.endDate,
            status: detail?.registration?.status || '-',
            organizationName: detail?.organizationName || '-',
            registerPlatform: detail?.registerPlatform || '-',
            coverageAreaList: [
              (detail?.registration?.coverageAreas || []).map(
                (item: any, index: number) => ({
                  name: item,
                  code: `${item}-${index}`
                })
              )
            ],
            sharedInstitutionName: detail?.sharedInstitutionName || '-',
            dataContentIntroduction:
              detail?.registration?.dataContentIntroduction || '-'
          }}
          columns={[
            {
              label: '登记数据名称',
              key: 'dataRegistName',
              span: 24
            },
            {
              label: '登记主体名称',
              key: 'institutionName',
              span: 12
            },
            {
              label: '行业分类',
              key: 'industryList',
              span: 12,
              render: (record) =>
                getIndustryNames(record?.industryList).join('、')
            },
            {
              label: '登记数据类型',
              key: 'dataRegistType',
              span: 12,
              render: (record) =>
                getEnumLabel('dataRegistTypeEnum', record?.dataRegistType)
            },
            {
              label: '公示周期',
              key: 'publicCycle',
              span: 12,
              render: (record) =>
                getDateRange(record?.startDate, record?.endDate)?.join(' 至 ')
            },
            {
              label: '登记状态',
              key: 'status',
              span: 12
            },
            {
              label: '登记机构',
              key: 'organizationName',
              span: 12
            },
            {
              label: '登记平台',
              key: 'registerPlatform',
              span: 12
            },
            {
              label: '数据覆盖地区',
              key: 'coverageAreaList',
              render: renderCoverageArea
            },
            {
              label: '共有主体名称',
              key: 'sharedInstitutionName',
              span: 24
            },
            {
              label: '数据内容简介',
              key: 'dataContentIntroduction',
              span: 24
            }
          ]}
        />
      </div>
    </PageContainer>
  )
}

export default ObjectionDetail
