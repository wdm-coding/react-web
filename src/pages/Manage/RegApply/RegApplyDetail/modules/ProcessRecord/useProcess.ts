import { getEnumLabel } from '@/pages/Manage/Enum'
import dayjs from 'dayjs'
import { useState } from 'react'
type ProcessItem = {
  title: string
  subTitle?: string
  description?: string
  taskDetailsId?: string | number
}
const splitTime = (data: string) => {
  if (!data) return {}
  const [day, time] = dayjs(data)
    ?.format('YYYY-MM-DD HH:mm:ss')
    ?.split(' ') || ['', '']
  return {
    subTitle: day,
    description: time
  }
}
const tabColumns = [
  {
    title: '处理时间',
    dataIndex: 'processingTime',
    key: 'processingTime',
    render: (text: string) => {
      return text || '-'
    }
  },
  {
    title: '流程进度',
    dataIndex: 'processType',
    key: 'processType',
    render: (text: string) => {
      return text || '-'
    }
  },
  {
    title: '审批机构',
    dataIndex: 'institutionName',
    key: 'institutionName',
    render: (text: string) => {
      return text || '-'
    }
  },
  {
    title: '操作人',
    dataIndex: 'operatorName',
    key: 'operatorName',
    render: (text: string) => {
      return text || '-'
    }
  },
  {
    title: '处理结果',
    dataIndex: 'result',
    key: 'result',
    render: (text: string) => {
      return text || '-'
    }
  },
  {
    title: '意见',
    dataIndex: 'description',
    key: 'description',
    render: (text: string) => {
      return text || '-'
    }
  },
  {
    title: '处理用时',
    dataIndex: 'operationTime',
    key: 'operationTime',
    render: (text: string) => {
      return text || '-'
    }
  }
]
const useProcess = (
  regApproType: string,
  status: string,
  applicant: string | null
) => {
  const [items, setItems] = useState<ProcessItem[]>([])
  const [current, setCurrent] = useState<number>(0)
  const [dataSource, setDataSource] = useState<ProcessItem[]>([])
  const list = (status: string, regApproType: string, taskDetails: any[]) => {
    const lastItem = taskDetails?.[taskDetails.length - 1]
    if (
      status === '待受理' ||
      status === '公示中' ||
      status === '登记通过' ||
      status === '待审批' ||
      status === '受理中' ||
      status === '审批中' ||
      status === '制证' ||
      status === '已作废'
    ) {
      return [
        {
          title: `${getEnumLabel('regApproTypeEnum', regApproType)}申请`,
          ...splitTime(taskDetails?.[0]?.processingTime || '')
        },
        ...(applicant
          ? [
              {
                title: '主体审核',
                ...splitTime(taskDetails?.[1]?.processingTime || '')
              }
            ]
          : []),
        {
          title: '业务受理',
          ...splitTime(taskDetails?.[1]?.processingTime || '')
        },
        {
          title: '业务审核',
          ...splitTime(taskDetails?.[2]?.processingTime || '')
        },
        {
          title: '数据公示',
          ...splitTime(taskDetails?.[3]?.processingTime || '')
        },
        {
          title: lastItem?.result === '处理中' ? '制证' : '发放确认单',
          ...splitTime(lastItem?.processingTime || '')
        },
        ...(status === '已作废' ? [{ title: '已作废', status: 'error' }] : [])
      ]
    }
    if (status === '已撤销' || status === '退回补正' || status === '拒绝登记') {
      return [
        {
          title: `${getEnumLabel('regApproTypeEnum', regApproType)}申请`,
          ...splitTime(taskDetails?.[0]?.processingTime || '')
        },
        ...(applicant
          ? [
              {
                title: '主体审核',
                ...splitTime(taskDetails?.[1]?.processingTime || '')
              }
            ]
          : []),
        {
          title: status,
          status: 'error'
        }
      ]
    }
    if (status === '主体审核') {
      return [
        {
          title: `${getEnumLabel('regApproTypeEnum', regApproType)}申请`,
          ...splitTime(taskDetails?.[0]?.processingTime || '')
        },
        {
          title: '主体审核',
          ...splitTime(taskDetails?.[1]?.processingTime || '')
        },
        {
          title: '业务受理'
        },
        {
          title: '业务审核'
        },
        {
          title: '数据公示'
        },
        {
          title: '制证'
        }
      ]
    }
    return []
  }
  const _setItems = (taskDetails: any[]) => {
    const resultList = list(status, regApproType, taskDetails)
    // 取出第一个没有subTitle的元素index
    const firstIndex = resultList.findIndex(
      (item: ProcessItem) => !item.subTitle
    )
    let currentIndex = firstIndex
    if (status === '已撤销') {
      currentIndex = 1
    }
    if (status === '登记通过') {
      currentIndex = 4
    }
    if (applicant && ['主体审核'].includes(status)) {
      currentIndex = 1
    }
    if (
      applicant &&
      ['待受理', '受理中', '退回补正', '拒绝登记'].includes(status)
    ) {
      currentIndex = 2
    }
    if (applicant && ['待受理', '审批中'].includes(status)) {
      currentIndex = 3
    }
    if (applicant && ['登记通过'].includes(status)) {
      currentIndex = 5
    }
    console.log(resultList, currentIndex)
    setCurrent(currentIndex)
    setItems(resultList)
    const tableList = taskDetails.map((item: any) => ({
      ...item,
      processingTime: dayjs(item.processingTime)?.format('YYYY-MM-DD HH:mm:ss')
    }))
    setDataSource(tableList)
  }
  return {
    items,
    current,
    setItems: _setItems,
    tabColumns,
    dataSource
  }
}
export default useProcess
