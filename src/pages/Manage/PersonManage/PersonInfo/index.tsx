import { Avatar, Card, Col, Flex, Row } from 'antd'
import dayjs from 'dayjs'
import accountApi from '@/api/account'
import { useRequest } from '@/hooks/useRequest'
import PageContainer from '@/layouts/ManageLayout/PageContainer'
import styles from './index.module.scss'
import Field from '@/components/Field'
import { getEnumLabel } from '@/pages/Manage/Enum/index'
import type { AccountInfo } from '@/api/types/account'
import SubjectInfo from '../../ManageHome/modules/SubjectInfo'
import useModal from '@/hooks/useModal'

// 日期格式化：2025/12/31
const formatDate = (value?: string) =>
  value ? dayjs(value).format('YYYY/M/D') : '-'
// 日期时间格式化：2026/11/25 22:51:38
const formatDateTime = (value?: string) =>
  value ? dayjs(value).format('YYYY/M/D HH:mm:ss') : '-'

const PersonInfo = () => {
  const { userInfo } = useModal('user')
  const { data, loading } = useRequest(() => accountApi.getAccountInfo())
  // 接口返回对象结构，与 useRequest 默认分页结构不同，此处断言为账号信息
  const info = data as unknown as AccountInfo | undefined
  return (
    <PageContainer title='账号信息' showBack={false}>
      <div className={styles.wrapper}>
        <Card loading={loading} style={{ marginBottom: 20 }}>
          <div style={{ padding: '20px 0' }}>
            <Flex align='center' className={styles.accountHead}>
              <Avatar size={64} className={styles.avatar}>
                <span className={styles.avatarText}>
                  {info?.userName?.charAt(0) || '-'}
                </span>
              </Avatar>
              <div className={styles.companyInfo}>
                <span style={{ fontSize: 18, fontWeight: 'bold' }}>
                  {info?.userName || '-'}
                </span>
                <Field label='账号:' value={info?.idNumber || '-'} />
              </div>
            </Flex>
            <Row gutter={[20, 20]} style={{ padding: '0 10px', marginTop: 20 }}>
              <Col span={8}>
                <Field label='联系电话:' value={info?.telephone || '-'} />
              </Col>
              <Col span={8}>
                <Field
                  label='创建时间:'
                  value={formatDate(info?.createdTime)}
                />
              </Col>
              <Col span={8}>
                <Field
                  label='最后登录时间:'
                  value={formatDateTime(info?.lastLoginTime)}
                />
              </Col>
              <Col span={8}>
                <Field
                  label='证件类型:'
                  value={getEnumLabel('idTypeEnum', info?.idType || '') || '-'}
                />
              </Col>
              <Col span={8}>
                <Field label='证件号码:' value={info?.idNumber || '-'} />
              </Col>
              <Col span={8}>
                <Field
                  label='证件有效期:'
                  value={`${formatDate(info?.idStartTime)} - ${formatDate(
                    info?.idEndTime
                  )}`}
                />
              </Col>
            </Row>
          </div>
        </Card>
        {userInfo?.insList?.length > 0 && (
          <SubjectInfo
            title='所属主体'
            accountInfo={{
              institutionName: info?.institutionName || '-',
              institutionCode: info?.institutionCode || '-',
              institutionType: info?.institutionType || '-',
              country: info?.country || '-',
              region: info?.region || '-'
            }}
            loading={loading}
            personage={true}
          />
        )}
      </div>
    </PageContainer>
  )
}
export default PersonInfo
