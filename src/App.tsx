import { BrowserRouter } from 'react-router-dom'
import AppRouter from '@/router/AppRouter'
import { App as AntdApp, ConfigProvider } from 'antd'
import useModal from '@/hooks/useModal'
import AuthModal from '@/components/AuthModal'
import ImagePreview from '@/components/ImagePreview'
import ErrorBoundary from '@/components/ErrorBoundary'
import { useEffect } from 'react'
import zhCN from 'antd/locale/zh_CN'
import { previewFile } from './utils/files'

function App() {
  const { checkLogin } = useModal('user')
  const { fetchSystemConfig, platformTitle, favicon } = useModal('system')
  // 初始化检查登录状态
  useEffect(() => {
    checkLogin()
  }, [])

  // 获取系统配置并同步浏览器页签标题
  useEffect(() => {
    fetchSystemConfig()
  }, [fetchSystemConfig])

  // 监听系统配置变化，更新浏览器页签标题
  useEffect(() => {
    if (platformTitle) {
      document.title = platformTitle
    }
    if (favicon) {
      previewFile(favicon).then((src) => {
        document.head
          .querySelector('link[rel="icon"]')
          ?.setAttribute('href', src as string)
      })
    }
  }, [platformTitle, favicon])

  return (
    <ConfigProvider
      locale={zhCN}
      theme={{
        components: {
          Input: {
            borderRadius: 0
          }
        }
      }}
    >
      <BrowserRouter basename={import.meta.env.VITE_BASE_PATH}>
        <AntdApp>
          <ErrorBoundary>
            <AuthModal />
            <ImagePreview />
            <AppRouter />
          </ErrorBoundary>
        </AntdApp>
      </BrowserRouter>
    </ConfigProvider>
  )
}

export default App
