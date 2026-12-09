import PageContainer from '@/layouts/ManageLayout/PageContainer'
import styles from './index.module.scss'
import { Button, Tabs } from 'antd'
import {
  ActionType,
  ProTable,
  type ProColumns
} from '@ant-design/pro-components'
import {
  regApproTypeEnum,
  dataRegistTypeEnum,
  getEnumLabel,
  regApplyTypeEnum
} from '@/pages/Manage/Enum/index'
import RegApplyApi from '@/api/regApply'
import { RegApplyItem } from '@/api/types/regApply'
import Icon from '@/components/Icon'
import { Key, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import icon1 from '@/assets/images/manage/icon1.png'
import icon2 from '@/assets/images/manage/icon2.png'
import EllipsisText from '@/components/EllipsisText'
import useTableScroll from '@/hooks/useTableScroll'
import Action from './Action'
import StatusView from '@/components/StatusView'
import RegDataImport from './RegDataImport'
import { exportByBlob } from '@/utils/files'

const RegApplyList = () => {
  const formRef = useRef<any>(null)
  const actionRef = useRef<ActionType>(null)
  const [importOpen, setImportOpen] = useState(false)
  const { scroll, updateScrollY } = useTableScroll()
  const [selectedRowKeys, setSelectedRowKeys] = useState<Key[]>([])
  const [searchParams, setSearchParams] = useState<any>({})
  const navigate = useNavigate()
  const [activeKey, setActiveKey] = useState('0')

  // 转换查询参数
  const transformParams = (params: any) => {
    const {
      current = 1,
      pageSize = 10,
      regApproType,
      serialNumber,
      dataRegistName,
      dataRegistType,
      updatedTime = 'descend'
    } = params
    return {
      pageNum: current,
      pageSize,
      sortField: 'updatedTime',
      sortDirection: updatedTime === 'descend' ? 'DESC' : 'ASC',
      ...(regApproType !== '0' ? { regApproType } : {}),
      ...(serialNumber ? { serialNumber } : {}),
      ...(dataRegistName ? { dataRegistName } : {}),
      ...(dataRegistType ? { dataRegistType } : {})
    }
  }

  // 导出接口列表
  const handleExport = async () => {
    if (!selectedRowKeys.length) {
      window.$message.warning('请选择需要导出的登记申请记录')
      return
    }
    const { code, data } = await RegApplyApi.exportRegAppData({
      checkedIdList: [...selectedRowKeys.map((key) => String(key))],
      ...searchParams
    })
    if (code === 20000 && data) {
      exportByBlob(data, '首次登记数据.xlsx', '导出成功')
    }
  }

  // 查询登记申请列表
  const fetchRegApplyList = async (params: any) => {
    const _params: any = transformParams(params)
    setSearchParams(_params)
    const { code, data } = await RegApplyApi.getRegApplyList({ ..._params })
    const list = data?.content || []
    updateScrollY(list.length)
    return {
      success: code === 20000,
      data: list,
      total: Number(data?.totalElements) || 0
    }
  }

  // 登记申请列表项
  const regApplyColumns: ProColumns<RegApplyItem>[] = [
    {
      title: '序号',
      valueType: 'index',
      width: 80,
      search: false
    },
    {
      title: '申请流水号',
      dataIndex: 'serialNumber',
      width: 150,
      fieldProps: { placeholder: '请输入' }
    },
    {
      title: '登记数据名称',
      dataIndex: 'dataRegistName',
      width: 380,
      render: (_, row) => (
        <div style={{ width: '100%' }}>
          <EllipsisText text={row.dataRegistName} />
        </div>
      )
    },
    {
      title: '操作类型',
      dataIndex: 'regApproType',
      width: 100,
      search: false,
      render: (_, row) => getEnumLabel('regApproTypeEnum', row.regApproType)
    },
    {
      title: '登记数据类型',
      dataIndex: 'dataRegistType',
      width: 180,
      valueType: 'select',
      fieldProps: {
        options: dataRegistTypeEnum
      },
      render: (_, row) => (
        <span className={styles.typeCell}>
          <Icon
            name={row.dataRegistType === '1' ? icon1 : icon2}
            size={16}
            color='#1471ff'
          />
          {getEnumLabel('dataRegistTypeEnum', row.dataRegistType)}
        </span>
      )
    },
    {
      title: '审核状态',
      dataIndex: 'status',
      width: 100,
      search: false,
      render: (_, row) => (
        <StatusView
          statusName={row.status}
          color={
            regApplyTypeEnum.find((item) => item.label === row.status)?.color ||
            '#000'
          }
        />
      )
    },
    {
      title: '更新时间',
      dataIndex: 'updatedTime',
      width: 100,
      search: false,
      sorter: true
    },
    {
      title: '操作',
      valueType: 'option',
      width: 150,
      fixed: 'right',
      render: (_, row) => {
        const btn =
          regApplyTypeEnum?.find((item) => item.label === row.status)?.btn || []
        return (
          <Action
            row={row}
            btn={btn}
            onReloadList={() => actionRef.current?.reload()}
          />
        )
      }
    }
  ]

  // 页签项
  const tabItems = regApproTypeEnum.map((item) => ({
    label: <span style={{ padding: '0 10px' }}>{item.label}</span>,
    key: item.value
  }))
  return (
    <PageContainer title='登记申请'>
      <div className={styles.regApplyListWrapper}>
        <Tabs
          activeKey={activeKey}
          items={tabItems}
          onChange={(key) => setActiveKey(key)}
        />
        <div className={styles.content}>
          <ProTable<RegApplyItem>
            formRef={formRef}
            actionRef={actionRef}
            name='regApplyList'
            rowKey='dataRegistId'
            columns={regApplyColumns}
            request={(params, filters) =>
              fetchRegApplyList({ ...params, ...filters })
            }
            params={{ regApproType: activeKey }}
            rowSelection={
              activeKey === '1'
                ? {
                    selectedRowKeys,
                    onChange: (newSelectedRowKeys) => {
                      setSelectedRowKeys(newSelectedRowKeys)
                    },
                    columnWidth: 50
                  }
                : false
            }
            scroll={scroll}
            size='small'
            bordered
            options={false}
            search={{
              labelWidth: 'auto'
            }}
            pagination={{
              defaultPageSize: 10,
              totalBoundaryShowSizeChanger: 10
            }}
            toolBarRender={() =>
              activeKey !== '0'
                ? [
                    <Button
                      key='create'
                      type='primary'
                      onClick={() =>
                        navigate(
                          activeKey === '1'
                            ? '/manage/firstRegAdd'
                            : '/manage/firstRegEdit',
                          {
                            state: {
                              regApproType: activeKey
                            }
                          }
                        )
                      }
                    >
                      申请{getEnumLabel('regApproTypeEnum', activeKey)}
                    </Button>,
                    ...(activeKey === '1'
                      ? [
                          <Button
                            key='import'
                            onClick={() => setImportOpen(true)}
                          >
                            导入
                          </Button>,
                          <Button key='export' onClick={handleExport}>
                            导出
                          </Button>
                        ]
                      : [])
                  ]
                : []
            }
          />
        </div>
        <RegDataImport
          open={importOpen}
          onCancel={() => setImportOpen(false)}
          onConfirm={() => setImportOpen(false)}
        />
      </div>
    </PageContainer>
  )
}
export default RegApplyList
