import { Avatar, Button, Card, Flex, Popconfirm } from 'antd'
import styles from './index.module.scss'
import Icon from '@/components/Icon'
import Field from '@/components/Field'
import logo from '@/assets/images/manage/company-logo.png'

import { getEnumLabel } from '@/pages/Manage/Enum/index'
import { IdcardOutlined, LinkOutlined } from '@ant-design/icons'
import { ReactNode } from 'react'
import ManageHomeApi from '@/api/manageHome'
interface SubjectInfoProps {
  title?: string
  accountInfo: {
    institutionName?: string
    institutionCode: string
    institutionType: string
    country: string
    region?: string
    institutionTypeName?: string
    subjectRegistrationId?: string
  }
  loading: boolean
  personage: boolean
  children?: ReactNode
}
const SubjectInfo = ({
  title,
  accountInfo,
  loading,
  personage,
  children
}: SubjectInfoProps) => {
  const handleUnbind = async () => {
    const { code, data } = await ManageHomeApi.personUnbindSubject({
      subjectRegistrationId: accountInfo?.subjectRegistrationId || ''
    })
    if (code === 20000 && data) {
      window.$message.success('解绑成功')
      window.location.reload()
    }
  }
  return (
    <div className={styles.subjectInfo}>
      <Card title={title} loading={loading}>
        {personage ? (
          // 个人账号主体信息
          <Flex
            align='center'
            justify='space-between'
            style={{ padding: '10px 20px', marginTop: 30 }}
          >
            <Flex align='center'>
              <Avatar
                shape='square'
                size={56}
                className={styles.idcard}
                icon={<IdcardOutlined />}
              />
              <div className={styles.companyInfo}>
                <Flex align='center' gap={8}>
                  <span style={{ fontSize: 18, fontWeight: 'bold' }}>
                    {accountInfo?.institutionName || '-'}
                  </span>
                  <Popconfirm
                    title='注意：解绑主体后，数据登记功能将无法使用。'
                    description='此操作不可恢复，请谨慎操作'
                    okText='确认解绑'
                    cancelText='取消'
                    onConfirm={handleUnbind}
                  >
                    <Button type='link' size='small' icon={<LinkOutlined />}>
                      解绑
                    </Button>
                  </Popconfirm>
                </Flex>
                <Field
                  label='统一社会信用代码:'
                  value={accountInfo?.institutionCode || '-'}
                />
              </div>
            </Flex>
            <div className={styles.fielditem}>
              <Field
                label='登记主体性质:'
                value={
                  getEnumLabel(
                    'institutionTypeEnum',
                    accountInfo?.institutionType || ''
                  ) || '-'
                }
              />
            </div>
            <div className={styles.fielditem}>
              <Field
                label='注册国家:'
                value={
                  getEnumLabel('countryEnum', accountInfo?.country || '') || '-'
                }
              />
            </div>
            <div className={styles.fielditem}>
              <Field label='注册地址:' value={accountInfo?.region || '-'} />
            </div>
            <div className={styles.stamp}></div>
          </Flex>
        ) : (
          // 企业账号主体信息
          <Flex className='subject-info-content'>
            <Icon name={logo} />
            <Flex
              align='center'
              style={{ minWidth: '80%' }}
              justify='space-between'
            >
              <div className={styles.companyInfo}>
                <span style={{ fontSize: 18, fontWeight: 'bold' }}>
                  {accountInfo?.institutionName || '-'}{' '}
                </span>
                <Field
                  label='统一社会信用代码:'
                  value={accountInfo?.institutionCode || '-'}
                />
              </div>
              <div className={styles.fielditem}>
                <Field
                  label='机构类型:'
                  value={accountInfo?.institutionTypeName || '-'}
                />
              </div>
              <div className={styles.fielditem}>
                <Field label='注册国家:' value={accountInfo?.country || '-'} />
              </div>
              <div className={styles.fielditem}>
                <Field label='区划名称:' value={accountInfo?.region || '-'} />
              </div>
            </Flex>
          </Flex>
        )}
        {children}
      </Card>
    </div>
  )
}
export default SubjectInfo
