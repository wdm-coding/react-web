import { lazy } from 'react'
import { Navigate } from 'react-router-dom'
import { RouterItem } from '@/router'
import LoginGuard from './Guard/LoginGuard'
import FirstRegAdd from '@/pages/Manage/FirstReg/Add'
import FirstRegEdit from '@/pages/Manage/FirstReg/Edit'

const modules = import.meta.glob('@/pages/**/index.tsx')
// 根据路由项获取组件
const getElement = (
  item: RouterItem
): (() => Promise<{
  default: React.ComponentType
}>) => {
  if (!item.componentPath) {
    return null
  } else {
    switch (item.componentPath) {
      case 'PortalLayout':
        return () => import('@/layouts/PortalLayout')
      case 'ManageLayout':
        return () => import('@/layouts/ManageLayout')
      case 'Outlet':
        return () => import('@/layouts/components/OutletPage')
      case 'FirstRegAdd':
        return () => Promise.resolve({ default: FirstRegAdd })
      case 'FirstRegEdit':
        return () => Promise.resolve({ default: FirstRegEdit })
      default:
        const loader = modules[
          `/src/pages${item.componentPath}`
        ] as () => Promise<{
          default: React.ComponentType
        }>
        return loader
    }
  }
}
// 路由项转换为路由配置
export const transformRoutes = (menuItems: RouterItem[]) => {
  return menuItems.map((item: RouterItem) => {
    const route: any = {
      path: item.path,
      name: item.name
    }
    if (item.componentPath) {
      if (!getElement(item)) {
        console.error(`组件路径 ${item.componentPath} 未找到`)
        return null
      }
      const Element = lazy(getElement(item))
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
