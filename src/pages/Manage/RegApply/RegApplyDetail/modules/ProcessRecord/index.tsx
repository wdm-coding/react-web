import { Card, Steps } from 'antd'
import styles from './index.module.scss'
import { useEffect } from 'react'
import useProcess from './useProcess'
const ProcessRecord = ({
  regApproType,
  taskDetails
}: {
  regApproType: string
  taskDetails: any[]
}) => {
  const { items, current, setItems } = useProcess(regApproType)

  useEffect(() => {
    setItems(taskDetails)
  }, [taskDetails])

  return (
    <div className={styles.processRecordWrapper}>
      <Card className={styles.processSteps}>
        <Steps
          current={current}
          titlePlacement='vertical'
          items={items}
          ellipsis
        />
      </Card>
    </div>
  )
}

export default ProcessRecord
