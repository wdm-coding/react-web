import styles from './index.module.scss'
import { useEffect, useRef, useState } from 'react'
import PageContainer from '@/layouts/ManageLayout/PageContainer'
import { ProForm, ProFormInstance } from '@ant-design/pro-components'
import { Button, Flex } from 'antd'
import { useRequest } from '@/hooks/useRequest'
import FileApi from '@/api/file'
import SystemApi from '@/api/system'
import Portal from './modules/Portal'
import { extractFormData, submitTransform } from './config'
import RegGuide from './modules/RegGuide'
import Question from './modules/Question'
import RegTempFile from './modules/RegTempFile'
const PageConfig = () => {
  // 监测表单所有文件上传状态
  const [uploadCount, setUploadCount] = useState<number>(0)

  // 表单提交loading状态
  const [submitLoading, setSubmitLoading] = useState(false)

  // 获取已有配置项loading状态
  const [loading, setLoading] = useState(true)

  // 表单实例
  const formRef = useRef<ProFormInstance>(null)

  // 上传文件唯一ID
  const { data: uploadOnlyId } = useRequest(FileApi.getFileUploadOnlyId)

  // 获取已有配置项
  const { data: systemConfig, loading: configLoading } = useRequest(() =>
    SystemApi.getSystemConfig({ pageSize: 999 })
  )
  // 表单分组标题
  const groupTitle = (title: string) => {
    return (
      <div key={title} className={styles.groupTitle}>
        <span style={{ paddingLeft: 10 }}>{title}</span>
      </div>
    )
  }

  // 表单提交回调
  const onFinish = async (values: any) => {
    if (uploadCount !== 0) {
      window.$message.warning('请等待所有文件上传完成')
      return
    }
    // 提交表单数据
    const submitValues = submitTransform(values, uploadOnlyId)
    setSubmitLoading(true)
    const { code, data } = await SystemApi.updateSystemConfig(submitValues)
    setSubmitLoading(false)
    if (code === 20000 && data) {
      window.$message.success('配置成功')
    }
  }

  // 表单数据回显
  useEffect(() => {
    if (systemConfig) {
      extractFormData(systemConfig?.content || [])
        .then((formData) => {
          formRef.current?.setFieldsValue(formData)
        })
        .finally(() => {
          setLoading(false)
        })
    }
  }, [systemConfig])
  return (
    <PageContainer title='配置' loading={loading || configLoading}>
      <div className={styles.configContainer}>
        <ProForm
          layout='horizontal'
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 20 }}
          formRef={formRef}
          onFinish={onFinish}
          onFinishFailed={() => {
            console.log('onFinishFailed', formRef.current?.getFieldsValue())
          }}
          initialValues={{
            doorInstitutionShow: true
          }}
          submitter={false}
        >
          <ProForm.Group title={groupTitle('门户页面设置')}>
            <Portal
              setUploadCount={setUploadCount}
              uploadOnlyId={uploadOnlyId}
            />
          </ProForm.Group>
          <ProForm.Group title={groupTitle('登记指南配置')}>
            <RegGuide
              setUploadCount={setUploadCount}
              uploadOnlyId={uploadOnlyId}
            />
          </ProForm.Group>
          <ProForm.Group title={groupTitle('用户指南管理')}>
            <Question
              setUploadCount={setUploadCount}
              uploadOnlyId={uploadOnlyId}
            />
          </ProForm.Group>
          <ProForm.Group title={groupTitle('登记模板配置')}>
            <RegTempFile
              setUploadCount={setUploadCount}
              uploadOnlyId={uploadOnlyId}
            />
          </ProForm.Group>
        </ProForm>
        <div style={{ height: 40 }}></div>
        <div className={styles.customSubmitter}>
          <Flex justify='flex-end' gap={10}>
            <Button
              type='default'
              onClick={() => formRef.current?.resetFields()}
            >
              重置
            </Button>
            <Button
              loading={submitLoading}
              type='primary'
              onClick={() => {
                formRef.current?.submit()
              }}
            >
              提交
            </Button>
          </Flex>
        </div>
      </div>
    </PageContainer>
  )
}

export default PageConfig
