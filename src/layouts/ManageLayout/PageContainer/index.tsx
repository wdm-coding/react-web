import { ReactNode, useEffect, useRef } from 'react'
import styles from './index.module.scss'
import Icon from '@/components/Icon'
import SimpleBar from 'simplebar-react'
import 'simplebar-react/dist/simplebar.min.css'
import { useLocation } from 'react-router-dom'
import { Spin } from 'antd'
interface Props {
  action?: any
  title: string | ReactNode
  extra?: string | ReactNode
  showBack?: boolean
  children?: ReactNode
  contentStyle?: React.CSSProperties
  onScroll?: (e: Event) => void
  loading?: boolean
}
const PageContainer: React.FC<Props> = ({
  action,
  title,
  extra,
  showBack = true,
  children,
  contentStyle,
  onScroll,
  loading = false
}) => {
  const { pathname } = useLocation()
  const scrollableNodeRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = scrollableNodeRef.current
    if (node) {
      // 定义滚动处理函数
      const handleScroll = (e: Event) => {
        onScroll?.(e)
      }
      // 绑定滚动事件
      node.addEventListener('scroll', handleScroll)
      // 清理函数：组件卸载时移除监听，避免内存泄漏
      return () => {
        node.removeEventListener('scroll', handleScroll)
      }
    }
  }, [])
  // 切换路由时，滚动到顶部
  useEffect(() => {
    if (scrollableNodeRef.current) {
      scrollableNodeRef.current.scrollTop = 0
    }
  }, [pathname])

  // 暴露给父组件通过 ref 调用
  useEffect(() => {
    if (action) {
      action.current = scrollableNodeRef.current
    }
  }, [scrollableNodeRef])
  return (
    <div className={styles.pageContainer}>
      <div className={styles.pageTitle}>
        <div className='flex items-center gap-2'>
          {showBack && (
            <Icon
              name='RollbackOutlined'
              size={20}
              color='#1471ff'
              onClick={() => {
                window.history.back()
              }}
            />
          )}
          <h2 className={styles.title}>{title}</h2>
        </div>
        {extra}
      </div>
      <SimpleBar
        style={{ maxHeight: 'calc(100vh - 72px - 50px)' }}
        scrollableNodeProps={{ ref: scrollableNodeRef }}
      >
        <Spin
          spinning={loading}
          style={{ minHeight: 'calc(100vh - 72px - 50px)' }}
        >
          <div style={contentStyle}>{children}</div>
        </Spin>
      </SimpleBar>
    </div>
  )
}
export default PageContainer
