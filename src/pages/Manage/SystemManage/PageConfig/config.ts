import { uuid } from '@/utils/common'
import { previewFile } from '@/utils/files'
import SysConfigApi from '@/api/system'

// 设置上传文件参数-转换为字符串
const uploadTransform = (value: any[]) => {
  if (!value?.length) {
    return ''
  }
  return value?.map((item) => item.response).join(',') || ''
}

// 设置上传图片参数-转换为数组 -存储路径非可访问 URL，缩略图需用预览接口换 base64
const setUploadImgList = async (fileStr: string) => {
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

// 设置上传文件参数-转换为数组
const setUploadFileList = (fileStr: string) => {
  const list = fileStr?.split(',').filter(Boolean) || []
  return list.map((item) => ({
    uid: uuid(),
    name: item.split('/').pop(),
    path: item,
    status: 'done',
    url: item,
    response: item
  }))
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
// 转换登记设置模版提交数据
const transformRegTempFileList = (value: any, systemConfigId: string) => {
  const regTempFileKeys = [
    'infoSecurityAssessReport',
    'entrustedAgentAgree',
    'depositProofDocument',
    'sampleData',
    'dataSourceCommitment',
    'demandFile2017',
    'demandFile2022',
    'demandFile',
    'productAndServiceDetails'
  ]
  const list = regTempFileKeys.map((item) => ({
    keyName: item,
    mark: item,
    systemConfigId,
    value: uploadTransform(value[item])
  }))
  return [
    {
      keyName: 'registerAreaAllowed',
      mark: 'registerAreaAllowed',
      systemConfigId,
      value: JSON.stringify(value.registerAreaAllowed)
    },
    ...list
  ]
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
  const questionData = [
    ...transformQuestionList(value?.questionList || [], systemConfigId),
    {
      keyName: 'userGuider',
      mark: 'userGuider',
      systemConfigId,
      value: uploadTransform(value.userGuider)
    }
  ]
  // 合并数据
  return [
    ...transformField(portalData, systemConfigId),
    ...regGuideData,
    ...questionData,
    ...transformRegTempFileList(value, systemConfigId)
  ]
}

// 转换回显的登记指南数据
const setRegGuideList = async (systemConfig: any[]) => {
  // 先取过滤结果再排序：按 registGuide-0 → registGuide-5 升序
  const regGuides = (
    systemConfig?.filter((item) => item.mark === 'registGuide') || []
  ).sort(
    (a, b) => Number(a.keyName.split('-')[1]) - Number(b.keyName.split('-')[1])
  )
  return Promise.all(
    regGuides?.map(async (item) => {
      const data = JSON.parse(item.value)
      return {
        keyName: item.keyName,
        ...data,
        icon: await setUploadImgList(data.icon)
      }
    }) || []
  )
}
// 转换回显的用户指南数据
const setQuestionList = (systemConfig: any[]) => {
  // 先取过滤结果再排序：按 question-0 → question-5 升序
  const questions = (
    systemConfig?.filter((item) => item.mark === 'question') || []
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
  const regGuideList = await setRegGuideList(systemConfig)
  // 提取用户指南数据
  const questionList = setQuestionList(systemConfig)
  // 登记设置模版数据
  const regTempFile = {
    registerAreaAllowed: JSON.parse(params.registerAreaAllowed ?? '[]'),
    infoSecurityAssessReport: setUploadFileList(
      params.infoSecurityAssessReport
    ),
    entrustedAgentAgree: setUploadFileList(params.entrustedAgentAgree),
    depositProofDocument: setUploadFileList(params.depositProofDocument),
    sampleData: setUploadFileList(params.sampleData),
    dataSourceCommitment: setUploadFileList(params.dataSourceCommitment),
    demandFile2017: setUploadFileList(params.demandFile2017),
    demandFile2022: setUploadFileList(params.demandFile2022),
    demandFile: setUploadFileList(params.demandFile),
    productAndServiceDetails: setUploadFileList(params.productAndServiceDetails)
  }
  return {
    platformTitle: params.platformTitle,
    doorTitle: params.doorTitle,
    doorInstitutionShow: JSON.parse(params.doorInstitutionShow ?? 'true'),
    platformLabelIcon: await setUploadImgList(params.platformLabelIcon),
    platformIcon: await setUploadImgList(params.platformIcon),
    homeBanner: await setUploadImgList(params.homeBanner),
    regGuideList,
    userGuider: setUploadFileList(params.userGuider),
    questionList,
    ...regTempFile
  }
}

// 删除登记指南配置项
export const onDelete = async (row: any) => {
  const { keyName } = row
  if (!keyName) {
    return Promise.resolve(true)
  } else {
    return new Promise((resolve, reject) => {
      SysConfigApi.deleteSystemConfig({
        keyName
      })
        .then(({ code, data }) => {
          if (code === 20000 && data) {
            resolve(true)
          }
          reject(false)
        })
        .catch(() => {
          reject(false)
        })
    })
  }
}
