import { useState } from 'react'
import styles from '../index.module.scss'
import RegForm from '../modules/RegForm'
import PageContainer from '@/layouts/ManageLayout/PageContainer'
import RegMatters from '../modules/RegMatters'
import { useLocation } from 'react-router-dom'
const FirstRegAdd = () => {
  const location = useLocation()
  // 路径参数中：登记记录ID, 登记申请类型, 是否变更登记数据
  const { regApproType } = location?.state || {}

  // regApproType 判断是否弹出登记须知
  const [mattersOpen, setMattersOpen] = useState(true)

  return (
    <PageContainer
      title='登记申请'
      extra={
        <span>
          标有红色<span style={{ color: 'red' }}> * </span>
          的字段为必填项，需要完整填写;不带*字段为选填，无相关信息可不填写。
        </span>
      }
    >
      <div className={styles.firstRegWrapper}>
        <RegForm regApproType={regApproType} />
        {/* 登记须知弹窗 */}
        <RegMatters open={mattersOpen} onClose={() => setMattersOpen(false)} />
      </div>
    </PageContainer>
  )
}

export default FirstRegAdd
