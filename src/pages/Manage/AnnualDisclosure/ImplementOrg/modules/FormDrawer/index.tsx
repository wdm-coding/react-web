import { useEffect, useState } from 'react'
import type { Key } from 'react'
import { App, Button, Drawer, Form, Spin } from 'antd'
import type { RadioChangeEvent } from 'antd'
import { ProForm, ProFormDependency } from '@ant-design/pro-components'
import type { Dayjs } from 'dayjs'
import ImplementOrgApi, {
  type ImplementOrgDisclosure,
  type ImplementOrgSaveParams
} from '@/api/annualDisclosure/implementOrg'
import useAuth from '@/hooks/useAuth'
import BasicInfoSection from './modules/BasicInfoSection'
import PublicDataSection from './modules/PublicDataSection'
import DepartSection from './modules/DepartSection'
import type { BasicPublicRow, DepartRow, FormValues } from './types'
import styles from './index.module.scss'

interface FormDrawerProps {
  open: boolean
  /** 为空表示新增 */
  record: ImplementOrgDisclosure | null
  onClose: () => void
  onSuccess: () => void
}

const formatDate = (value?: string | Dayjs) =>
  !value ? '' : typeof value === 'string' ? value : value.format('YYYY-MM-DD')

const FormDrawer = ({ open, record, onClose, onSuccess }: FormDrawerProps) => {
  const [form] = Form.useForm<FormValues>()
  const { modal } = App.useApp()
  const { isAdmin } = useAuth()
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [editableKeys, setEditableKeys] = useState<Key[]>([])

  // 延迟同步可编辑行 key，避免在 ProTable 渲染阶段更新父组件状态
  const handleEditableKeysChange = (keys: Key[]) => {
    queueMicrotask(() => setEditableKeys(keys))
  }
  const [removedBasic, setRemovedBasic] = useState<BasicPublicRow[]>([])
  const [removedDepart, setRemovedDepart] = useState<DepartRow[]>([])

  // 打开抽屉时加载详情（修改场景）
  useEffect(() => {
    if (!open) return
    let ignore = false
    form.resetFields()
    setEditableKeys([])
    setRemovedBasic([])
    setRemovedDepart([])
    if (!record?.id) {
      form.setFieldValue('disclosureIndicator', '1')
      setLoading(true)
      // 新增加载当前用户机构基础信息，回填名称与统一社会信用代码
      ImplementOrgApi.getBasicInfo({ id: 1 })
        .then((res) => {
          if (ignore || res?.code !== 20000 || !res.data) return
          const values: Partial<FormValues> = {}
          if (res.data.disclosureName) {
            values.disclosureName = res.data.disclosureName
          }
          if (res.data.disclosureCode) {
            values.disclosureCode = res.data.disclosureCode
          }
          form.setFieldsValue(values)
          // 触发已填充字段的校验，同步表单校验状态
          form.validateFields(Object.keys(values)).catch(() => {})
        })
        .catch(() => {
          // 错误提示由响应拦截器统一处理
        })
        .finally(() => {
          if (!ignore) setLoading(false)
        })
      return () => {
        ignore = true
      }
    }
    setLoading(true)
    ImplementOrgApi.getDetail({ id: record.id })
      .then((res) => {
        if (ignore || res?.code !== 20000 || !res.data) return
        const detail = res.data
        const indicator = String(detail.disclosureIndicator ?? '1') as '0' | '1'
        const values: Partial<FormValues> = {
          disclosureName: detail.disclosureName,
          disclosureCode: detail.disclosureCode,
          address: detail.address,
          email: detail.email,
          telephone: detail.telephone,
          disclosureIndicator: indicator
        }
        if (indicator === '1') {
          values.registerStatus =
            detail.registerStatus != null
              ? (String(detail.registerStatus) as '0' | '1')
              : undefined
          values.resourceName = detail.resourceName
          values.confirmNo = detail.confirmNo
          values.grantCodeList = detail.grantCodeList
          values.pricing = detail.pricing
          values.basicPublicList = (detail.basicPublicList ?? []).map(
            (item, index) => ({
              key: item.id || `basic-${index}`,
              id: item.id,
              institutionName: item.institutionName,
              institutionCode: item.institutionCode,
              operationTerm: [
                item.operateBeginDate || '',
                item.operateEndDate || ''
              ],
              isSaved: true
            })
          )
          values.dataMngDepartList = (detail.dataMngDepartList ?? []).map(
            (item, index) => ({
              key: item.id || `depart-${index}`,
              id: item.id,
              unitName: item.unitName,
              contactName: item.contactName,
              contactPhone: item.contactPhone,
              isSaved: true
            })
          )
        }
        form.setFieldsValue(values)
      })
      .catch(() => {
        // 错误提示由响应拦截器统一处理
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })
    return () => {
      ignore = true
    }
  }, [open, record?.id, form])

  // 指标披露切换为否时二次确认并清空披露数据
  const handleIndicatorChange = (event: RadioChangeEvent) => {
    if (event.target.value !== '0') return
    form.setFieldValue('disclosureIndicator', '1')
    modal.confirm({
      title: '温馨提示',
      content:
        '指标披露状态从【是】切换至【否】后，已披露指标数据将被清空，是否继续？',
      onOk: () => {
        form.setFieldsValue({
          disclosureIndicator: '0',
          registerStatus: undefined,
          resourceName: undefined,
          confirmNo: undefined,
          grantCodeList: undefined,
          pricing: undefined,
          basicPublicList: [],
          dataMngDepartList: []
        })
        setEditableKeys([])
        setRemovedBasic([])
        setRemovedDepart([])
      },
      onCancel: () => form.setFieldValue('disclosureIndicator', '1')
    })
  }

  // 关闭抽屉
  const handleClose = () => {
    form.resetFields()
    onClose()
  }

  // 重置表单：恢复初始值并清除校验状态
  const handleReset = () => {
    form.resetFields()
    setEditableKeys([])
    setRemovedBasic([])
    setRemovedDepart([])
  }

  // 提交表单：处理表单数据并调用保存接口
  const handleFinish = async (values: FormValues) => {
    const indicator = Number(values.disclosureIndicator)
    const payload: ImplementOrgSaveParams = {
      ...(record?.id ? { id: record.id } : {}),
      type: 1,
      disclosureName: values.disclosureName?.trim() || '',
      disclosureCode: values.disclosureCode?.trim() || undefined,
      address: values.address?.trim() || '',
      email: values.email?.trim() || '',
      telephone: values.telephone?.trim() || '',
      disclosureIndicator: indicator
    }
    if (indicator === 1) {
      payload.registerStatus = values.registerStatus
      payload.resourceName = values.resourceName?.trim()
      payload.confirmNo =
        values.registerStatus === '1' ? values.confirmNo?.trim() : undefined
      payload.grantCodeList = values.grantCodeList
      payload.pricing = values.pricing?.trim()
      payload.basicPublicList = [
        ...(values.basicPublicList ?? []).map((row) => ({
          ...(row.id ? { id: row.id } : {}),
          deleted: 0,
          institutionName: row.institutionName || '',
          institutionCode: row.institutionCode || '',
          operateBeginDate: formatDate(row.operationTerm?.[0]),
          operateEndDate: formatDate(row.operationTerm?.[1])
        })),
        ...removedBasic.map((row) => ({
          ...(row.id ? { id: row.id } : {}),
          deleted: 1,
          institutionName: row.institutionName || '',
          institutionCode: row.institutionCode || '',
          operateBeginDate: formatDate(row.operationTerm?.[0]),
          operateEndDate: formatDate(row.operationTerm?.[1])
        }))
      ]
      payload.dataMngDepartList = [
        ...(values.dataMngDepartList ?? []).map((row) => ({
          ...(row.id ? { id: row.id } : {}),
          deleted: 0,
          unitName: row.unitName || '',
          contactName: row.contactName || '',
          contactPhone: row.contactPhone || ''
        })),
        ...removedDepart.map((row) => ({
          ...(row.id ? { id: row.id } : {}),
          deleted: 1,
          unitName: row.unitName || '',
          contactName: row.contactName || '',
          contactPhone: row.contactPhone || ''
        }))
      ]
    }
    setSubmitting(true)
    try {
      if (record?.id) {
        await ImplementOrgApi.update(payload)
        window.$message.success('修改成功')
      } else {
        await ImplementOrgApi.save(payload)
        window.$message.success('添加成功')
      }
      handleClose()
      onSuccess()
    } catch {
      // 错误提示由响应拦截器统一处理
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Drawer
      title='信息维护'
      open={open}
      size={1200}
      closable={false}
      mask={{ closable: false }}
      styles={{ body: { paddingBottom: 80 } }}
      onClose={handleClose}
      footer={
        <div className={styles.footer}>
          <Button onClick={handleClose}>关闭</Button>
          <Button onClick={handleReset}>重置</Button>
          <Button
            type='primary'
            loading={submitting}
            onClick={() => form.submit()}
          >
            保存
          </Button>
        </div>
      }
    >
      <Spin spinning={loading}>
        <ProForm<FormValues>
          form={form}
          layout='horizontal'
          labelCol={{ span: 5 }}
          wrapperCol={{ span: 16 }}
          initialValues={{ disclosureIndicator: '1' }}
          submitter={false}
          onFinish={handleFinish}
          dateFormatter={(value) => value.format('YYYY-MM-DD')}
        >
          <BasicInfoSection
            form={form}
            isAdmin={isAdmin}
            onIndicatorChange={handleIndicatorChange}
          />
          <ProFormDependency name={['disclosureIndicator']}>
            {({ disclosureIndicator }) =>
              disclosureIndicator === '1' ? (
                <>
                  <PublicDataSection
                    form={form}
                    recordId={record?.id}
                    editableKeys={editableKeys}
                    onEditableKeysChange={handleEditableKeysChange}
                    onRemoveBasic={(row) =>
                      setRemovedBasic((prev) => [...prev, row])
                    }
                  />
                  <DepartSection
                    form={form}
                    editableKeys={editableKeys}
                    onEditableKeysChange={handleEditableKeysChange}
                    onRemoveDepart={(row) =>
                      setRemovedDepart((prev) => [...prev, row])
                    }
                  />
                </>
              ) : null
            }
          </ProFormDependency>
        </ProForm>
      </Spin>
    </Drawer>
  )
}

export default FormDrawer
