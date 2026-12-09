import { Badge } from 'antd'

interface Props {
  label: string
  count?: number
  dot?: boolean
}
const MenuLabel = ({ label, count, dot }: Props) => {
  return (
    <Badge dot={dot} count={count} offset={dot ? [4, 0] : [15, 0]} size='small'>
      {label}
    </Badge>
  )
}

export default MenuLabel
