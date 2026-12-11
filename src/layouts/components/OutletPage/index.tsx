import { Outlet, useLocation } from 'react-router-dom'
import SimpleBar from 'simplebar-react'
import 'simplebar-react/dist/simplebar.min.css'
import { ReactNode, Suspense, useEffect, useRef } from 'react'
import { Spin } from 'antd'
interface OutletPageProps {
  maxHeight?: string
  contentStyle?: React.CSSProperties
  onScroll?: (e: Event) => void
  children?: ReactNode
}
const OutletPage = ({
  maxHeight = '100vh',
  contentStyle,
  children,
  onScroll
}: OutletPageProps) => {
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
  return (
    <SimpleBar
      style={{ maxHeight: maxHeight }}
      scrollableNodeProps={{ ref: scrollableNodeRef }}
    >
      <Suspense
        fallback={
          <div className='w-full h-[100vh] flex items-center justify-center'>
            <Spin size='large' />
          </div>
        }
      >
        <div style={contentStyle}>
          <Outlet />
        </div>
      </Suspense>
      {children}
    </SimpleBar>
  )
}
export default OutletPage
