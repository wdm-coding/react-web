import styles from './index.module.scss'
import { useRef, useState } from 'react'
import PageContainer from '@/layouts/ManageLayout/PageContainer'
import {
  ProForm,
  ProFormInstance,
  ProFormText
} from '@ant-design/pro-components'
import { Button, Flex, Spin } from 'antd'
const PortalConfig = () => {
  const [loading, setLoading] = useState(false)
  const formRef = useRef<ProFormInstance>(null)
  // 表单分组标题
  const groupTitle = (title: string) => {
    return (
      <div key={title} className={styles.groupTitle}>
        <span style={{ paddingLeft: 10 }}>{title}</span>
      </div>
    )
  }
  const onFinish = (values: any) => {
    console.log('onFinish', values)
  }
  return (
    <PageContainer title='配置'>
      <Spin spinning={loading}>
        <div className={styles.configContainer}>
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
            initialValues={{}}
            submitter={false}
          >
            <ProForm.Group title={groupTitle('门户页面设置')}>
              <ProFormText label='平台标题' name='portalTitle' />
            </ProForm.Group>
            <ProForm.Group title={groupTitle('登记指南配置')}>
              <ProFormText label='登记指南内容' name='regContent' />
            </ProForm.Group>
            <ProForm.Group title={groupTitle('用户指南管理')}>
              <ProFormText label='用户指南内容' name='userContent' />
            </ProForm.Group>
            <ProForm.Group title={groupTitle('登记设置')}>
              <ProFormText label='登记设置内容' name='settingContent' />
            </ProForm.Group>
            <ProForm.Group title={groupTitle('页脚设置')}>
              <ProFormText label='页脚设置内容' name='footerSettingContent' />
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
      </Spin>
    </PageContainer>
  )
}

export default PortalConfig
