import { Button, Card } from 'antd'
import { useNavigate } from 'react-router-dom'
import styles from '../index.module.scss'

const JoinSubject = () => {
  const navigate = useNavigate()
  return (
    <Card title='当前加入主体' className={styles.joinSubject}>
      <div className={styles.joinSubjectContent}>
        {/* 空状态插画（含提示文案） */}
        <div className={styles.emptyImg} />
        <div className={styles.joinWayPanel}>
          <div className={styles.joinWayTitle}>加入方式</div>
          <div className={styles.joinWayRow}>
            <div className={styles.joinWayItem}>
              <div className={styles.joinWayName}>
                方式一：线下联系登记主体管理员
              </div>
              <div className={styles.joinWayDesc}>
                法人账号管理员在组织人员管理将你添加主体组织
              </div>
            </div>
            <div className={styles.joinWayItem}>
              <div className={styles.joinWayName}>
                方式二：线上申请加入登记主体组织
              </div>
              <div className={styles.joinWayDesc}>
                发送加入申请，主体管理员通过之后即可加入主体组织
              </div>
              <Button
                type='primary'
                size='small'
                onClick={() =>
                  navigate('/manage/personAccount/personApplyRecord')
                }
              >
                申请加入
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
export default JoinSubject
