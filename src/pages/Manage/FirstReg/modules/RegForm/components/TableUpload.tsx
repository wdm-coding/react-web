import useCustomUpload from '@/hooks/useCustomUpload'
import { Button, Upload, UploadFile, UploadProps } from 'antd'
import { useState } from 'react'
import { UploadOutlined } from '@ant-design/icons'
import { uploadTransform } from '../config'
interface TableUploadProps {
  uploadOnlyId?: string
  setUploadCount?: any
  fieldName?: string
  value?: any
  onChange?: any
}
const TableUpload: React.FC<TableUploadProps> = ({
  uploadOnlyId,
  setUploadCount,
  fieldName,
  value,
  onChange
}) => {
  const [fileList, setFileList] = useState<UploadFile[]>([])
  const onInnerChange: UploadProps['onChange'] = (info: any) => {
    setFileList(info.fileList)
    const transformValue = uploadTransform(info.fileList)
    console.log('onInnerChange', info.fileList, transformValue)
    onChange?.(transformValue)
  }
  return (
    <div style={{ marginTop: -5 }}>
      <Upload
        {...useCustomUpload({
          maxCount: 1,
          setUploadCount,
          extraParams: {
            dataRegistCode: uploadOnlyId,
            field: fieldName
          }
        })}
        onChange={onInnerChange}
        fileList={fileList}
      >
        {fileList?.length > 0 ? null : (
          <Button icon={<UploadOutlined />}>上传</Button>
        )}
      </Upload>
    </div>
  )
}

export default TableUpload
