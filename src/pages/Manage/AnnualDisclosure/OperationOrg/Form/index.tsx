import { useEffect, useState } from 'react'
import type { Key } from 'react'
import { App, Button, Form, Spin } from 'antd'
import type { RadioChangeEvent } from 'antd'
import { ProForm, ProFormDependency } from '@ant-design/pro-components'
import type { Dayjs } from 'dayjs'
import { useNavigate, useSearchParams } from 'react-router-dom'
import PageContainer from '@/layouts/ManageLayout/PageContainer'
import OperationOrgApi, {
  type OperationOrgSaveParams
} from '@/api/annualDisclosure/operationOrg'
import useAuth from '@/hooks/useAuth'
import { PRODUCT_SERVICE_METHOD_MAP } from '../../constants'
import BasicInfoSection from './modules/BasicInfoSection'
import PublicDataSection from './modules/PublicDataSection'
import DepartSection from './modules/DepartSection'
import type { BasicPublicRow, DepartRow, FormValues } from './types'
import styles from './index.module.scss'

/** 运营机构信息管理列表路由 */
const LIST_PATH = '/manage/annualDisclosure/operationOrg'

const formatDate = (value?: string | Dayjs) =>
  !value ? '' : typeof value === 'string' ? value : value.format('YYYY-MM-DD')

