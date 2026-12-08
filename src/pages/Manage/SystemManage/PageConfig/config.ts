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
// 转换登记指南提交数据
const transformRegGuideList = (regGuideList: any[], systemConfigId: string) => {
  return (
    regGuideList?.map((item, index) => ({
      keyName: `registGuide-${index}`,
      mark: 'registGuide',
      systemConfigId,
      value: JSON.stringify({
        id: item.id,
        title: item.title,
        description: item.description,
        detail: item.detail,
        icon: uploadTransform(item.icon)
      })
    })) || []
  )
}
// 转换用户指南提交数据
const transformQuestionList = (questionList: any[], systemConfigId: string) => {
  return (
    questionList?.map((item, index) => ({
      keyName: `question-${index}`,
      mark: 'question',
      systemConfigId,
      value: JSON.stringify({
        id: item.id,
        title: item.title,
        content: item.content,
        goWord: item.goWord,
        url: item.url
      })
    })) || []
  )
}
// 提交表单数据
export const submitTransform = (value: any, systemConfigId: string) => {
  // 转换门户数据
  const portalData = {
    platformTitle: value.platformTitle,
    doorTitle: value.doorTitle,
    doorInstitutionShow: value.doorInstitutionShow,
    platformLabelIcon: uploadTransform(value.platformLabelIcon),
    platformIcon: uploadTransform(value.platformIcon),
    homeBanner: uploadTransform(value.homeBanner)
  }
  // 转换登记指南数据
  const regGuideData = transformRegGuideList(
    value?.regGuideList || [],
    systemConfigId
  )
  // 转换用户指南数据
  const questionData = transformQuestionList(
    value?.questionList || [],
    systemConfigId
  )
  // 合并数据
  return [
    ...transformField(portalData, systemConfigId),
    ...regGuideData,
    ...questionData
  ]
}

// 转换回显的登记指南数据
const setRegGuideList = (systemConfig: any[]) => {
  // 先取过滤结果再排序：按 registGuide-0 → registGuide-5 升序
  const regGuides = (
    systemConfig?.filter(
      (item) => item.mark === 'registGuide' && item.keyName.indexOf('-') !== -1
    ) || []
  ).sort(
    (a, b) => Number(a.keyName.split('-')[1]) - Number(b.keyName.split('-')[1])
  )
  return (
    regGuides?.map(async (item) => {
      const data = JSON.parse(item.value)
      return {
        keyName: item.keyName,
        ...data,
        icon: await setUploadFileList(data.icon)
      }
    }) || []
  )
}
// 转换回显的用户指南数据
const setQuestionList = (systemConfig: any[]) => {
  // 先取过滤结果再排序：按 question-0 → question-5 升序
  const questions = (
    systemConfig?.filter(
      (item) => item.mark === 'question' && item.keyName.indexOf('-') !== -1
    ) || []
  ).sort(
    (a, b) => Number(a.keyName.split('-')[1]) - Number(b.keyName.split('-')[1])
  )
  return (
    questions?.map((item) => {
      const data = JSON.parse(item.value)
      return {
        keyName: item.keyName,
        ...data
      }
    }) || []
  )
}
// 回显数据提取（上传项需调预览接口生成缩略图，故为异步）
export const extractFormData = async (systemConfig: any[]) => {
  const params: any = {}
  systemConfig?.forEach((item) => {
    params[item.keyName] = item.value
  })
  // 提取登记指南数据
  const regGuideList = await Promise.all(setRegGuideList(systemConfig))
  // 提取用户指南数据
  const questionList = setQuestionList(systemConfig)
  console.log(questionList)
  return {
    platformTitle: params.platformTitle,
    doorTitle: params.doorTitle,
    doorInstitutionShow: JSON.parse(params.doorInstitutionShow ?? 'true'),
    platformLabelIcon: await setUploadFileList(params.platformLabelIcon),
    platformIcon: await setUploadFileList(params.platformIcon),
    homeBanner: await setUploadFileList(params.homeBanner),
    regGuideList,
    questionList
  }
}
