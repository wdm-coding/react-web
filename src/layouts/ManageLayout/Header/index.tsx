import { Badge, Dropdown, Popover, Tag } from 'antd'
import styles from './index.module.scss'
import useModal from '@/hooks/useModal'
import logo from '@/assets/images/portal/user-logo.png'
import { useNavigate } from 'react-router-dom'
import InsSelect from './modules/InsSelect'
import { useRequest } from '@/hooks/useRequest'
import ManageHomeApi from '@/api/manageHome'
import Icon from '@/components/Icon'

const ManageHeader = () => {
  const { platformTitle } = useModal('system')
  const { userInfo, useLogout } = useModal('user')
  const navigate = useNavigate()
  const { data: isExistNotice } = useRequest(ManageHomeApi.existNotice)
  const onDropdownClick = async ({ key }: { key: string }) => {
    switch (key) {
      case 'logout':
        useLogout().then((redirectUrl) => {
          window.$message.success('退出登录成功')
          navigate(redirectUrl)
        })
        break
      default:
        break
    }
  }
  return (
    <div className={styles.manageHeaderWrapper}>
      {/* logo */}
      <div className={styles.logoSpace}>
        <span>{platformTitle}</span>
        <Tag
          color='#108ee9'
          style={{ fontSize: 12, marginLeft: 10, padding: '5px 10px' }}
        >
          用户端
        </Tag>
      </div>
      {/* 右侧用户中心 */}
      <div className={styles.rightSpace}>
        <Badge
          dot={isExistNotice}
          offset={[-2, 0]}
          style={{ cursor: 'pointer' }}
        >
          <Icon
            name='BellOutlined'
            size={20}
            color='#fff'
            onClick={() =>
              navigate(
                `/manage/manageHome?scrollTo=userMessage-${new Date().getTime()}`
              )
            }
          />
        </Badge>
        {userInfo?.insList?.length > 0 && (
          <Popover content={<InsSelect />}>
            <div className={styles.currentIns}>
              <Icon name='SwapOutlined' size={20} color='#fff' />
              当前登记主体：{userInfo?.currentIns?.institutionName}
            </div>
          </Popover>
        )}
        <Dropdown
          menu={{
            items: [{ label: '退出登录', key: 'logout' }],
            onClick: onDropdownClick
          }}
        >
          <div
            className='flex items-center cursor-pointer'
            onClick={() => navigate('/portal')}
          >
            <img
              src={logo}
              alt='logo'
              style={{ width: 30, height: 30, borderRadius: 50 }}
            />
            <span className={styles.userName}>{userInfo?.userName}</span>
          </div>
        </Dropdown>
      </div>
    </div>
  )
}
export default ManageHeader
