import styles from './index.module.scss'
import { ProForm, ProFormInstance } from '@ant-design/pro-components'
import BaseData from './group/BaseData'
import ProxyData from './group/ProxyData'
import StorageData from './group/StorageData'
import SceneData from './group/SceneData'
import OpenData from './group/OpenData'
import ShareData from './group/ShareData'
import DirecData from './group/DirecData'
import DataSource from './group/DataSource'
import { useEffect, useMemo, useRef, useState } from 'react'
import FileApi from '@/api/file'
import regApplyApi from '@/api/regApply'
import { useRequest } from '@/hooks/useRequest'
import { Button, Flex } from 'antd'
import { submitTransform, templateFileExtract } from './config'
import { useLocation } from 'react-router-dom'
import { getFullFieldParams } from './utils/index'
const RegForm = () => {
  const location = useLocation()
  const { dataRegistId } = location?.state || {}
  const formRef = useRef<ProFormInstance>(null)
  const { data: uploadOnlyId } = useRequest(FileApi.getFileUploadOnlyId)
  const { data: templateFiles } = useRequest(() =>
    FileApi.getTemplateFiles({ pageSize: 999 })
  )
  const templateFileRecord = useMemo(
    () => templateFileExtract(templateFiles?.content || []),
    [templateFiles]
  )
  const [uploadCount, setUploadCount] = useState<number>(0)
  const groupTitle = (title: string) => {
    return (
      <div key={title} className={styles.groupTitle}>
        <span style={{ paddingLeft: 10 }}>{title}</span>
      </div>
    )
  }
  // 提交表单
  const onFinish = async (values: any) => {
    if (uploadCount !== 0) {
      window.$message.warning('请等待文件上传完成')
      return
    }
    const afterValues = await submitTransform(values)
    console.log('onFinish', afterValues)
  }
  // 保存草稿
  const onSaveDraft = async () => {
    console.log('templateFiles', templateFiles)
    const afterValues = submitTransform(formRef.current?.getFieldsValue())
    console.log('onSaveDraft', afterValues)
  }
  // 表单回填
  const fillForm = async () => {
    const { code, data } = await regApplyApi.getRegApplyDetail({
      dataRegistId
    })
    console.log('data', code)
    if (code === 20000) {
      setTimeout(() => {
        formRef.current?.setFieldsValue(getFullFieldParams(data))
      }, 1000)
    }
  }
  useEffect(() => {
    fillForm()
  }, [dataRegistId])
  return (
    <div className={styles.regFormContainer}>
      <ProForm
        style={{ padding: 20 }}
        layout='horizontal'
        labelCol={{ span: 4 }}
        wrapperCol={{ span: 20 }}
        formRef={formRef}
        onFinish={onFinish}
        onFinishFailed={() => {
          console.log('onFinishFailed', formRef.current?.getFieldsValue())
        }}
        initialValues={{
          dataRegistType: '1',
          authOperationStatus: '1',
          dataType: '1',
          dataProductAndServicesType: '1',
          authResourceDevelop: '1',
          productUsage: '1'
        }}
        submitter={false}
      >
        <ProForm.Group title={groupTitle('数据基本信息')}>
          <BaseData
            uploadOnlyId={uploadOnlyId}
            setUploadCount={setUploadCount}
            templateFiles={{
              productAndServiceDetails:
                templateFileRecord?.productAndServiceDetails,
              infoSecurityAssessReport:
                templateFileRecord?.infoSecurityAssessReport
            }}
          />
        </ProForm.Group>
        <ProForm.Group title={groupTitle('委托代理信息')}>
          <ProxyData
            uploadOnlyId={uploadOnlyId}
            setUploadCount={setUploadCount}
            templateFiles={{
              entrustedAgentAgree: templateFileRecord?.entrustedAgentAgree
            }}
          />
        </ProForm.Group>
        <ProForm.Group title={groupTitle('数据存储信息')}>
          <StorageData
            uploadOnlyId={uploadOnlyId}
            setUploadCount={setUploadCount}
            templateFiles={{
              depositProofDocument: templateFileRecord?.depositProofDocument
            }}
          />
        </ProForm.Group>
        <ProForm.Group title={groupTitle('数据场景说明')}>
          <SceneData />
        </ProForm.Group>
        <ProForm.Group title={groupTitle('数据共享开放信息')}>
          <OpenData />
        </ProForm.Group>
        <ProForm.Group title={groupTitle('共有数据信息')}>
          <ShareData
            uploadOnlyId={uploadOnlyId}
            setUploadCount={setUploadCount}
          />
        </ProForm.Group>
        <ProForm.Group title={groupTitle('数据目录信息')}>
          <DirecData
            uploadOnlyId={uploadOnlyId}
            setUploadCount={setUploadCount}
            templateFiles={{
              demandFile2017: templateFileRecord?.demandFile2017,
              demandFile2022: templateFileRecord?.demandFile2022,
              demandFile: templateFileRecord?.demandFile,
              sampleData: templateFileRecord?.sampleData
            }}
          />
        </ProForm.Group>
        <ProForm.Group title={groupTitle('数据合规性来源及承诺')}>
          <DataSource
            uploadOnlyId={uploadOnlyId}
            setUploadCount={setUploadCount}
            templateFiles={{
              dataSourceCommitment: templateFileRecord?.dataSourceCommitment
            }}
          />
        </ProForm.Group>
      </ProForm>
      <div style={{ height: 40 }}></div>
      <div className={styles.customSubmitter}>
        <Flex justify='flex-end' gap={10}>
          <Button type='default' onClick={() => formRef.current?.resetFields()}>
            重置
          </Button>
          <Button type='primary' onClick={() => formRef.current?.submit()}>
            提交
          </Button>
          <Button type='default' onClick={onSaveDraft}>
            保存
          </Button>
        </Flex>
      </div>
    </div>
  )
}

export default RegForm
