import { Image } from 'antd'
import useModal from '@/hooks/useModal'
import { useBoundStore } from '@/store'
// 全局图片预览弹窗：应用根节点挂载一次，任意位置调用 previewImage(src) 打开
const ImagePreview = () => {
  const { previewSrc, previewOpen, setPreview } = useModal('file')
  return (
    <Image
      styles={{ root: { display: 'none' } }}
      src={previewSrc ?? undefined}
      preview={{
        open: previewOpen,
        onOpenChange: (open) => !open && setPreview(null, false)
      }}
    />
  )
}

export const previewImage = (src: string | null) => {
  // 组件外调用不能走 Hook，直接取 store 快照
  useBoundStore.getState().setPreview(src, true)
}

export default ImagePreview
