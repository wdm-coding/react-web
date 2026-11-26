import { getEnumLabel } from '@/pages/Manage/Enum'
import dayjs from 'dayjs'
import { useState } from 'react'
type ProcessItem = {
  title: string
  subTitle: string
  description: string
}
const splitTime = (data: string) => {
  const [day, time] = dayjs(data)
    ?.format('YYYY-MM-DD HH:mm:ss')
    ?.split(' ') || ['', '']
  return {
    subTitle: day,
    description: time
  }
}
const processEnum = [
  {
    regApproType: '1',
    list: ['首次登记申请', '业务受理', '业务审核', '数据公示', '发放确认单']
  }
]
const useProcess = (regApproType: string) => {
  const [items, setItems] = useState<ProcessItem[]>([])
  const [current, setCurrent] = useState<number>(0)
  const _setItems = (taskDetails: any[]) => {
    setCurrent(taskDetails.length - 1)
    const list = taskDetails?.map((item: any, index: number) => {
      if (index === 0) {
        return {
          title: `${getEnumLabel('regApproTypeEnum', regApproType)}申请`,
          ...splitTime(item.processingTime)
        }
      } else {
        return {
          title: item.processType,
          ...splitTime(item.processingTime)
        }
      }
    })
    const originList =
      processEnum.find((item: any) => item.regApproType === regApproType)
        ?.list || []
    const concatList = originList
      .slice(taskDetails.length)
      .map((item: string) => ({
        title: item,
        subTitle: '',
        description: ''
      }))
    setItems(list.concat(concatList))
  }
  return {
    items,
    current,
    setItems: _setItems
  }
}
export default useProcess
