import { Badge } from 'antd'

interface Props {
  label: string
  count?: number
  dot?: boolean
}
const MenuLabel = ({ label, count, dot }: Props) => {
  return (
    <div>
      <Badge
        dot={dot}
        count={count}
        offset={dot ? [4, 0] : [15, 0]}
        size='small'
      >
        {label}
      </Badge>
    </div>
  )
}

export default MenuLabel
