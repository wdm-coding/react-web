import type { StateCreator } from 'zustand'
import type { FileSlice } from '../types'
// 全局图片预览状态
const createFileSlice: StateCreator<
  FileSlice,
  [['zustand/persist', unknown], ['zustand/immer', never]],
  [],
  FileSlice
> = (set) => ({
  previewSrc: null,
  previewOpen: false,
  setPreview: (src: string | null, open: boolean) => {
    set((state) => {
      state.previewSrc = src
      state.previewOpen = open
    })
  }
})

export default createFileSlice
