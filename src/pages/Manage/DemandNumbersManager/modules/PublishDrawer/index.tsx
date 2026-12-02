import { useEffect, useMemo, useState } from 'react'
import {
  Button,
  Cascader,
  Descriptions,
  Drawer,
  Form,
  Input,
  Modal,
  Select,
  type DescriptionsProps
} from 'antd'
import { CheckOutlined } from '@ant-design/icons'
import DemandNumbersApi, {
  type DemandCreateParams,
  type DemandManagerItem,
  type IndustryItem,
  type OrganizationItem
} from '@/api/portal/demandNumbers'
import type { PortalAreaItem } from '@/api/portal/common'
import { DEMAND_DATA_TYPE_MAP, DEMAND_DATA_TYPE_OPTIONS } from '@/dict'
import useModal from '@/hooks/useModal'
import styles from './index.module.scss'

interface DemandFormValues {
  usingUnitName: string
  organizationId: string
  demandName: string
  dataType: string
  industryId: string
  regionCode: string[]
  contactPerson: string
  contactPhone: string
  description: string
}

interface PublishDrawerProps {
  open: boolean
  industryList: IndustryItem[]
  onClose: () => void
  /** 发布成功后刷新列表 */
  onSuccess: () => void
}

const PublishDrawer = ({
  open,
  industryList,
  onClose,
  onSuccess
}: PublishDrawerProps) => {
  const [form] = Form.useForm<DemandFormValues>()
  const { userInfo } = useModal('user')
  const [organizationList, setOrganizationList] = useState<OrganizationItem[]>(
    []
  )
  const [areaList, setAreaList] = useState<PortalAreaItem[]>([])
  const [submitting, setSubmitting] = useState(false)
  const [successOpen, setSuccessOpen] = useState(false)
  const [result, setResult] = useState<DemandManagerItem | null>(null)

  const usingUnitName = userInfo?.currentIns?.institutionName

  // 登记机构、区域范围下拉数据
  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const [orgRes, areaRes] = await Promise.all([
          DemandNumbersApi.getOrganizationList({
            sortDirection: 'ASC',
            sortField: 'createdTime'
          }),
          DemandNumbersApi.getAreaList()
        ])
        if (orgRes?.code === 20000)
          setOrganizationList(orgRes.data?.content ?? [])
        if (areaRes?.code === 20000) setAreaList(areaRes.data ?? [])
      } catch {
        // 错误提示由响应拦截器统一处理
      }
    }
    fetchOptions()
  }, [])

  // 打开抽屉时同步当前登记主体名称
  useEffect(() => {
    if (open) form.setFieldValue('usingUnitName', usingUnitName)
  }, [open, usingUnitName, form])

  const handleClose = () => {
    form.resetFields()
    onClose()
  }

  const handleSubmit = async () => {
    let values: DemandFormValues
    try {
      values = await form.validateFields()
    } catch {
      return
    }
    const params: DemandCreateParams = {
      ...values,
      regionCode: (values.regionCode ?? []).join(',')
    }
    setSubmitting(true)
    try {
      const res = await DemandNumbersApi.createDemand(params)
      if (res?.code === 20000) {
        setResult(res.data ?? (params as DemandManagerItem))
        form.resetFields()
        onClose()
        setSuccessOpen(true)
        onSuccess()
      }
    } catch {
      // 错误提示由响应拦截器统一处理
    } finally {
      setSubmitting(false)
    }
  }

  const resultItems = useMemo<DescriptionsProps['items']>(() => {
    const feedbackStatus =
      result?.feedbackStatus === 'UN_FEEDBACK'
        ? '待反馈'
        : result?.feedbackStatus === 'FEEDBACK_ED'
          ? '已反馈'
          : '-'
    return [
      { key: 'demandNo', label: '需求编号', children: result?.demandNo || '-' },
      {
        key: 'demandName',
        label: '需求名称',
        children: result?.demandName || '-'
      },
      {
        key: 'organizationName',
        label: '登记机构',
        children: result?.organizationName || '-'
      },
      {
        key: 'usingUnitName',
        label: '用数单位名称',
        children: result?.usingUnitName || '-'
      },
      {
        key: 'dataType',
        label: '数据类型',
        children:
          (result?.dataType && DEMAND_DATA_TYPE_MAP[result.dataType]) || '-'
      },
      {
        key: 'industryName',
        label: '行业分类',
        children: result?.industryName || '-'
      },
      {
        key: 'regionName',
        label: '区域范围',
        children: result?.regionName || '-'
      },
      {
        key: 'description',
        label: '需求描述',
        children: result?.description || '-'
      },
      {
        key: 'contactPerson',
        label: '联系人',
        children: result?.contactPerson || '-'
      },
      {
        key: 'contactPhone',
        label: '联系电话',
        children: result?.contactPhone || '-'
      },
      { key: 'feedbackStatus', label: '反馈状态', children: feedbackStatus }
    ]
  }, [result])

  return (
    <>
      <Drawer
        title='用数需求发布'
        open={open}
        width={620}
        closable={false}
        mask={{ closable: false }}
        styles={{ body: { paddingBottom: 80 } }}
        onClose={handleClose}
        footer={
          <div className={styles.footer}>
            <Button onClick={handleClose}>取消</Button>
            <Button type='primary' loading={submitting} onClick={handleSubmit}>
              发布需求
            </Button>
          </div>
        }
      >
        <Form
          form={form}
          labelCol={{ span: 6 }}
          layout='horizontal'
          initialValues={{ usingUnitName }}
        >
          <Form.Item
            label='用数单位名称'
            name='usingUnitName'
            rules={[{ required: true, message: '请输入用数单位名称' }]}
          >
            <Input placeholder='请输入用数单位名称' disabled />
          </Form.Item>
          <Form.Item
            label='登记机构'
            name='organizationId'
            rules={[{ required: true, message: '请选择登记机构' }]}
          >
            <Select
              placeholder='请选择登记机构'
              options={organizationList.map((item) => ({
                label: item.organizationName,
                value: item.organizationId
              }))}
            />
          </Form.Item>
          <Form.Item
            label='需求名称'
            name='demandName'
            rules={[
              { required: true, message: '请输入需求名称' },
              { max: 128, message: '需求名称不能超过128个字符' }
            ]}
          >
            <Input placeholder='请输入需求名称' />
          </Form.Item>
          <Form.Item
            label='数据类型'
            name='dataType'
            rules={[{ required: true, message: '请选择数据类型' }]}
          >
            <Select
              placeholder='请选择数据类型'
              options={DEMAND_DATA_TYPE_OPTIONS}
            />
          </Form.Item>
          <Form.Item
            label='行业分类'
            name='industryId'
            rules={[{ required: true, message: '请选择行业分类' }]}
          >
            <Select
              placeholder='请选择行业分类'
              options={industryList.map((item) => ({
                label: item.name,
                value: item.industryId
              }))}
            />
          </Form.Item>
          <Form.Item
            label='区域范围'
            name='regionCode'
            rules={[{ required: true, message: '请选择区域范围' }]}
          >
            <Cascader
              placeholder='请选择区域范围'
              options={areaList}
              fieldNames={{
                label: 'name',
                value: 'code',
                children: 'children'
              }}
            />
          </Form.Item>
          <Form.Item
            label='联系人'
            name='contactPerson'
            rules={[
              { required: true, message: '请输入联系人' },
              { max: 128, message: '联系人不能超过128个字符' }
            ]}
          >
            <Input placeholder='请输入联系人' />
          </Form.Item>
          <Form.Item
            label='联系电话'
            name='contactPhone'
            rules={[
              { required: true, message: '请输入联系电话' },
              { max: 128, message: '联系电话不能超过128个字符' }
            ]}
          >
            <Input placeholder='请输入联系电话' />
          </Form.Item>
          <Form.Item
            label='需求描述'
            name='description'
            rules={[
              { required: true, message: '请输入需求描述' },
              { max: 2048, message: '需求描述不能超过2048个字符' }
            ]}
          >
            <Input.TextArea placeholder='请输入需求描述' rows={4} />
          </Form.Item>
        </Form>
      </Drawer>

      <Modal
        title='用数需求发布'
        open={successOpen}
        footer={null}
        onCancel={() => setSuccessOpen(false)}
      >
        <div className={styles.success}>
          <div className={styles.successIcon}>
            <CheckOutlined />
          </div>
          <div className={styles.successText}>
            用数需求已发送到相应登记机构！
          </div>
        </div>
        <Descriptions bordered column={1} size='small' items={resultItems} />
      </Modal>
    </>
  )
}

export default PublishDrawer
