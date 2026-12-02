import { Button, Card, Col, Empty, Flex, Pagination, Row } from 'antd'
import { UsergroupAddOutlined } from '@ant-design/icons'
import manageHomeApi from '@/api/manageHome'
import styles from '../index.module.scss'
import { useEffect, useState } from 'react'
import Icon from '@/components/Icon'
import icon4 from '@/assets/images/manage/icon4.png'
import { uuid } from '@/utils/common'
import { useNavigate } from 'react-router-dom'
interface TodoItemsProps {
  openJoinSubjectModal: () => void
}
const TodoItems = ({ openJoinSubjectModal }: TodoItemsProps) => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [isEmpty, setIsEmpty] = useState(false)
  const [pageContext, setPageContext] = useState({
    pageNum: 1,
    pageSize: 10,
    total: 0
  })
  const [list, setList] = useState<any[]>([])
  const getList = async () => {
    setLoading(true)
    setIsEmpty(false)
    const { code, data } = await manageHomeApi.getHandleItems({
      pageNum: pageContext.pageNum,
      pageSize: pageContext.pageSize
    })
    setLoading(false)
    if (code === 20000) {
      setPageContext({
        ...pageContext,
        total: Number(data?.totalElements) || 0
      })
      setIsEmpty(data?.content?.length === 0)
      setList(
        data?.content?.map((item) => ({
          ...item,
          id: uuid()
        })) || []
      )
    }
  }
  useEffect(() => {
    getList()
  }, [])
  return (
    <Card
      style={{ marginBottom: 20 }}
      title='业务待办'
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
      {isEmpty ? (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
      ) : (
        <div className={styles.handleItemWrapper}>
          <Row gutter={[20, 20]}>
            {list.map((item) => (
              <Col span={12} key={item.id}>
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
              </Col>
            ))}
          </Row>
          <Pagination
            align='end'
            total={pageContext.total}
            current={pageContext.pageNum}
            pageSize={pageContext.pageSize}
            showSizeChanger={true}
            onChange={(pageNum, pageSize) => {
              setPageContext({
                ...pageContext,
                pageNum,
                pageSize
              })
              getList()
            }}
          />
        </div>
      )}
    </Card>
  )
}
export default TodoItems
