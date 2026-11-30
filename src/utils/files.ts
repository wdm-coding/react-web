import FileApi from '@/api/file'
// 下载文件
export const downloadFile = async (value: string) => {
  const params = value?.split('/')
  if (params?.length !== 4) {
    window.$message.error('文件路径错误')
    return
  }
  try {
    const { code, data } = await FileApi.downloadFile({
      dataRegistCode: params[0],
      field: params[1],
      fieldMd5: params[2],
      fileName: params[3]
    })
    if (code === 20000 && data instanceof Blob) {
      // blob转临时链接触发浏览器保存
      const url = URL.createObjectURL(data)
      const link = document.createElement('a')
      link.href = url
      link.download = params[3]
      link.click()
      URL.revokeObjectURL(url)
      window.$message.success('下载文件成功')
    }
  } catch (error) {
    window.$message.error('下载文件失败')
  }
}
