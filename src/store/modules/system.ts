import type { StateCreator } from 'zustand'
import type { SystemSlice } from '../types'
import SystemApi from '@/api/system'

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
  fetchSystemConfig: async () => {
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
      console.log(configMap)
      set((state) => {
        state.doorTitle = configMap?.doorTitle
        state.platformTitle = configMap?.platformTitle
        state.favicon = configMap?.platformLabelIcon
        state.userGuider = configMap?.userGuider
      })
    }
  }
})

export default createSystemSlice
