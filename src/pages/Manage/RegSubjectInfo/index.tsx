import { Card, Col, Row } from 'antd'
import accountApi from '@/api/account'
import { useRequest } from '@/hooks/useRequest'
import PageContainer from '@/layouts/ManageLayout/PageContainer'
import styles from './index.module.scss'
import Field from '@/components/Field'
import SubjectInfo from '../ManageHome/modules/SubjectInfo'
const RegSubjectInfo = () => {
  const { data, loading } = useRequest(() => accountApi.getAccountInfo())
  return (
    <PageContainer title='账号信息' showBack={false}>
      <div className={styles.wrapper}>
        <SubjectInfo
          title='主体信息'
          accountInfo={{
            institutionName: data?.institutionName || '-',
            institutionCode: data?.institutionCode || '-',
            institutionType: data?.institutionType || '-',
            country: data?.country || '-',
            region: data?.region || '-'
          }}
          loading={loading}
          personage={false}
        />
        <Card title='法人信息' loading={loading} style={{ margin: '20px 0' }}>
          <div style={{ padding: '0px 20px' }}>
            <Row
              style={{ border: '1px solid #e8e8e8', padding: 20 }}
              gutter={[20, 20]}
            >
              <Col span={12}>
                <Field label='法人名称:' value={data?.corpnName || '-'} />
              </Col>
              <Col span={12}>
                <Field
                  label='法人身份证号:'
                  value={data?.corpnIdNumber || '-'}
                />
              </Col>
              <Col span={12}>
                <Field label='颁发机构:' value={data?.idValidIssued || '-'} />
              </Col>
              <Col span={12}>
                <Field
                  label='法人手机号:'
                  value={data?.corpnTelephone || '-'}
                />
              </Col>
            </Row>
          </div>
        </Card>
      </div>
    </PageContainer>
  )
}
export default RegSubjectInfo
