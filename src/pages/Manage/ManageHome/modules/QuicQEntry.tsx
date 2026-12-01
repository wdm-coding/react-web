import { Card, Col, Row } from 'antd'
import styles from '../index.module.scss'
import Icon from '@/components/Icon'
import { uuid } from '@/utils/common'
import { useNavigate } from 'react-router-dom'
const QuicQEntry = () => {
  const navigate = useNavigate()
  const list = [
    {
      id: uuid(),
      label: '首次登记',
      icon: 'FileDoneOutlined',
      path: '/manage/firstReg/add',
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
      icon: 'FileDoneOutlined',
      path: '/manage/regApply/regApplyList',
      visible: true
    },
    {
      id: uuid(),
      label: '主体用户管理',
      icon: 'FileDoneOutlined',
      path: '/manage/userManage/instUserList',
      visible: true
    },
    {
      id: uuid(),
      label: '账号信息',
      icon: 'FileDoneOutlined',
      path: '/manage/personAccount/personInfo',
      visible: true
    }
  ]
  return (
    <div className={styles.quicQEntryWrapper}>
      <Card title='快捷入口'>
        <Row gutter={[20, 20]}>
          {list.map((item) => (
            <Col key={item.id} span={8} className={styles.iconCell}>
              <Icon
                name={item.icon}
                size={20}
                color='#888'
                label={item.label}
                labelPos='bottom'
                labelSize={10}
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
