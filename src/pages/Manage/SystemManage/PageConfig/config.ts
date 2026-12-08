import { uuid } from '@/utils/common'
import { previewFile } from '@/utils/files'

// 设置上传文件参数-转换为字符串
const uploadTransform = (value: any[]) => {
  if (!value?.length) {
    return ''
  }
  return value?.map((item) => item.response).join(',') || ''
}

// 设置上传文件参数-转换为数组 -存储路径非可访问 URL，缩略图需用预览接口换 base64
const setUploadFileList = async (fileStr: string) => {
  const list = fileStr?.split(',').filter(Boolean) || []
  return Promise.all(
    list.map(async (item) => ({
      uid: uuid(),
      name: item.split('/').pop(),
      path: item,
      status: 'done',
      url: item,
      response: item,
      thumbUrl: (await previewFile(item)) || undefined
    }))
  )
}

// 转换表单数据为系统配置项
const transformField = (obj: any, systemConfigId: string) => {
  let list = []
  Object.keys(obj).forEach((item) => {
    list.push({
      keyName: item,
      mark: item,
      value: obj[item],
      systemConfigId
    })
  })
  return list
}

// 提交表单数据
export const submitTransform = (value: any, systemConfigId: string) => {
  const portalData = {
    platformTitle: value.platformTitle,
    doorTitle: value.doorTitle,
    doorInstitutionShow: value.doorInstitutionShow,
    platformLabelIcon: uploadTransform(value.platformLabelIcon),
    platformIcon: uploadTransform(value.platformIcon),
    homeBanner: uploadTransform(value.homeBanner)
  }

  return [...transformField(portalData, systemConfigId)]
}

// 回显数据提取（上传项需调预览接口生成缩略图，故为异步）
export const extractFormData = async (systemConfig: any[]) => {
  const params: any = {}
  systemConfig?.forEach((item) => {
    params[item.keyName] = item.value
  })
  return {
    platformTitle: params.platformTitle,
    doorTitle: params.doorTitle,
    doorInstitutionShow: JSON.parse(params.doorInstitutionShow ?? 'true'),
    platformLabelIcon: await setUploadFileList(params.platformLabelIcon),
    platformIcon: await setUploadFileList(params.platformIcon),
    homeBanner: await setUploadFileList(params.homeBanner)
  }
}
