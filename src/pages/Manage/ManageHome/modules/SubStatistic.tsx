import { Statistic } from 'antd'
import styles from '../index.module.scss'
const SubStatistic = ({
  accountInfo
}: {
  accountInfo: Record<string, number>
}) => {
  const items = [
    {
      label: '用户数',
      key: 'userCount',
      color: '#1471ff'
    },
    {
      label: '登记申请',
      key: 'applyForCount',
      color: '#F7A500'
    },
    {
      label: '登记公示',
      key: 'publicityCount',
      color: '#F54747'
    },
    {
      label: '登记成功',
      key: 'successCount',
      color: '#33C358'
    }
  ]
  return (
    <div className={styles.subjectStatistics}>
      {items.map((item, index) => (
        <div
          key={item.key}
          style={{
            borderRight:
              index < items.length - 1 ? '1px solid rgba(0, 0, 0, 0.1)' : 'none'
          }}
          className={styles.statisticItem}
        >
          <Statistic
            styles={() => ({
              value: {
                color: item.color,
                fontWeight: 600
              }
            })}
            value={accountInfo?.[item.key] || 0}
          />
          <span style={{ color: '#999' }}>{item.label}</span>
        </div>
      ))}
    </div>
  )
}

export default SubStatistic
