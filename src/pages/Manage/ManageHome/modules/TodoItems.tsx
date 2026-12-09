import { Badge, Button, Card, Flex } from 'antd'
import { UsergroupAddOutlined } from '@ant-design/icons'
import manageHomeApi from '@/api/manageHome'
import styles from '../index.module.scss'
import Icon from '@/components/Icon'
import icon4 from '@/assets/images/manage/icon4.png'
import { uuid } from '@/utils/common'
import { useNavigate } from 'react-router-dom'
import usePaginationRequest from '@/hooks/usePaginationRequest'
import List from '@/components/List'
import useModal from '@/hooks/useModal'
interface TodoItemsProps {
  openJoinSubjectModal: () => void
}
const TodoItems = ({ openJoinSubjectModal }: TodoItemsProps) => {
  const { pendingCount } = useModal('user')
  const navigate = useNavigate()
  const { list, loading, paginationProps } = usePaginationRequest<any>(
    manageHomeApi.getHandleItems
  )
  return (
    <Card
      style={{ marginBottom: 20 }}
      title={
        <Badge count={list?.length || 0} offset={[15, 2]} size='small'>
          业务待办
        </Badge>
      }
      loading={loading}
      extra={
        <Button
          type='default'
          icon={<UsergroupAddOutlined />}
          onClick={openJoinSubjectModal}
        >
          邀请用户加入
        </Button>
      }
    >
      <div className={styles.handleItemWrapper}>
        <List
          layout='horizontal'
          loading={loading}
          paginationProps={paginationProps}
          rowKey='itemId'
          items={list?.map((item) => ({
            ...item,
            itemId: uuid()
          }))}
          itemRender={(item) => (
            <div className={styles.handleItem}>
              <Flex align='center' gap={10}>
                <Icon name={icon4} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 'bold' }}>
                    {item?.handleDoneType === '1'
                      ? '用户加入提醒'
                      : '用户解绑提醒'}
                  </div>
                  <div>{`${item?.userName}申请加入本登记主体`}</div>
                </div>
                <Button
                  type='link'
                  onClick={() => {
                    navigate(`/manage/approvalManage/pendingApproval?tab=2`)
                  }}
                >
                  前往处理
                </Button>
              </Flex>
            </div>
          )}
        />
      </div>
    </Card>
  )
}
export default TodoItems
