import Icon from '@/components/Icon'
import { Spin } from 'antd'
import { useEffect } from 'react'
import styles from './index.module.scss'
import { previewImage } from '../ImagePreview'
import useRemoteImage from './useRemoteImage'
interface RemoteImageProps {
  width?: number
  height?: number
  url: string
  size?: number
  isUpload?: boolean
  actions?: any
  status?: string
  originNode?: any
}

// 上传组件-远程图片渲染组件
export const RemoteImageRender = ({
  width = 102,
  height = 102,
  url,
  actions,
  status,
  originNode
}: RemoteImageProps) => {
  const { src, loading, getUrl } = useRemoteImage()
  useEffect(() => {
    if (status === 'done') {
      getUrl(url)
    }
  }, [status])
  return (
    <>
      {status === 'done' ? (
        <div
          className={styles.remoteImageWrapper}
          style={{ width: width, height: height }}
        >
          <Spin spinning={loading}>
            <div
              style={{
                width: width - 18,
                height: height - 18,
                position: 'relative'
              }}
            >
              {src ? (
                <img
                  src={src}
                  alt=''
                  style={{ width: width - 18, height: height - 18 }}
                />
              ) : (
                ''
              )}
              <div className={styles.remoteImageMask}>
                <Icon
                  name='EyeOutlined'
                  size={16}
                  color='#fff'
                  onClick={() => actions?.preview()}
                />
                <Icon
                  name='DeleteOutlined'
                  size={16}
                  color='#fff'
                  onClick={() => actions?.remove()}
                />
              </div>
            </div>
          </Spin>
        </div>
      ) : (
        originNode
      )}
    </>
  )
}

// 远程图片预览组件
export const RemoteImagePreview = ({ url, size = 44 }: RemoteImageProps) => {
  const { src, loading, getUrl } = useRemoteImage()
  useEffect(() => {
    getUrl(url)
  }, [])
  return (
    <Spin spinning={loading} style={{ width: size, height: size }}>
      {src ? (
        <Icon name={src} size={size - 15} onClick={() => previewImage(src)} />
      ) : (
        '-'
      )}
    </Spin>
  )
}
