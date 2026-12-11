import { lazy } from 'react'
import { Navigate } from 'react-router-dom'
import { RouterItem } from '@/router'
import LoginGuard from './Guard/LoginGuard'
import PortalLayout from '@/layouts/PortalLayout'
import ManageLayout from '@/layouts/ManageLayout'
import OutletPage from '@/layouts/components/OutletPage'

const modules = import.meta.glob('@/pages/**/index.tsx')
// 布局组件直接加载，不走懒加载
const eagerComponents: Record<string, React.ComponentType> = {
  PortalLayout,
  ManageLayout,
  Outlet: OutletPage
}
// 根据路由项获取页面组件 loader
const getElement = (
  item: RouterItem
):
  | null
  | (() => Promise<{
      default: React.ComponentType
    }>) => {
  if (!item.componentPath) {
    return null
  }
  return modules[`/src/pages${item.componentPath}`] as () => Promise<{
    default: React.ComponentType
  }>
}
// 路由项转换为路由配置
export const transformRoutes = (menuItems: RouterItem[]) => {
  return menuItems.map((item: RouterItem) => {
    const route: any = {
      path: item.path,
      name: item.name
    }
    if (item.componentPath) {
      const eagerComponent = eagerComponents[item.componentPath]
      const loader = eagerComponent ? null : getElement(item)
      if (!eagerComponent && !loader) {
        console.error(`组件路径 ${item.componentPath} 未找到`)
        return null
      }
      const Element =
        eagerComponent ||
        lazy(loader as () => Promise<{ default: React.ComponentType }>)
      if (item.name === 'Login') {
        route.element = (
          <LoginGuard>
            <Element />
          </LoginGuard>
        )
      } else {
        route.element = <Element />
      }
    }
    if (item.children?.length) {
      route.children = [
        {
          index: true,
          element: <Navigate to={item.children[0].path} replace />
        },
        ...transformRoutes(item.children)
      ]
    }
    return route
  })
}
