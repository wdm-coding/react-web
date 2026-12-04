import { Badge, Button, Card, Flex, List, Popconfirm } from 'antd'
import styles from '../index.module.scss'
import { useImperativeHandle } from 'react'
import type { Ref } from 'react'
import ManageHomeApi from '@/api/manageHome'
import dayjs from 'dayjs'
import EllipsisText from '@/components/EllipsisText'
import usePaginationRequest from '@/hooks/usePaginationRequest'

export interface UserMessageRef {
  refresh: () => void
}
interface Props {
  ref?: Ref<UserMessageRef>
}
// 消息列表项
interface NoticeItem {
  noticeId: string
  title: string
  content: string
  noticeTime: string
  isRead: number
}

const UserMessage = ({ ref }: Props) => {
  const { list, loading, refresh, paginationProps } =
    usePaginationRequest<NoticeItem>(ManageHomeApi.getNoticeList)

  // 刷新列表
  const onRefresh = () => {
    refresh()
  }

  // 暴露给父组件通过 ref 调用
  useImperativeHandle(ref, () => ({ refresh: onRefresh }))
  return (
    <Card title='我的消息' extra={<Button type='primary'>全部已读</Button>}>
      <div className={styles.userMessage}>
        <List
          loading={loading}
          dataSource={list}
          pagination={paginationProps}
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
                        onRefresh()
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
                          onRefresh()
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
