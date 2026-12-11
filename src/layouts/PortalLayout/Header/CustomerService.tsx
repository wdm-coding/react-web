import { Button, Modal } from 'antd'
import Field from '@/components/Field'

interface CustomerServiceProps {
  open: boolean
  onClose: () => void
}
const CustomerService = ({ open, onClose }: CustomerServiceProps) => {
  return (
    <Modal
      open={open}
      onCancel={onClose}
      width={500}
      closeIcon={null}
      styles={{
        header: {
          display: 'none'
        },
        body: { padding: 0 },
        footer: {
          padding: '0',
          marginTop: 20,
          borderTop: '1px solid #f0f0f0',
          textAlign: 'center'
        }
      }}
      footer={
        <Button
          onClick={onClose}
          type='primary'
          style={{ width: '100%', backgroundColor: '#0644a2', color: '#fff' }}
        >
          关闭
        </Button>
      }
    >
      <div style={{ color: '#000', fontSize: 16, lineHeight: 1.8 }}>
        <span style={{ color: '#0644a2', fontWeight: 600, fontSize: 18 }}>
          联系客服
        </span>
        <Field label='联系人:' value='骈澍晨' />
        <Field label='联系电话:' value='136-0203-1856' />
        <Field label='联系邮箱:' value='周一至周五 9:00-12:00 14:30-18:00' />
      </div>
    </Modal>
  )
}

export default CustomerService
