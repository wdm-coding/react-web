import styles from './index.module.scss'
import 'simplebar-react/dist/simplebar.min.css'
import { Menu } from 'antd'
import type { MenuProps } from 'antd'
import { useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import SimpleBar from 'simplebar-react'
import useModal from '@/hooks/useModal'
type MenuItem = Required<MenuProps>['items'][number]
interface MenusProps {
  list: MenuItem[]
  className?: string
  mode?: MenuProps['mode']
}
const Menus = ({ list, className, mode = 'horizontal' }: MenusProps) => {
  const location = useLocation()
  const navigate = useNavigate()
  const { menuCurrentKey, setMenuCurrentKey, menuOpenKeys, setMenuOpenKeys } =
    useModal('global')
  const items: MenuItem[] = useMemo(() => list, [list])
  const onClick: MenuProps['onClick'] = (item) => {
    setMenuCurrentKey(item.key)
    navigate(item.key)
  }
  return mode === 'horizontal' ? (
    <div className={styles.menuContainer}>
      <Menu
        className={className}
        mode={mode}
        items={items}
        onClick={onClick}
        selectedKeys={
          menuCurrentKey
            ? [menuCurrentKey]
            : [location.pathname.split('?').pop() || '/client/home']
        }
      />
    </div>
  ) : (
    <SimpleBar style={{ maxHeight: 'calc(100vh - 152px)' }}>
      <div className={styles.menuContainer}>
        <Menu
          className={className}
          mode={mode}
          items={items}
          onClick={onClick}
          selectedKeys={
            menuCurrentKey
              ? [menuCurrentKey]
              : [location.pathname.split('?').pop() || '/client/home']
          }
          openKeys={menuOpenKeys}
          onOpenChange={setMenuOpenKeys}
        />
      </div>
    </SimpleBar>
  )
}
export default Menus
