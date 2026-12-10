import {
  ProFormSwitch,
  ProFormText,
  ProFormUploadButton
} from '@ant-design/pro-components'
import useCustomUpload from '@/hooks/useCustomUpload'
import { RemoteImageRender } from '@/components/RemoteImage'
interface PortalConfigProps {
  setUploadCount: (count: number) => void
  uploadOnlyId: string
}
const PortalConfig = ({ setUploadCount, uploadOnlyId }: PortalConfigProps) => {
  return (
    <>
      <ProFormText
        label='平台标题'
        name='platformTitle'
        fieldProps={{
          maxLength: 20,
          showCount: true
        }}
        rules={[
          {
            required: true,
            type: 'string',
            message: '请输入平台标题',
            whitespace: true
          }
        ]}
      />
      <ProFormText
        label='门户首页标题'
        name='doorTitle'
        fieldProps={{
          maxLength: 50,
          showCount: true
        }}
        rules={[
          {
            required: true,
            type: 'string',
            message: '请输入门户首页标题',
            whitespace: true
          }
        ]}
      />
      <ProFormSwitch
        label='门户展示登记机构'
        name='doorInstitutionShow'
        fieldProps={{
          defaultValue: true
        }}
      />
      <ProFormUploadButton
        title='上传'
        label='平台标签图标'
        name='platformLabelIcon'
        max={1}
        extra={
          <div style={{ paddingTop: 10 }}>
            图片只能为jpg、jpeg、png
            、webp格式，大小不得超过1MB，尺寸建议为60*60像素
          </div>
        }
        fieldProps={{
          itemRender: (originNode, file, _, actions) => (
            <RemoteImageRender
              status={file?.status}
              originNode={originNode}
              url={file?.response as string}
              actions={actions}
            />
          ),
          ...useCustomUpload({
            maxCount: 1,
            accept: ['.jpg', '.jpeg', '.png', '.webp'],
            listType: 'picture-card',
            maxSizeMB: 1,
            setUploadCount,
            extraParams: {
              dataRegistCode: uploadOnlyId,
              field: 'platformLabelIcon'
            }
          })
        }}
      />
      <ProFormUploadButton
        title='上传'
        label='平台LOGO'
        name='platformIcon'
        max={1}
        extra={
          <div style={{ paddingTop: 10 }}>
            图片只能为jpg、jpeg、png
            、webp格式，大小不得超过100k，尺寸建议为400*60像素
          </div>
        }
        fieldProps={{
          itemRender: (originNode, file, _, actions) => (
            <RemoteImageRender
              status={file?.status}
              originNode={originNode}
              url={file?.response as string}
              actions={actions}
            />
          ),
          ...useCustomUpload({
            maxCount: 1,
            accept: ['.jpg', '.jpeg', '.png', '.webp'],
            listType: 'picture-card',
            maxSizeMB: 0.1,
            setUploadCount,
            extraParams: {
              dataRegistCode: uploadOnlyId,
              field: 'platformIcon'
            }
          })
        }}
      />
      <ProFormUploadButton
        title='上传'
        label='首页banner图'
        name='homeBanner'
        max={1}
        rules={[
          {
            required: true,
            message: '请上传首页banner图'
          }
        ]}
        extra={
          <div style={{ paddingTop: 10 }}>
            图片只能为jpg、jpeg、png
            、webp格式，大小不得超过2M，尺寸建议为1920*560像素
          </div>
        }
        fieldProps={{
          itemRender: (originNode, file, _, actions) => (
            <RemoteImageRender
              status={file?.status}
              originNode={originNode}
              url={file?.response as string}
              actions={actions}
            />
          ),
          ...useCustomUpload({
            maxCount: 1,
            accept: ['.jpg', '.jpeg', '.png', '.webp'],
            listType: 'picture-card',
            maxSizeMB: 2,
            setUploadCount,
            extraParams: {
              dataRegistCode: uploadOnlyId,
              field: 'homeBanner'
            }
          })
        }}
      />
    </>
  )
}

export default PortalConfig
