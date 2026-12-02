import PageContainer from '@/layouts/ManageLayout/PageContainer'
import styles from './index.module.scss'
import { useNavigate, useParams } from 'react-router-dom'
import approvalManageApi from '@/api/approvalManage'
import { useRequest } from '@/hooks/useRequest'
import { Button, Card, Flex } from 'antd'
import {
  ProForm,
  ProFormInstance,
  ProFormRadio,
  ProFormTextArea
} from '@ant-design/pro-components'
import { useRef } from 'react'
import DetailCard, { ColumnItem } from '@/components/DetailCard'

const ApprovalDetail = () => {
  // 从路由参数中获取审批详情ID
  const { detailId } = useParams()
  const navigate = useNavigate()
  const formRef = useRef<ProFormInstance | undefined>(undefined)
  // 获取审批详情
  const { data: detail } = useRequest(
    () =>
      approvalManageApi.getJoinDetail({
        entityApplyForId: detailId
      }),
    {
      ready: detailId !== undefined
    }
  )
  const columns: ColumnItem[] = [
    {
      key: 'userName',
      label: '申请人',
      content: detail?.regApproTypeLabel || '-'
    },
    {
      key: 'account',
      label: '申请账号',
      content: detail?.regApproTypeLabel || '-'
    },
    {
      key: 'telephone',
      label: '联系电话',
      content: detail?.telephone || '-'
    },
    {
      key: 'idTypeName',
      label: '证件类型',
      content: detail?.idTypeName || '-'
    },
    {
      key: 'idNumber',
      label: '证件号码',
      content: detail?.idNumber || '-'
    },
    {
      key: 'applyForTime',
      label: '申请时间',
      content: detail?.applyForTime || '-'
    },
    {
      key: 'effectiveTime',
      label: '证件有效期',
      content: detail?.effectiveTime || '-'
    }
  ]
  const onFinish = async (values: any) => {
    console.log('审批提交', values)
  }
  return (
    <PageContainer title='审批详情'>
      <div className={styles.approvalDetailWrapper}>
        <DetailCard
          title='申请信息'
          detailData={{ ...detail, idTypeName: '身份证' }}
          columns={columns}
        />
        {detail?.state === 0 && (
          <Card title={<div className='detailCardTitle'>审批处理</div>}>
            <ProForm
              className={styles.sectionBody}
              layout='horizontal'
              labelCol={{ span: 3 }}
              wrapperCol={{ span: 21 }}
              formRef={formRef}
              submitter={false}
              initialValues={{ approvalResult: 'pass' }}
              onFinish={onFinish}
            >
              <ProFormRadio.Group
                name='approvalResult'
                label='审批结果'
                options={[
                  { label: '通过', value: 'pass' },
                  { label: '驳回', value: 'reject' }
                ]}
                rules={[{ required: true, message: '请选择审批结果' }]}
              />
              <ProFormTextArea
                name='approvalOpinion'
                label='审批意见'
                placeholder='请输入审批意见'
                rules={[{ required: true, message: '请输入审批意见' }]}
                fieldProps={{ maxLength: 500, showCount: true, rows: 4 }}
              />
              <Flex justify='end' gap={12}>
                <Button onClick={() => navigate(-1)}>返回</Button>
                <Button
                  type='primary'
                  onClick={() => formRef.current?.submit()}
                >
                  提交审批
                </Button>
              </Flex>
            </ProForm>
          </Card>
        )}
      </div>
    </PageContainer>
  )
}
export default ApprovalDetail
