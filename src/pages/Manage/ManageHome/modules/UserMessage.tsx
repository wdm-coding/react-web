import { Badge, Button, Card, Flex, List, Popconfirm, Popover } from 'antd'
import styles from '../index.module.scss'
import { useEffect, useImperativeHandle, useState } from 'react'
import type { Ref } from 'react'
import ManageHomeApi from '@/api/manageHome'
import dayjs from 'dayjs'
import EllipsisText from '@/components/EllipsisText'

export interface UserMessageRef {
  refresh: () => void
}
interface Props {
  ref?: Ref<UserMessageRef>
}

const UserMessage = ({ ref }: Props) => {
  const [pageConfig, setPageConfig] = useState<{
    current: number
    pageSize: number
    total: number
    onChange: (page: number, pageSize: number) => void
  }>({
    current: 1,
    pageSize: 10,
    total: 0,
    onChange: (page, pageSize) => {
      console.log(page, pageSize)
    }
  })

  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  // 获取消息列表
  const getList = async () => {
    setLoading(true)
    const { code, data } = await ManageHomeApi.getNoticeList({
      pageNum: pageConfig.current,
      pageSize: pageConfig.pageSize
    })
    if (code === 20000) {
      setData(data?.content || [])
      setPageConfig({
        ...pageConfig,
        total: Number(data?.totalElements || 0)
      })
    }
    setLoading(false)
  }

  // 初始化时获取列表
  useEffect(() => {
    getList()
  }, [pageConfig.current, pageConfig.pageSize])

  // 刷新列表
  const onRefresh = () => {
    setPageConfig({
      ...pageConfig,
      current: 1
    })
    getList()
  }

  // 暴露给父组件通过 ref 调用
  useImperativeHandle(ref, () => ({ refresh: onRefresh }))
  return (
    <Card title='我的消息' extra={<Button type='primary'>全部已读</Button>}>
      <div className={styles.userMessage}>
        <List
          loading={loading}
          dataSource={data}
          pagination={{
            current: pageConfig.current,
            pageSize: pageConfig.pageSize,
            total: pageConfig.total,
            showSizeChanger: true,
            showTotal: (total) => `共 ${total} 条`,
            onChange: (page, pageSize) => {
              setPageConfig({
                ...pageConfig,
                current: page,
                pageSize
              })
            }
          }}
          renderItem={(item) => (
            <List.Item key={item?.noticeId}>
              <Flex justify='space-between' style={{ width: '100%' }}>
                <Flex>
                  <Badge color={item?.isRead !== 0 ? '#999' : '#1471ff'} />
                  <div style={{ marginLeft: 10 }}>
                    <div
                      style={{
                        display: 'flex',
                        fontSize: 14,
                        lineHeight: 1.8,
                        paddingRight: 50
                      }}
                    >
                      <EllipsisText text={item?.title} />
                      <span
                        style={{
                          marginLeft: 10,
                          color: '#999',
                          whiteSpace: 'nowrap'
                        }}
                      >
                        {dayjs(item?.noticeTime).format('YYYY-MM-DD HH:mm:ss')}
                      </span>
                    </div>
                    <div
                      style={{ color: '#999', fontSize: 12, paddingLeft: 10 }}
                    >
                      {item?.content}
                    </div>
                  </div>
                </Flex>
                <Flex>
                  <Popconfirm
                    title='确认删除吗？'
                    onConfirm={async () => {
                      const { code, data } = await ManageHomeApi.updateNotice({
                        noticeId: item?.noticeId,
                        recordStatus: -1
                      })
                      if (code === 20000 && data) {
                        getList()
                      }
                    }}
                  >
                    <Button type='link'>删除</Button>
                  </Popconfirm>
                  {item?.isRead === 0 && (
                    <Popconfirm
                      title='确认标记为已读吗？'
                      onConfirm={async () => {
                        const { code, data } = await ManageHomeApi.updateNotice(
                          {
                            noticeId: item?.noticeId,
                            isRead: 1
                          }
                        )
                        if (code === 20000 && data) {
                          getList()
                        }
                      }}
                    >
                      <Button type='link'>标记为已读</Button>
                    </Popconfirm>
                  )}
                </Flex>
              </Flex>
            </List.Item>
          )}
        />
      </div>
    </Card>
  )
}

export default UserMessage
