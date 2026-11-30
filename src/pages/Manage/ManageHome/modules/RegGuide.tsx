import { Button, Tooltip } from 'antd'
import styles from '../index.module.scss'
import { Fragment, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import icon3 from '@/assets/images/manage/icon3.png'
import guide1 from '@/assets/images/manage/man-home-guide1.png'
import guide2 from '@/assets/images/manage/man-home-guide2.png'
import guide3 from '@/assets/images/manage/man-home-guide3.png'
import guide4 from '@/assets/images/manage/man-home-guide4.png'
import guide5 from '@/assets/images/manage/man-home-guide5.png'
import Icon from '@/components/Icon'
// 登记指引步骤
const guideSteps = [
  {
    icon: guide1,
    title: '1.申请并提交主体审核',
    desc: '填写登记相关信息并提交主体审核'
  },
  {
    icon: guide2,
    title: '2.登记受理',
    desc: '登记机构在收到申请日起，3个工作日内予以受理，判断申请材料是否齐全或者不符合规定'
  },
  {
    icon: guide3,
    title: '3.登记审查',
    desc: '登记机构对登记材料进行审查，自受理之日起20个工作日内完成审核'
  },
  {
    icon: guide4,
    title: '4.登记公示',
    desc: '审查通过的数据证书向社会公示，公示期为10个工作日',
    link: '公示内容'
  },
  {
    icon: guide5,
    title: '5.发放确认单',
    desc: '公示期满后，平台将自动生成对应登记信息的确认单文件'
  }
]
const RegGuide = () => {
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useState(false)
  const onCollapse = () => {
    setCollapsed(!collapsed)
  }
  return (
    <div
      className={`${styles.manageGuide} ${collapsed ? styles.collapsed : ''}`}
    >
      <div className={styles.manageGuideTitle}>
        <div className={styles.titleText}>
          <span>登记指引</span> · <span>快速开启数据资源登记</span>
        </div>
        <Button type='text' onClick={onCollapse}>
          {collapsed ? '展开' : '收起'}
        </Button>
      </div>
      <div className={styles.manageGuideContent}>
        {guideSteps.map((step, index) => (
          <Fragment key={step.title}>
            {index > 0 && (
              <div className={styles.stepArrow}>
                <Icon name={icon3} size={22} />
              </div>
            )}
            <div className={styles.guideStep}>
              <Icon name={step.icon} size={50} />
              <div className={styles.stepDesc}>
                <span>{step.title}</span>
                <span>{step.desc}</span>
                {step.link && (
                  <Tooltip title='登记公示内容主要包括登记主体名称、登记数据类型、登记数据名称、数据内容简介等内容'>
                    <span className={styles.stepLink}>公示内容</span>
                  </Tooltip>
                )}
              </div>
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  )
}
export default RegGuide
