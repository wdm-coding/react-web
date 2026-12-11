import FileApi from '@/api/file'
import {
  UploadFile,
  UploadListType,
  UploadProps
} from 'antd/es/upload/interface'
import { downloadFile } from '@/utils/files'
import { previewImage } from '@/components/ImagePreview'
import { uuid } from '@/utils/common'
import { Upload } from 'antd'
interface Props {
  fieldName?: string // 上传文件的字段名
  maxCount?: number // 最大上传文件数量
  maxSizeMB?: number // 最大文件大小（MB）
  accept?: string[] // 接受的文件类型
  uploadApi?: any // 上传接口
  listType?: UploadListType // 上传列表类型
  extraParams?: Record<string, unknown> // 额外参数
  setUploadCount?: any // 上传中文件数量
  manual?: boolean // 是否手动触发上传
}
const useCustomUpload = ({
  fieldName = 'file',
  maxCount = 1,
  maxSizeMB = 10,
  accept = [],
  uploadApi = FileApi.uploadFile,
  listType = 'text',
  extraParams = {},
  setUploadCount,
  manual = false
}: Props) => {
  const customRequest: UploadProps['customRequest'] = async ({
    file,
    onSuccess,
    onError,
    data
  }) => {
    const formData = new FormData()
    formData.append(fieldName, file as File)
    // 如果 Upload 上配置了 data 额外参数
    if (data) {
      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, value as string)
      })
    }
    try {
      setUploadCount?.((prev) => prev + 1)
      const { code, data } = await uploadApi(formData)
      if (code === 20000 && data?.resultUrl) {
        onSuccess?.(data?.resultUrl)
      } else {
        onError?.(data?.message || '上传失败')
      }
    } catch (err: any) {
      onError?.(err)
    } finally {
      setUploadCount?.((prev) => prev - 1)
    }
  }
  const beforeUpload = (file: File) => {
    if (maxSizeMB && file.size > maxSizeMB * 1024 * 1024) {
      window.$message.error(`文件大小不能超过${maxSizeMB}MB`)
      return Upload.LIST_IGNORE
    }
    const fileType = file.name.split('.').pop()
    if (!fileType) {
      window.$message.error(`文件类型不存在`)
      return Upload.LIST_IGNORE
    }
    if (accept.length && !accept.includes('.' + fileType)) {
      window.$message.error(`文件类型必须是${accept.join('、')}`)
      return Upload.LIST_IGNORE
    }
    return !manual
  }
  const onPreview = (file: UploadFile<any>) => {
    if (listType === 'picture-card') {
      previewImage(file.thumbUrl)
    } else {
      downloadFile(file.response)
    }
  }
  return {
    name: fieldName,
    maxCount,
    accept: accept.join(','),
    multiple: maxCount > 1,
    listType,
    data: extraParams,
    beforeUpload,
    customRequest,
    onPreview
  }
}

// 设置上传文件参数-转换为字符串
export const uploadTransform = (value: any[]) => {
  if (!value?.length) {
    return ''
  }
  return value?.map((item) => item.response).join(',') || ''
}
// 回显上传文件列表
export const setUploadFileList = (fileStr: string) => {
  const list = fileStr?.split(',').filter(Boolean) || []
  return list.map((item: any) => ({
    uid: uuid(),
    name: item.split('/').pop(),
    path: item,
    status: 'done',
    url: item,
    response: item
  }))
}
// 获取上传后的路径中的fileName
export const getFileName = (path: string) => {
  return path.split('/').pop() || ''
}
export default useCustomUpload
