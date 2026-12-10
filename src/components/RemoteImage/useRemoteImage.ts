import { previewFile } from '@/utils/files'
import { useState } from 'react'

const useRemoteImage = () => {
  const [src, setSrc] = useState('')
  const [loading, setLoading] = useState(false)
  const getUrl = async (url: string) => {
    setLoading(true)
    const src = await previewFile(url)
    setSrc(src as string)
    setLoading(false)
  }

  return {
    src,
    loading,
    getUrl
  }
}

export default useRemoteImage
