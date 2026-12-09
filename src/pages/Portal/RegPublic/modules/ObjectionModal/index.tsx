import { useEffect, useState } from 'react'
import { Button, Form, Input, Modal, Upload } from 'antd'
import type { UploadFile, UploadProps } from 'antd'
import { UploadOutlined } from '@ant-design/icons'
import dayjs from 'dayjs'
import { DATA_REGIST_TYPE_MAP } from '@/dict'
import RegPublicApi, {
  type FileUploadResult,
  type RegPublicItem
} from '@/api/portal/regPublic'
import styles from './index.module.scss'

const MAX_FILE_SIZE = 10 * 1024 * 1024
const MAX_FILE_COUNT = 5

/** 异议申诉表单值 */
export interface ObjectionFormValues {
  reason: string
  applyMaterial: UploadFile[]
}

interface Props {
  open: boolean
  record: RegPublicItem | null
  onCancel: () => void
  /** 返回 true 表示提交成功，弹窗关闭并重置表单 */
  onSubmit: (values: ObjectionFormValues) => Promise<boolean>
}

const formatDate = (value?: string) =>
  value ? dayjs(value).format('YYYY-MM-DD') : '-'

/** 异议申诉弹窗 */
const ObjectionModal = ({ open, record, onCancel, onSubmit }: Props) => {
  const [form] = Form.useForm<ObjectionFormValues>()
  const [submitting, setSubmitting] = useState(false)
  const applyMaterial = Form.useWatch('applyMaterial', form) ?? []
  const uploading = applyMaterial.some((file) => file.status === 'uploading')

  useEffect(() => {
    if (open) form.resetFields()
  }, [open, form])

  const beforeUpload: UploadProps['beforeUpload'] = (file) => {
    if (file.size === 0) {
      window.$message.error('不能上传空文件')
      return Upload.LIST_IGNORE
    }
    if (file.size > MAX_FILE_SIZE) {
      window.$message.error('单个文件大小不能超过10MB')
      return Upload.LIST_IGNORE
    }
    return true
  }

  // 自定义上传以对接材料接口，并向 Upload 回传真实进度与结果状态
  const customRequest: UploadProps['customRequest'] = async ({
    file,
    onProgress,
    onSuccess,
    onError
  }) => {
    try {
      const res = await RegPublicApi.uploadObjectionMaterial(
        file as File,
        (event) => {
          const total = event.total ?? (file as File).size
          onProgress?.({
            percent: total > 0 ? Math.min((event.loaded / total) * 100, 100) : 0
          })
        }
      )
      if (res?.code === 20000 && res.data?.resultUrl) {
        onSuccess?.(res.data)
      } else {
        window.$message.error(res?.msg || '材料上传失败，请重新上传')
        onError?.(new Error(res?.msg || '材料上传失败'))
      }
    } catch (error) {
      // 网络错误提示由响应拦截器统一处理，Upload 同步展示失败状态
      onError?.(error as Error)
    }
  }

  const handleOk = async () => {
    let values: ObjectionFormValues
    try {
      values = await form.validateFields()
    } catch {
      return
    }
    const files = values.applyMaterial ?? []
    if (files.some((file) => file.status === 'uploading')) {
      window.$message.warning('材料正在上传，请等待上传完成')
      return
    }
    const hasInvalidFile = files.some(
      (file) =>
        file.status === 'error' ||
        !(file.response as FileUploadResult | undefined)?.resultUrl
    )
    if (hasInvalidFile) {
      window.$message.error('存在未上传成功的材料，请重新上传后再提交')
      return
    }
    setSubmitting(true)
    try {
      const success = await onSubmit(values)
      if (success) form.resetFields()
    } catch {
      // 错误提示由响应拦截器统一处理
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Modal
      open={open}
      title='异议申诉'
      width={800}
      okText='提交'
      cancelText='取消'
      confirmLoading={submitting}
      okButtonProps={{ danger: true, disabled: uploading }}
      cancelButtonProps={{ disabled: submitting }}
      maskClosable={!submitting}
      closable={!submitting}
      onOk={handleOk}
      onCancel={onCancel}
    >
      <div className={styles.info}>
        <div className={styles.infoItem}>
          <span className={styles.label}>登记数据名称：</span>
          <span className={styles.value}>{record?.dataRegistName || '-'}</span>
        </div>
        <div className={styles.infoItem}>
          <span className={styles.label}>登记数据类型：</span>
          <span className={styles.value}>
            {DATA_REGIST_TYPE_MAP[record?.dataRegistType ?? ''] ?? '-'}
          </span>
        </div>
        <div className={styles.infoItem}>
          <span className={styles.label}>数据登记编码：</span>
          <span className={styles.value}>{record?.dataRegistId || '-'}</span>
        </div>
        <div className={styles.infoItem}>
          <span className={styles.label}>公示日期：</span>
          <span className={styles.value}>
            {formatDate(record?.startDate)} ~ {formatDate(record?.endDate)}
          </span>
        </div>
      </div>

      <Form form={form} className={styles.form} layout='vertical'>
        <Form.Item
          label='异议申诉理由'
          name='reason'
          rules={[
            { required: true, whitespace: true, message: '请输入异议申诉理由' }
          ]}
        >
          <Input.TextArea
            placeholder='请输入'
            maxLength={1024}
            showCount
            autoSize={{ minRows: 5, maxRows: 8 }}
          />
        </Form.Item>
        <Form.Item
          label='异议申诉材料'
          name='applyMaterial'
          required
          valuePropName='fileList'
          getValueFromEvent={(event) => event.fileList}
          extra={`仅支持上传不超过${MAX_FILE_COUNT}个10MB以内的文件`}
          rules={[
            {
              validator: (_, value: UploadFile[] = []) =>
                value.length > 0
                  ? Promise.resolve()
                  : Promise.reject(new Error('请上传异议申诉材料'))
            }
          ]}
        >
          <Upload
            multiple
            maxCount={MAX_FILE_COUNT}
            beforeUpload={beforeUpload}
            customRequest={customRequest}
          >
            <Button icon={<UploadOutlined />}>单击上传</Button>
          </Upload>
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default ObjectionModal
