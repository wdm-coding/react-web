import { Card, Col, Row } from 'antd'
import styles from '../index.module.scss'
import Icon from '@/components/Icon'
const QuicQEntry = () => {
  const list = [
    {
      label: '首次登记',
      icon: 'FileDoneOutlined',
      path: '/register/dataRegist',
      visible: true
    },
    {
      label: '确认单查询',
      icon: 'FileDoneOutlined',
      path: '/register/dataRegist',
      visible: true
    },
    {
      label: '数据登记查询',
      icon: 'FileDoneOutlined',
      path: '/register/dataRegist',
      visible: true
    },
    {
      label: '主体用户管理',
      icon: 'FileDoneOutlined',
      path: '/register/dataRegist',
      visible: true
    }
  ]
  return (
    <div className={styles.quicQEntryWrapper}>
      <Card title='快捷入口' style={{ height: '100%' }}>
        <Row gutter={[20, 20]}>
          {list.map((item) => (
            <Col span={8}>
              <div className={styles.iconCell}>
                <Icon
                  name={item.icon}
                  size={20}
                  color='#888'
                  label={item.label}
                  labelPos='bottom'
                  labelSize={10}
                  labelColor='#666'
                />
              </div>
            </Col>
          ))}
        </Row>
      </Card>
    </div>
  )
}
export default QuicQEntry
