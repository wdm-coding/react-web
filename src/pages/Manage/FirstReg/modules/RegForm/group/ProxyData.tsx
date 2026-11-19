import {
  ProFormDateRangePicker,
  ProFormDependency,
  ProFormRadio,
  ProFormText,
  ProFormUploadButton
} from '@ant-design/pro-components'
import {
  Enum,
  uploadTransform,
  tooltips,
  rules,
  dateRangeFormat
} from '../config'
import useCustomUpload from '@/hooks/useCustomUpload'

interface ProxyDataProps {
  uploadOnlyId?: string
  setUploadCount?: any
}
const ProxyData: React.FC<ProxyDataProps> = ({
  uploadOnlyId,
  setUploadCount
}) => {
  return (
    <>
      <ProFormRadio.Group
        name='entrustedAgent'
        label='是否委托代理登记'
        tooltip={tooltips.entrustedAgent}
        initialValue='1'
        rules={rules.proxyData.entrustedAgent}
        options={Enum.whetherEnum}
      />
      <ProFormDependency name={['entrustedAgent']}>
        {({ entrustedAgent }) =>
          entrustedAgent === '1' ? (
            <>
              <ProFormText
                name='entrustedAgentName'
                label='委托登记主体名称'
                tooltip={tooltips.entrustedAgentName}
                rules={rules.proxyData.entrustedAgentName}
                fieldProps={{
                  maxLength: 150,
                  showCount: true
                }}
              />
              <ProFormText
                name='entrustedAgentCode'
                label='委托登记主体代码'
                tooltip={tooltips.entrustedAgentCode}
                rules={rules.proxyData.entrustedAgentCode}
                fieldProps={{
                  maxLength: 64,
                  showCount: true
                }}
              />
              <ProFormDateRangePicker
                name='entrustedAgentTime'
                label='委托代理时间'
                tooltip={tooltips.entrustedAgentTime}
                rules={rules.proxyData.entrustedAgentTime}
                normalize={dateRangeFormat}
              />
              <ProFormUploadButton
                title='上传'
                label='委托代理协议书'
                name='entrustedAgentAgree'
                max={1}
                tooltip={tooltips.entrustedAgentAgree}
                rules={rules.proxyData.entrustedAgentAgree}
                transform={uploadTransform}
                extra={
                  <div style={{ paddingTop: 10 }}>
                    支持上传jpg、png、pdf、jpeg格式的文件，每个文件大小不能超过20M，最多支持1个
                    <a style={{ marginLeft: 16 }}>登记代理委托书.docx</a>
                  </div>
                }
                fieldProps={{
                  ...useCustomUpload({
                    maxSizeMB: 20,
                    accept: ['.jpg', '.png', '.pdf', '.jpeg'],
                    setUploadCount,
                    extraParams: {
                      dataRegistCode: uploadOnlyId,
                      field: 'entrustedAgentAgree'
                    }
                  })
                }}
              />
            </>
          ) : null
        }
      </ProFormDependency>
    </>
  )
}
export default ProxyData
