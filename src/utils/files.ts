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
      exportByBlob(data, params[3])
    }
  } catch (error) {
    window.$message.error('下载文件失败')
  }
}

// 预览文件
export const previewFile = (value: string) => {
  const params = value?.split('/')
  if (params?.length !== 4) {
    window.$message.error('文件路径错误')
    return
  }
  const type = params[3]?.split('.').pop()
  if (!type) {
    window.$message.error('文件类型错误')
    return
  }
  return new Promise((resolve) => {
    FileApi.previewFile({
      dataRegistCode: params[0],
      field: params[1],
      fieldMd5: params[2],
      fileName: params[3]
    })
      .then(({ code, data }) => {
        if (code === 20000 && data) {
          resolve(`data:image/${type};base64,${data}`)
        } else {
          resolve(null)
        }
      })
      .catch(() => {
        resolve(null)
      })
  })
}

// 根据文件流下载
export const exportByBlob = (
  fileStream: Blob,
  fileName: string,
  message: string = '下载成功'
) => {
  const url = URL.createObjectURL(fileStream)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  link.click()
  URL.revokeObjectURL(url)
  window.$message.success(message)
}
