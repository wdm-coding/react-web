import CommonApi from '@/api/common'
import useCustomUpload from '@/hooks/useCustomUpload'
import { useRequest } from '@/hooks/useRequest'
import { ProFormSelect, ProFormUploadButton } from '@ant-design/pro-components'

interface RegTempFileProps {
  setUploadCount: any
  uploadOnlyId: string
}
const RegTempFile: React.FC<RegTempFileProps> = ({
  setUploadCount,
  uploadOnlyId
}) => {
  const { data: topAreaList } = useRequest(CommonApi.getTopArea)
  const columns = [
    {
      label: '数据安全评估报告模板',
      name: 'infoSecurityAssessReport',
      extraText:
        '支持上传doc、docx、pdf格式，文件大小不能超过20M，最多支持上传1个',
      accept: ['.doc', '.docx', '.pdf']
    },
    {
      label: '委托代理协议书模板',
      name: 'entrustedAgentAgree',
      extraText:
        '支持上传doc、docx、pdf格式，文件大小不能超过20M，最多支持上传1个',
      accept: ['.doc', '.docx', '.pdf']
    },
    {
      label: '存证证明文件模板',
      name: 'depositProofDocument',
      extraText:
        '支持上传doc、docx、pdf格式，文件大小不能超过20M，最多支持上传1个',
      accept: ['.doc', '.docx', '.pdf']
    },
    {
      label: '数据目录信息样例数据模板',
      name: 'sampleData',
      extraText:
        '支持上传xlsx、xls、docx、doc、pdf格式，文件大小不能超过20M，最多支持上传1个',
      accept: ['.xlsx', '.xls', '.docx', '.doc', '.pdf']
    },
    {
      label: '数据合规性来源及承诺模板',
      name: 'dataSourceCommitment',
      extraText:
        '支持上传doc、docx、pdf格式，文件大小不能超过20M，最多支持上传1个',
      accept: ['.doc', '.docx', '.pdf']
    },
    {
      label: (
        <div>
          <p>基于2017年政务信息资源目录</p>
          <p>上传数据字段项模板</p>
        </div>
      ),
      name: 'demandFile2017',
      extraText: '支持上传xlsx、xls格式，文件大小不能超过20M，最多支持上传1个',
      accept: ['.xlsx', '.xls']
    },
    {
      label: (
        <div>
          <p>基于2022年政务数据目录</p>
          <p>上传数据字段项模板</p>
        </div>
      ),
      name: 'demandFile2022',
      extraText: '支持上传xlsx、xls格式，文件大小不能超过20M，最多支持上传1个',
      accept: ['.xlsx', '.xls']
    },
    {
      label: (
        <div>
          <p>不基于已有成果填报</p>
          <p>上传数据字段项模板</p>
        </div>
      ),
      name: 'demandFile',
      extraText: '支持上传xlsx、xls格式，文件大小不能超过20M，最多支持上传1个',
      accept: ['.xlsx', '.xls']
    },
    {
      label: '产品和服务详情模板',
      name: 'productAndServiceDetails',
      extraText:
        '支持上传xlsx、xls、docx、doc、pdf格式，文件大小不能超过20M，最多支持上传1个',
      accept: ['.xlsx', '.xls', '.docx', '.doc', '.pdf']
    }
  ]
  return (
    <>
      <ProFormSelect
        label='允许登记区域'
        name='registerAreaAllowed'
        options={topAreaList?.map((item) => ({
          label: item.name,
          value: item.code
        }))}
      />
      {columns.map((item) => (
        <ProFormUploadButton
          key={item.name}
          name={item.name}
          label={item.label}
          title='上传'
          max={1}
          extra={<div style={{ paddingTop: 10 }}>{item.extraText}</div>}
          fieldProps={{
            ...useCustomUpload({
              accept: item.accept,
              maxCount: 1,
              maxSizeMB: 20,
              setUploadCount,
              extraParams: {
                dataRegistCode: uploadOnlyId,
                field: item.name
              }
            })
          }}
        />
      ))}
    </>
  )
}

export default RegTempFile
