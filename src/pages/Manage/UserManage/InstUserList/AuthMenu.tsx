import { Button, Flex, Modal, Transfer } from 'antd'
import { Key, useEffect, useState } from 'react'
import styles from './index.module.scss'
import useModal from '@/hooks/useModal'
import UserApi from '@/api/user'
const menuOptions = [
  { key: 'Registration', title: '登记申请', disabled: false },
  { key: 'CertificateManage', title: '确认单管理', disabled: false }
]

interface AuthMenuProps {
  userId: string | null
  open: boolean
  setOpen: (v: boolean) => void
}

const AuthMenu = ({ open, setOpen, userId }: AuthMenuProps) => {
  const { userInfo } = useModal('user')
  const [targetKeys, setTargetKeys] = useState<Key[]>([])
  const [selectedKeys, setSelectedKeys] = useState<Key[]>([])
  const fillMenu = async () => {
    if (!userId) {
      window.$message.error('用户ID不存在')
      setOpen(false)
      return
    }
    if (!userInfo?.currentIns?.institutionCode) {
      window.$message.error('机构编码不存在')
      setOpen(false)
      return
    }
    const { code, data } = await UserApi.getMenusPermissions({
      subjectCode: userInfo?.currentIns?.institutionCode || '',
      userId
    })
    if (code === 20000) {
      setTargetKeys(data || [])
    }
  }
  useEffect(() => {
    if (open) {
      fillMenu()
    }
  }, [open])
  const handleConfirm = async () => {
    const { code } = await UserApi.authorizeMenus({
      subjectCode: userInfo?.currentIns?.institutionCode || '',
      menuList: targetKeys,
      userId
    })
    if (code === 20000) {
      window.$message.success('授权成功')
      setOpen(false)
    }
  }
  return (
    <Modal
      title='授权'
      open={open}
      width={580}
      onCancel={() => setOpen(false)}
      afterClose={() => setSelectedKeys([])}
      mask={{ closable: false }}
      footer={
        <Flex justify='end' gap={18}>
          <Button onClick={() => setOpen(false)}>取 消</Button>
          <Button type='primary' onClick={handleConfirm}>
            确 定
          </Button>
        </Flex>
      }
    >
      <div className={styles.authMenuModal}>
        <Transfer
          dataSource={menuOptions}
          titles={['可选权限', '已选权限']}
          targetKeys={targetKeys}
          onChange={(keys) => setTargetKeys(keys)}
          render={(item) => item.title}
          showSelectAll={false}
          selectedKeys={selectedKeys}
          onSelectChange={(sourceSelectedKeys, targetSelectedKeys) => {
            setSelectedKeys([...sourceSelectedKeys, ...targetSelectedKeys])
          }}
          locale={{
            itemsUnit: '项',
            itemUnit: '项',
            notFoundContent: '暂无数据',
            searchPlaceholder: '请输入搜索内容'
          }}
        />
      </div>
    </Modal>
  )
}

export default AuthMenu
