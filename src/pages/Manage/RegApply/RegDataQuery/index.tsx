import PageContainer from '@/layouts/ManageLayout/PageContainer'
import styles from './index.module.scss'
import { Button } from 'antd'
import {
  ActionType,
  ProTable,
  type ProColumns
} from '@ant-design/pro-components'
import {
  dataRegistTypeEnum,
  getEnumLabel,
  regApproTypeEnum,
  changeStatusEnum
} from '@/pages/Manage/Enum/index'
import RegApplyApi from '@/api/regApply'
import { RegDataItem, RegDataListQuery } from '@/api/types/regApply'
import Icon from '@/components/Icon'
import { Key, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import icon1 from '@/assets/images/manage/icon1.png'
import icon2 from '@/assets/images/manage/icon2.png'
import EllipsisText from '@/components/EllipsisText'
import useTableScroll from '@/hooks/useTableScroll'
import StatusView from '@/components/StatusView'
import { exportByBlob } from '@/utils/files'

const RegDataQuery = () => {
  const actionRef = useRef<ActionType>(null)
  const { scroll, updateScrollY } = useTableScroll(1500)
  const [selectedRowKeys, setSelectedRowKeys] = useState<Key[]>([])
  const [searchParams, setSearchParams] = useState<any>({})
  const navigate = useNavigate()

  // 转换查询参数
  const transformParams = (params: any): RegDataListQuery => {
    const {
      current = 1,
      pageSize = 10,
      dataRegistName,
      dataRegistType,
      changeStatus,
      institutionName,
      regApproType,
      applyForTime,
      updatedTime = 'descend'
    } = params
    return {
      pageNum: current,
      pageSize,
      sortField: 'updatedTime',
      sortDirection: updatedTime === 'descend' ? 'DESC' : 'ASC',
      ...(dataRegistName ? { dataRegistName } : {}),
      ...(dataRegistType ? { dataRegistType } : {}),
      ...(changeStatus ? { changeStatus } : {}),
      ...(institutionName ? { institutionName } : {}),
      ...(regApproType ? { regApproType } : {}),
      ...(applyForTime?.length === 2
        ? {
            regApproStartTime: applyForTime[0],
            regApproEndTime: applyForTime[1]
          }
        : {})
    }
  }

  // 导出登记数据查询列表
  const handleExport = async () => {
    if (!selectedRowKeys?.length) {
      window.$message.warning('请选择需要导出的登记数据')
      return
    }
    const { code, data } = await RegApplyApi.exportRegQueryData({
      checkedIdList: selectedRowKeys,
      ...searchParams
    })
    if (code === 20000 && data) {
      exportByBlob(data, '登记数据查询列表.xlsx')
    }
  }

  // 查询登记数据列表
  const fetchRegQueryData = async (params: any) => {
    const queryParams: RegDataListQuery = transformParams(params)
    setSearchParams(queryParams)
    const { code, data } = await RegApplyApi.getRegQueryData({ ...queryParams })
    const list = data?.content || []
    updateScrollY(list.length)
    return {
      success: code === 20000,
      data: list,
      total: Number(data?.totalElements) || 0
    }
  }

  // 表格列
  const regDataColumns: ProColumns<RegDataItem>[] = [
    {
      title: '序号',
      valueType: 'index',
      width: 80,
      search: false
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
      title: '登记状态',
      dataIndex: 'changeStatus',
      width: 100,
      valueType: 'select',
      fieldProps: {
        options: changeStatusEnum
      },
      render: (_, row) => (
        <StatusView
          statusName={getEnumLabel('changeStatusEnum', row.changeStatus)}
          color={
            changeStatusEnum.find((item) => item.value === row.changeStatus)
              ?.color || '#000'
          }
        />
      )
    },
    {
      title: '登记主体',
      dataIndex: 'institutionName',
      width: 200,
      fieldProps: { placeholder: '请输入' },
      render: (_, row) => (
        <div style={{ width: '100%' }}>
          <EllipsisText text={row.institutionName} />
        </div>
      )
    },
    {
      title: '登记申请类型',
      dataIndex: 'regApproType',
      width: 120,
      valueType: 'select',
      fieldProps: {
        options: regApproTypeEnum.filter((item) => item.value !== '0')
      },
      render: (_, row) => getEnumLabel('regApproTypeEnum', row.regApproType)
    },
    {
      title: '申请时间',
      dataIndex: 'applyForTime',
      width: 160,
      valueType: 'dateRange',
      sorter: true,
      render: (_, row) => row.applyForTime || '-'
    },
    {
      title: '确认单编号',
      dataIndex: 'certificateCode',
      width: 280,
      search: false
    },
    {
      title: '登记机构',
      dataIndex: 'organizationName',
      width: 160,
      search: false
    },
    {
      title: '操作',
      valueType: 'option',
      width: 80,
      fixed: 'right',
      render: (_, row) => (
        <Button
          type='link'
          size='small'
          onClick={() =>
            navigate('/manage/regApply/regApplyDetail', {
              state: {
                dataRegistId: row?.dataRegistId || null,
                regApproType: row?.regApproType || null
              }
            })
          }
        >
          详情
        </Button>
      )
    }
  ]
  return (
    <PageContainer title='登记数据查询'>
      <div className={styles.regDataQueryWrapper}>
        <div className={styles.content}>
          <ProTable<RegDataItem>
            actionRef={actionRef}
            name='regDataQuery'
            rowKey='dataRegistId'
            columns={regDataColumns}
            request={(params, filters) =>
              fetchRegQueryData({
                ...params,
                updatedTime: filters?.applyForTime
              })
            }
            rowSelection={{
              columnWidth: 50,
              selectedRowKeys,
              onChange: setSelectedRowKeys
            }}
            scroll={scroll}
            size='small'
            bordered
            options={false}
            search={{
              labelWidth: 'auto',
              span: 6
            }}
            pagination={{
              defaultPageSize: 10,
              totalBoundaryShowSizeChanger: 10
            }}
            toolBarRender={() => [
              <Button key='export' onClick={handleExport}>
                导出
              </Button>
            ]}
          />
        </div>
      </div>
    </PageContainer>
  )
}
export default RegDataQuery
