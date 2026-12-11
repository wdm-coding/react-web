import {
  ProFormDependency,
  ProFormRadio,
  ProFormUploadButton
} from '@ant-design/pro-components'
import { rules } from '../config'
import { basedDataDirectoryEnum } from '@/pages/Manage/Enum'

import { downloadFile } from '@/utils/files'
import useCustomUpload, { getFileName } from '@/hooks/useCustomUpload'
import { Button } from 'antd'
import { memo } from 'react'
interface DirecDataProps {
  uploadOnlyId?: string
  setUploadCount?: any
  templateFiles?: Record<string, string> | null
}
const DirecData: React.FC<DirecDataProps> = ({
  uploadOnlyId,
  setUploadCount,
  templateFiles = null
}) => {
  return (
    <>
      <ProFormRadio.Group
        name='basedDataDirectory'
        label='是否基于已有成果填报数据目录'
        rules={rules.direcData.basedDataDirectory}
        options={basedDataDirectoryEnum}
      />
      <ProFormDependency name={['basedDataDirectory']}>
        {({ basedDataDirectory }) => (
          <>
            <ProFormUploadButton
              title='上传'
              label='上传数据字段项'
              name='demandFile'
              max={1}
              rules={rules.direcData.demandFile}
              extra={
                <div style={{ paddingTop: 10 }}>
                  支持上传xlsx格式的文件，文件大小不能超过20M，最多支持1个
                  {basedDataDirectory === '1' &&
                    templateFiles?.demandFile2017 && (
                      <Button
                        type='link'
                        onClick={() =>
                          downloadFile(templateFiles?.demandFile2017)
                        }
                        style={{ marginLeft: 16 }}
                      >
                        {getFileName(templateFiles?.demandFile2017)}
                      </Button>
                    )}
                  {basedDataDirectory === '2' &&
                    templateFiles?.demandFile2022 && (
                      <Button
                        type='link'
                        onClick={() =>
                          downloadFile(templateFiles?.demandFile2022)
                        }
                        style={{ marginLeft: 16 }}
                      >
                        {getFileName(templateFiles?.demandFile2022)}
                      </Button>
                    )}
                  {basedDataDirectory === '3' && templateFiles?.demandFile && (
                    <Button
                      type='link'
                      onClick={() => downloadFile(templateFiles?.demandFile)}
                      style={{ marginLeft: 16 }}
                    >
                      {getFileName(templateFiles?.demandFile)}
                    </Button>
                  )}
                </div>
              }
              fieldProps={{
                ...useCustomUpload({
                  maxSizeMB: 20,
                  accept: ['.xlsx'],
                  setUploadCount,
                  extraParams: {
                    dataRegistCode: uploadOnlyId,
                    field: 'demandFile'
                  }
                })
              }}
            />
            <ProFormUploadButton
              title='上传'
              label='样例数据'
              name='sampleData'
              max={1}
              rules={rules.direcData.sampleData}
              extra={
                <div style={{ paddingTop: 10 }}>
                  支持上传xlsx格式的文件，文件大小不能超过50M,最多支持1个
                  {templateFiles?.sampleData && (
                    <Button
                      type='link'
                      onClick={() => downloadFile(templateFiles?.sampleData)}
                      style={{ marginLeft: 16 }}
                    >
                      {getFileName(templateFiles?.sampleData)}
                    </Button>
                  )}
                </div>
              }
              fieldProps={{
                ...useCustomUpload({
                  maxSizeMB: 50,
                  accept: ['.xlsx'],
                  setUploadCount,
                  extraParams: {
                    dataRegistCode: uploadOnlyId,
                    field: 'sampleData'
                  }
                })
              }}
            />
          </>
        )}
      </ProFormDependency>
    </>
  )
}
export default memo(DirecData)
