import dayjs from 'dayjs'
// 找出industryList数据中levelType为3的industryId
export const getIndustryIds = (industryList: any[]) => {
  let result = []
  industryList.forEach((item) => {
    if (item.levelType === 3) {
      result.push(item.industryId)
    }
    // 如果有子节点，继续递归查找
    if (item.children && item.children.length > 0) {
      result = result.concat(getIndustryIds(item.children))
    }
  })
  return result
}
// 回显dataRegistName
export const getRegistName = (industryList, coverageAreaList, name) => {
  const industryName = industryList?.[0]?.name || ''
  const coverageAreaName =
    coverageAreaList?.[0]?.map((item: any) => item.name).join('') || ''
  const dataRegistName = name.replace(
    `${coverageAreaName}-${industryName}-`,
    ''
  )
  return [coverageAreaName, industryName, dataRegistName]
}
// 回显日期范围
export const getDateRange = (start: string, end: string) => {
  if (!start || !end) {
    return []
  }
  return [start, end].map((item) => dayjs(item).format('YYYY-MM-DD'))
}

export const getFullFieldParams = (originData: any) => {
  const [coverageAreaName, industryName, dataRegistName] = getRegistName(
    originData?.industryList || [],
    originData?.coverageAreaList || [],
    originData?.dataRegistName || ''
  )
  // 数据基本信息
  const baseData = {
    coverageArea:
      originData?.coverageAreaList?.[0]?.map((item: any) => item.code) || [],
    orgArea: originData?.orgArea || '',
    industry: getIndustryIds(originData?.industryList || []),
    industryName,
    coverageAreaName,
    dataRegistName,
    dataRegistType: originData?.dataRegistType,
    dataCoverageTimeRange: getDateRange(
      originData?.dataCoverageTimeStart,
      originData?.dataCoverageTimeEnd
    ),
    authOperationStatus: originData?.authOperationStatus,
    authOperatEntityName: originData?.authOperatEntityName,
    authOperatEntityCode: originData?.authOperatEntityCode,
    authOperatTimeRange: getDateRange(
      originData?.authOperatTimeStart,
      originData?.authOperatTimeEnd
    ),
    infoSecurityAssessReport: '',
    dataType: originData?.dataType,
    dataContentIntroduction: originData?.dataContentIntroduction,
    dataLabel: originData?.dataLabel,
    dataProductAndServicesType: originData?.dataProductAndServicesType,
    dataProductsAndServicesOtherType:
      originData?.dataProductsAndServicesOtherType,
    authResourceDevelop: originData?.authResourceDevelop,
    authOperatList: [],
    productAndServiceDetails: '',
    productUsage: originData?.productUsage
  }
  // 委托代理信息
  const proxyData = {
    entrustedAgent: originData?.entrustedAgent,
    entrustedAgentName: originData?.entrustedAgentName,
    entrustedAgentCode: originData?.entrustedAgentCode,
    entrustedAgentTimeRange: getDateRange(
      originData?.entrustedAgentStartTime,
      originData?.entrustedAgentEndTime
    ),
    entrustedAgentAgree: originData?.entrustedAgentAgree
  }
  return {
    ...baseData,
    ...proxyData
  }
}
