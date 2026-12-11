import { useEffect, useState } from 'react'
import styles from '../index.module.scss'
import RegForm from '../modules/RegForm'
import PageContainer from '@/layouts/ManageLayout/PageContainer'
import { useLocation } from 'react-router-dom'
import ApplyChangeModal from '../modules/ApplyChangeModal'
import useModal from '@/hooks/useModal'
import CommonApi from '@/api/common'
const FirstRegEdit = () => {
  const { state } = useLocation()
  // 路径参数中：登记记录ID, 登记申请类型, 是否变更登记数据
  const { dataRegistId, regApproType } = state || {}

  // 登记数据ID
  const [dataRegId, setDataRegId] = useState<string | null>(
    dataRegistId || null
  )

  // 原始登记数据ID
  const [orgDataRegistId, setOrgDataRegistId] = useState<string | null>(null)

  // 变更、更正、注销。续展登记弹窗状态
  const [applyChangeOpen, setApplyChangeOpen] = useState<boolean>(
    ['2', '3', '4', '5'].includes(regApproType || '')
  )

  // 登记数据变化确认
  const onApplyChangeConfirm = async ({
    dataRegistId,
    orgDataRegistId
  }: {
    dataRegistId?: string
    orgDataRegistId?: string
  }) => {
    setDataRegId(dataRegistId || null) // 选择后的登记数据ID
    setOrgDataRegistId(orgDataRegistId || null) // 选择后的原始登记数据ID
    setApplyChangeOpen(false) // 关闭变更数据弹窗
  }

  const [loading, setLoading] = useState(false)
  const [isShow, setIsShow] = useState(false)
  const [templateRecord, setTemplateRecord] = useState<Record<
    string,
    any
  > | null>(null)
  const [industryTree, setIndustryTree] = useState<any[]>([])
  const [areaTree, setAreaTree] = useState<any[]>([])
  const { fetchSystemConfig } = useModal('system')
  const getInitData = async () => {
    try {
      setLoading(true)
      const [industryTree, areaTree, regTempFiles] = await Promise.all([
        CommonApi.getIndustryTree().then((res) => res?.data || []),
        CommonApi.getAreaTree().then((res) => res?.data || []),
        fetchSystemConfig(true)
      ])
      setTemplateRecord(regTempFiles)
      setIndustryTree(industryTree)
      setAreaTree(areaTree)
    } finally {
      setLoading(false)
      setIsShow(true)
    }
  }
  useEffect(() => {
    getInitData()
  }, [])
  return (
    <PageContainer
      title='登记申请'
      extra={
        <span>
          标有红色<span style={{ color: 'red' }}> * </span>
          的字段为必填项，需要完整填写;不带*字段为选填，无相关信息可不填写。
        </span>
      }
      loading={loading}
    >
      {isShow && (
        <div className={styles.firstRegWrapper}>
          <RegForm
            dataRegistId={dataRegId}
            orgDataRegistId={orgDataRegistId}
            regApproType={regApproType}
            openChangeModal={(open) => setApplyChangeOpen(open)}
            industryTree={industryTree}
            areaTree={areaTree}
            templateRecord={templateRecord}
          />
          {/* 获取变更数据弹窗 */}
          <ApplyChangeModal
            regApproType={regApproType}
            open={applyChangeOpen}
            onCancel={() => setApplyChangeOpen(false)}
            onConfirm={onApplyChangeConfirm}
          />
        </div>
      )}
    </PageContainer>
  )
}

export default FirstRegEdit
