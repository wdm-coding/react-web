import PageContainer from '@/layouts/ManageLayout/PageContainer'
import styles from './index.module.scss'
import { useLocation } from 'react-router-dom'
import DetailCard from './modules/DetailCard'
import columns from './columns'
import regApplyApi from '@/api/regApply'
import certManageApi from '@/api/certManage'
import { useRequest } from '@/hooks/useRequest'
import ProcessRecord from './modules/ProcessRecord'
import CertView from './modules/CertView'
import { getRegApproTypeLabel } from '../../Enum'
import Approval from './modules/Approval'
import { useEffect, useState } from 'react'
import { Card } from 'antd'
import { previewImage } from '@/components/ImagePreview'
const RegApplyDetail = () => {
  const location = useLocation()
  const [loading, setLoading] = useState(true)
  const { dataRegistId, regApproType, certificateId, isApproval } =
    location?.state || {}
  // 获取登记数据详情
  const { data: detail, loading: detailLoading } = useRequest(() =>
    regApplyApi.getRegApplyDetail({
      dataRegistId
    })
  )
  // 获取确认单详情
  const { data: certDetail, loading: certLoading } = useRequest(
    () => certManageApi.getProofDetail({ certificateId }),
    {
      ready: certificateId !== undefined
    }
  )
  useEffect(() => {
    if (certificateId && !detailLoading && !certLoading) {
      setLoading(false)
    } else if (!certificateId && !detailLoading) {
      setLoading(false)
    } else {
      setLoading(false)
    }
  }, [detailLoading, certLoading, certificateId])
  return (
    <PageContainer title='登记详情' loading={loading}>
      <div className={styles.regApplyDetailWrapper}>
        {/* 确认单详情 */}
        {certificateId && certDetail && (
          <CertView
            certInfo={{
              dataRegistName: detail?.dataRegistName || '',
              certificateBase64: certDetail?.certificatePicBase64 || '',
              certificateCode: certDetail?.certificateCode || '',
              certificateStatus: certDetail?.certificateStatus || '',
              validityPeriodStartTime:
                certDetail?.validityPeriodStartTime || '',
              cvalidityDeadline: certDetail?.cvalidityDeadline || ''
            }}
          />
        )}
        {/* 登记数据流程 */}
        <ProcessRecord
          regApproType={regApproType || detail?.regApproType || ''}
          status={detail?.status || ''}
          taskDetails={detail?.taskDetails || []}
          applicant={detail?.applicant || null}
        />
        {/* 变更、更正、注销、续展登记数据详情 */}
        {['2', '3', '4', '5'].includes(regApproType || '') && (
          <DetailCard
            title={`${getRegApproTypeLabel(regApproType || '')}登记信息`}
            detailData={detail}
            columns={columns?.changeData || []}
          />
        )}
        <DetailCard
          title='数据基本信息'
          detailData={detail}
          columns={columns?.baseData || []}
        />
        <DetailCard
          title='委托代理信息'
          detailData={detail}
          columns={columns?.proxyData || []}
        />
        <DetailCard
          title='数据存储信息'
          detailData={detail}
          columns={columns?.storageData || []}
        />
        <DetailCard
          title='数据场景说明'
          detailData={detail}
          columns={columns?.sceneData || []}
        />
        <DetailCard
          title='共有数据信息'
          detailData={detail}
          columns={columns?.sharedData || []}
        />
        <DetailCard
          title='数据共享开放信息'
          detailData={detail}
          columns={columns?.openData || []}
        />
        <DetailCard
          title='数据目录信息'
          detailData={detail}
          columns={columns?.direcData || []}
        />
        <DetailCard
          title='数据合规性来源及承诺'
          detailData={detail}
          columns={columns?.sourceData || []}
        />
        {/* 审批 */}
        {isApproval && <Approval dataRegistId={dataRegistId} />}
        {/* 登记确认单 */}
        {certificateId && certDetail && (
          <Card title={<div className='detailCardTitle'>登记确认单</div>}>
            <img
              src={
                certDetail?.certificatePicBase64?.startsWith('data:')
                  ? certDetail.certificatePicBase64
                  : `data:image/jpeg;base64,${certDetail?.certificatePicBase64 || ''}`
              }
              style={{ width: '220px', cursor: 'pointer' }}
              alt='登记确认单'
              onClick={() => {
                previewImage(
                  certDetail?.certificatePicBase64?.startsWith('data:')
                    ? certDetail.certificatePicBase64
                    : `data:image/jpeg;base64,${certDetail?.certificatePicBase64 || ''}`
                )
              }}
            />
          </Card>
        )}
      </div>
    </PageContainer>
  )
}
export default RegApplyDetail
