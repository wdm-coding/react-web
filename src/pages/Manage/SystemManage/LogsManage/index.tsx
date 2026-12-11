import { useRef } from 'react'
import { Badge, ConfigProvider, Popover } from 'antd'
import {
  ProTable,
  type ActionType,
  type ProColumns
} from '@ant-design/pro-components'
import dayjs from 'dayjs'
import PageContainer from '@/layouts/ManageLayout/PageContainer'
import LogsApi, {
  type OperationLogItem,
  type OperationLogQuery
} from '@/api/logs'
import styles from './index.module.scss'

/** 操作模块枚举 */
const MODULE_VALUE_ENUM = {
  登录: { text: '登录' },
  用户: { text: '用户' },
  角色: { text: '角色' },
  菜单: { text: '菜单' },
  字典: { text: '字典' },
  申请: { text: '申请' },
  登记: { text: '登记' },
  公示: { text: '公示' },
  凭证: { text: '凭证' },
  异议: { text: '异议' },
  政策: { text: '政策' },
  消息: { text: '消息' },
  审批: { text: '审批' },
  其他: { text: '其他' }
}

/** 操作类型枚举 */
const OPERATION_TYPE_VALUE_ENUM = {
  1: { text: '首次登记' },
  2: { text: '变更登记' },
  3: { text: '注销登记' },
  4: { text: '续展登记' },
  5: { text: '撤销登记' },
  6: { text: '更正登记' },
  8: { text: '公示' },
  9: { text: '凭证' },
  10: { text: '异议' },
  11: { text: '政策' },
  12: { text: '机构' },
  13: { text: '消息' },
  14: { text: '登录' },
  15: { text: '用户' },
  16: { text: '角色' },
  17: { text: '菜单' },
  18: { text: '字典' },
  19: { text: '申请' },
  20: { text: '政策分类' },
  21: { text: '其他' }
}

/** 操作结果枚举 */
const RESULT_VALUE_ENUM = {
  true: { text: '成功', status: 'success' },
  false: { text: '失败', status: 'error' }
}

const LogsManage = () => {
  const actionRef = useRef<ActionType>(null)

  // 查询系统日志列表
  const fetchLogs = async (params: any, sort: any) => {
    const {
      current = 1,
      pageSize = 10,
      module,
      operationType,
      operator,
      ip,
      operationTimeRange,
      contentDetail,
      result
    } = params
    const hasValidTimeRange =
      Array.isArray(operationTimeRange) &&
      operationTimeRange.length === 2 &&
      operationTimeRange[0] &&
      operationTimeRange[1]
    const query: OperationLogQuery = {
      pageNum: current,
      pageSize,
      issuance: '1',
      sortField: sort?.operationTime ? 'operationTime' : 'updatedTime',
      sortDirection: sort?.operationTime === 'ascend' ? 'ASC' : 'DESC',
      ...(module ? { module } : {}),
      ...(operationType ? { operationType } : {}),
      ...(operator ? { operator } : {}),
      ...(ip ? { ip } : {}),
      ...(hasValidTimeRange ? { operationTimeRange } : {}),
      ...(contentDetail ? { contentDetail } : {}),
      ...(result !== undefined && result !== '' ? { result } : {})
    }
    const { code, data } = await LogsApi.getList(query)
    return {
      success: code === 20000,
      data: data?.content ?? [],
      total: Number(data?.totalElements) || 0
    }
  }

  const columns: ProColumns<OperationLogItem>[] = [
    {
      title: '操作模块',
      dataIndex: 'module',
      key: 'module',
      width: 160,
      valueEnum: MODULE_VALUE_ENUM,
      fieldProps: { placeholder: '请选择' }
    },
    {
      title: '操作内容',
      dataIndex: 'content',
      key: 'content',
      width: 160,
      search: false,
      ellipsis: true
    },
    {
      title: '操作类型',
      dataIndex: 'operationType',
      key: 'operationType',
      hideInTable: true,
      valueEnum: OPERATION_TYPE_VALUE_ENUM
    },
    {
      title: '操作人',
      dataIndex: 'operator',
      key: 'operator',
      width: 280,
      fieldProps: { placeholder: '请输入' }
    },
    {
      title: '客户端ip',
      dataIndex: 'ip',
      key: 'ip',
      width: 100,
      fieldProps: { placeholder: '请输入' }
    },
    {
      title: '操作时间',
      dataIndex: 'operationTime',
      key: 'operationTime',
      width: 140,
      search: false,
      render: (_, row) =>
        row.operationTime
          ? dayjs(row.operationTime).format('YYYY-MM-DD HH:mm:ss')
          : '-'
    },
    {
      title: '操作时间',
      dataIndex: 'operationTimeRange',
      key: 'operationTimeRange',
      valueType: 'dateRange',
      hideInTable: true
    },
    {
      title: '操作详情',
      dataIndex: 'contentDetail',
      key: 'contentDetail',
      width: 320,
      fieldProps: { placeholder: '请输入' },
      render: (_, row) => (
        <Popover content={row.contentDetails || '-'} trigger='hover'>
          <span className={styles.contentDetail}>
            {row.contentDetails || '-'}
          </span>
        </Popover>
      )
    },
    {
      title: '操作结果',
      dataIndex: 'result',
      key: 'result',
      width: 80,
      valueEnum: RESULT_VALUE_ENUM,
      fieldProps: { placeholder: '请选择' },
      render: (_, row) => {
        const success = row.result === true || row.result === 'true'
        return (
          <Badge
            status={success ? 'success' : 'error'}
            text={success ? '成功' : '失败'}
          />
        )
      }
    }
  ]

  return (
    <PageContainer title='系统日志'>
      <div className={styles.logsManageWrapper}>
        <div className='proTableContent'>
          <ConfigProvider
            theme={{
              token: {
                colorBgContainer: '#fff',
                borderRadius: 2,
                fontWeightStrong: 500
              },
              components: {
                Table: {
                  headerBg: 'rgb(242, 243, 245)',
                  headerColor: 'rgba(0, 0, 0, 0.45)',
                  headerSplitColor: '#DCDCDC',
                  colorBorder: '#DCDCDC',
                  lineWidth: 1,
                  lineType: 'solid',
                  cellPaddingBlockSM: 14,
                  borderRadius: 0
                },
                Pagination: {
                  borderRadius: 0,
                  colorBorder: '#DCDCDC',
                  lineWidth: 1,
                  lineType: 'solid'
                }
              }
            }}
          >
            <ProTable<OperationLogItem>
              actionRef={actionRef}
              name='logsManage'
              rowKey='id'
              columns={columns}
              request={(params, sort) => fetchLogs(params, sort)}
              scroll={{ x: 1200 }}
              dateFormatter='string'
              size='small'
              bordered
              options={{ density: false, fullScreen: false }}
              search={{
                labelWidth: 'auto',
                defaultCollapsed: true
              }}
              pagination={{
                defaultPageSize: 10,
                showSizeChanger: true
              }}
              toolBarRender={false}
            />
          </ConfigProvider>
        </div>
      </div>
    </PageContainer>
  )
}

export default LogsManage
