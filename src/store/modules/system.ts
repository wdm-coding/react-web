import type { StateCreator } from 'zustand'
import type { SystemSlice } from '../types'
import SystemApi from '@/api/system'
const templateFilekeyName = [
  'productAndServiceDetails', // 产品和服务详情
  'infoSecurityAssessReport', // 数据安全评估报告
  'entrustedAgentAgree', // 委托代理协议书
  'depositProofDocument', // 存证证明文件
  'demandFile2017', // 2017年上传数据字段项
  'demandFile2022', // 2022年上传数据字段项
  'demandFile', // 不基于上传数据字段项
  'sampleData', // 样例数据
  'dataSourceCommitment' // 数据合规性来源及承诺
]
const createSystemSlice: StateCreator<
  SystemSlice,
  [['zustand/persist', unknown], ['zustand/immer', never]],
  [],
  SystemSlice
> = (set) => ({
  doorTitle: null,
  platformTitle: null,
  favicon: null,
  userGuider: null,
  fetchSystemConfig: async (isRegTemp: boolean = false) => {
    try {
      const { code, data } = await SystemApi.getSystemConfig({ pageSize: 999 })
      if (code === 20000 && data?.content?.length) {
        const configMap = (data?.content || [])
          .filter(
            (item) => item.mark !== 'registGuide' && item.mark !== 'question'
          )
          .map((item) => ({
            [item.keyName]: item.value
          }))
          .reduce((acc, cur) => {
            Object.assign(acc, cur)
            return acc
          }, {})
        set((state) => {
          state.doorTitle = configMap?.doorTitle
          state.platformTitle = configMap?.platformTitle
          state.favicon = configMap?.platformLabelIcon
          state.userGuider = configMap?.userGuider
        })
        if (isRegTemp) {
          let regTempFiles = {}
          Object.keys(configMap).forEach((key) => {
            if (templateFilekeyName.includes(key)) {
              regTempFiles[key] = configMap[key]
            }
          })
          return regTempFiles
        }
        return configMap
      } else {
        throw new Error('获取系统配置失败')
      }
    } catch (error) {
      throw error
    }
  }
})

export default createSystemSlice
