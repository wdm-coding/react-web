import { Card, Col, Row } from 'antd'
import styles from '../index.module.scss'
import Icon from '@/components/Icon'
import { uuid } from '@/utils/common'
import { useNavigate } from 'react-router-dom'
import useModal from '@/hooks/useModal'
const QuicQEntry = () => {
  const { userInfo } = useModal('user')
  const navigate = useNavigate()
  const list = [
    {
      id: uuid(),
      label: '首次登记',
      icon: new URL('@/assets/images/manage/icon5.png', import.meta.url).href,
      path: '/manage/firstRegAdd',
      visible: true
    },
    {
      id: uuid(),
      label: '确认单查询',
      icon: 'FileDoneOutlined',
      path: '/manage/certManage',
      visible: true
    },
    {
      id: uuid(),
      label: '数据登记查询',
      icon: 'AuditOutlined',
      path: '/manage/regApply/regApplyList',
      visible: !userInfo?.personage
    },
    {
      id: uuid(),
      label: '主体用户管理',
      icon: 'IdcardOutlined',
      path: '/manage/userManage/instUserList',
      visible: !userInfo?.personage
    },
    {
      id: uuid(),
      label: '账号信息',
      icon: 'IdcardOutlined',
      path: '/manage/personManage/personInfo',
      visible: userInfo?.personage
    }
  ]
  return (
    <div className={styles.quicQEntryWrapper}>
      <Card title='快捷入口'>
        <Row gutter={[10, 20]} style={{ paddingTop: 15 }}>
          {list
            .filter((item) => item?.visible)
            .map((item) => (
              <Col key={item.id} span={8} className={styles.iconCell}>
                <Icon
                  name={item.icon}
                  size={22}
                  color='#888'
                  label={item.label}
                  labelPos='bottom'
                  labelSize={12}
                  labelColor='#666'
                  onClick={() => navigate(item.path)}
                />
              </Col>
            ))}
        </Row>
      </Card>
    </div>
  )
}
export default QuicQEntry
