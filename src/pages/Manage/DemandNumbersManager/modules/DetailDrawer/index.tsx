import { Button, Descriptions, Drawer, type DescriptionsProps } from 'antd'
import type { DemandManagerItem } from '@/api/portal/demandNumbers'
import { DEMAND_DATA_TYPE_MAP, DEMAND_FEEDBACK_STATUS_MAP } from '@/dict'
import styles from './index.module.scss'

interface DetailDrawerProps {
  open: boolean
  record: DemandManagerItem | null
  onClose: () => void
}

const DetailDrawer = ({ open, record, onClose }: DetailDrawerProps) => {
  // 详情抽屉内容
  const items: DescriptionsProps['items'] = [
    {
      key: 'demandNo',
      label: '需求编号',
      children: record?.demandNo || '-'
    },
    {
      key: 'demandName',
      label: '需求名称',
      children: record?.demandName || '-'
    },
    {
      key: 'organizationName',
      label: '登记机构',
      children: record?.organizationName || '-'
    },
    {
      key: 'usingUnitName',
      label: '用数单位名称',
      children: record?.usingUnitName || '-'
    },
    {
      key: 'dataType',
      label: '数据类型',
      children:
        (record?.dataType && DEMAND_DATA_TYPE_MAP[record.dataType]) || '-'
    },
    {
      key: 'industryName',
      label: '行业分类',
      children: record?.industryName || '-'
    },
    {
      key: 'regionName',
      label: '区域范围',
      children: record?.regionName || '-'
    },
    {
      key: 'description',
      label: '需求描述',
      children: record?.description || '-'
    },
    {
      key: 'contactPerson',
      label: '联系人',
      children: record?.contactPerson || '-'
    },
    {
      key: 'contactPhone',
      label: '联系电话',
      children: record?.contactPhone || '-'
    },
    {
      key: 'feedbackStatus',
      label: '反馈状态',
      children:
        (record?.feedbackStatus &&
          DEMAND_FEEDBACK_STATUS_MAP[record.feedbackStatus]) ||
        '-'
    }
  ]

  if (record?.feedbackContent) {
    items.push({
      key: 'feedbackContent',
      label: '反馈意见',
      children: record.feedbackContent
    })
  }

  return (
    <Drawer
      title='需求发布详情'
      open={open}
      width={620}
      closable={false}
      mask={{ closable: false }}
      styles={{ body: { paddingBottom: 80 } }}
      onClose={onClose}
      footer={
        <div className={styles.footer}>
          <Button onClick={onClose}>关闭</Button>
        </div>
      }
    >
      <Descriptions
        bordered
        column={1}
        size='small'
        styles={{ label: { width: 140 } }}
        items={items}
      />
    </Drawer>
  )
}

export default DetailDrawer