/** 运营机构信息维护页（新增 / 修改共用） */
const OperationOrgForm = () => {
  const [form] = Form.useForm<FormValues>()
  const { modal } = App.useApp()
  const { isAdmin } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  /** 为空表示新增 */
  const recordId = searchParams.get('id') ?? undefined
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [editableKeys, setEditableKeys] = useState<Key[]>([])

  // 延迟同步可编辑行 key，避免在 ProTable 渲染阶段更新父组件状态
  const handleEditableKeysChange = (keys: Key[]) => {
    queueMicrotask(() => setEditableKeys(keys))
  }
  const [removedBasic, setRemovedBasic] = useState<BasicPublicRow[]>([])
  const [removedDepart, setRemovedDepart] = useState<DepartRow[]>([])

  // 进入页面时加载数据（新增加载基础信息，修改加载详情）
  useEffect(() => {
    let ignore = false
    form.resetFields()
    setEditableKeys([])
    setRemovedBasic([])
    setRemovedDepart([])
    if (!recordId) {
      form.setFieldValue('disclosureIndicator', '1')
      setLoading(true)
      OperationOrgApi.getBasicInfo({ id: 2 })
        .then((res) => {
          if (ignore || res?.code !== 20000 || !res.data) return
          form.setFieldsValue({
            disclosureName: res.data.disclosureName,
            disclosureCode: res.data.disclosureCode,
            address: res.data.address,
            email: res.data.email,
            telephone: res.data.telephone
          })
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
    OperationOrgApi.getDetail({ id: recordId })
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
          values.productServiceMethodCode =
            detail.productServiceMethodCode || detail.grantCode
          values.productServiceMethod = detail.productServiceMethod
          values.sceneCode = detail.sceneCode
          values.scene = detail.scene
          values.pricing = detail.pricing
          values.basicPublicList = (detail.basicPublicList ?? []).map(
            (item, index) => ({
              key: item.id || `basic-${index}`,
              id: item.id,
              institutionName: item.institutionName,
              registerStatus:
                item.registerStatus != null
                  ? String(item.registerStatus)
                  : undefined,
              dataRegistName: item.dataRegistName,
              confirmNo: item.confirmNo,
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
  }, [recordId, form])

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
          productServiceMethodCode: undefined,
          productServiceMethod: undefined,
          sceneCode: undefined,
          scene: undefined,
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
    const payload: OperationOrgSaveParams = {
      ...(recordId ? { id: recordId } : {}),
      type: 2,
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
      payload.productServiceMethodCode = values.productServiceMethodCode
      payload.productServiceMethod =
        values.productServiceMethodCode === 'OTHER'
          ? values.productServiceMethod?.trim()
          : PRODUCT_SERVICE_METHOD_MAP[values.productServiceMethodCode ?? '']
      payload.sceneCode = values.sceneCode
      payload.scene = values.scene?.trim()
      payload.pricing = values.pricing?.trim()
      // 去重：优先取 values 中存在的 id，过滤 removedBasic 里与 values 重叠的项
      const basicSavedIds = new Set(
        (values.basicPublicList ?? []).map((r) => r.id).filter(Boolean)
      )
      const removedBasicClean = removedBasic.filter(
        (r) => r.id && !basicSavedIds.has(r.id)
      )
      payload.basicPublicList = [
        ...(values.basicPublicList ?? []).map((row) => ({
          ...(row.id ? { id: row.id } : {}),
          deleted: 0,
          institutionName: row.institutionName || '',
          registerStatus: row.registerStatus,
          dataRegistName: row.dataRegistName || '',
          confirmNo: row.confirmNo || '',
          operateBeginDate: formatDate(row.operationTerm?.[0]),
          operateEndDate: formatDate(row.operationTerm?.[1])
        })),
        ...removedBasicClean.map((row) => ({
          ...(row.id ? { id: row.id } : {}),
          deleted: 1,
          institutionName: row.institutionName || '',
          registerStatus: row.registerStatus,
          dataRegistName: row.dataRegistName || '',
          confirmNo: row.confirmNo || '',
          operateBeginDate: formatDate(row.operationTerm?.[0]),
          operateEndDate: formatDate(row.operationTerm?.[1])
        }))
      ]
      const departSavedIds = new Set(
        (values.dataMngDepartList ?? []).map((r) => r.id).filter(Boolean)
      )
      const removedDepartClean = removedDepart.filter(
        (r) => r.id && !departSavedIds.has(r.id)
      )
      payload.dataMngDepartList = [
        ...(values.dataMngDepartList ?? []).map((row) => ({
          ...(row.id ? { id: row.id } : {}),
          deleted: 0,
          unitName: row.unitName || '',
          contactName: row.contactName || '',
          contactPhone: row.contactPhone || ''
        })),
        ...removedDepartClean.map((row) => ({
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
      if (recordId) {
        await OperationOrgApi.update(payload)
        window.$message.success('修改成功')
      } else {
        await OperationOrgApi.save(payload)
        window.$message.success('添加成功')
      }
      form.resetFields()
      // 返回列表页，列表重新挂载后自动刷新数据
      navigate(LIST_PATH)
    } catch {
      // 错误提示由响应拦截器统一处理
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <PageContainer title='信息维护'>
      <div className={styles.pageWrapper}>
        <Spin spinning={loading}>
          <ProForm<FormValues>
            form={form}
            layout='horizontal'
            labelCol={{ span: 5 }}
            wrapperCol={{ span: 16 }}
            initialValues={{ disclosureIndicator: '1' }}
            submitter={false}
            disabled={!isAdmin}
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
                      recordId={recordId}
                      editableKeys={editableKeys}
                      onEditableKeysChange={handleEditableKeysChange}
                      onRemoveBasic={(row) =>
                        setRemovedBasic((prev) => [...prev, row])
                      }
                      isAdmin={isAdmin}
                    />
                    <DepartSection
                      form={form}
                      editableKeys={editableKeys}
                      onEditableKeysChange={handleEditableKeysChange}
                      onRemoveDepart={(row) =>
                        setRemovedDepart((prev) => [...prev, row])
                      }
                      isAdmin={isAdmin}
                    />
                  </>
                ) : null
              }
            </ProFormDependency>
          </ProForm>
        </Spin>
        <div className={styles.footer}>
          {!recordId && (
            <Button disabled={!isAdmin} onClick={handleReset}>
              重置
            </Button>
          )}
          <Button
            type='primary'
            disabled={!isAdmin}
            loading={submitting}
            onClick={() => form.submit()}
          >
            保存
          </Button>
        </div>
      </div>
    </PageContainer>
  )
}

export default OperationOrgForm
