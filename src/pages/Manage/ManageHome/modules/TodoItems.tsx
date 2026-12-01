import { Button, Card } from 'antd'
import { UsergroupAddOutlined } from '@ant-design/icons'

const TodoItems = () => {
  return (
    <Card
      style={{ marginBottom: 20 }}
      title='业务待办'
      extra={
        <Button type='default' icon={<UsergroupAddOutlined />}>
          邀请用户加入
        </Button>
      }
    >
      <Button type='link'>新增业务待办</Button>
    </Card>
  )
}
export default TodoItems
