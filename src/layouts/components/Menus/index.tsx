import styles from './index.module.scss'
import 'simplebar-react/dist/simplebar.min.css'
import { Menu } from 'antd'
import type { MenuProps } from 'antd'
import { useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import SimpleBar from 'simplebar-react'
type MenuItem = Required<MenuProps>['items'][number]
interface MenusProps {
  list: MenuItem[]
  className?: string
  mode?: MenuProps['mode']
}
const Menus = ({ list, className, mode = 'horizontal' }: MenusProps) => {
  const location = useLocation()
  const navigate = useNavigate()
  const items: MenuItem[] = useMemo(() => list, [list])
  const current = useMemo(
    () => location.pathname.split('?').pop() || '/client/home',
    [location.pathname]
  )
  const onClick: MenuProps['onClick'] = (item) => {
    navigate(item.key)
  }
  return mode === 'horizontal' ? (
    <div className={styles.menuContainer}>
      <Menu
        className={className}
        mode={mode}
        items={items}
        onClick={onClick}
        selectedKeys={[current]}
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
          selectedKeys={[current]}
        />
      </div>
    </SimpleBar>
  )
}
export default Menus
