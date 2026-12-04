import { Button, Flex, Table } from 'antd'
import styles from '../index.module.scss'
import useModal from '@/hooks/useModal'
type DataType = {
  country: string
  institutionCode: string
  institutionName: string
  institutionType: string
  region: string
  subjectRegistrationId: string
}
const InsSelect = () => {
  const { userInfo, setDefaultIns, switchIns } = useModal('user')
  const columns = [
    {
      title: '序号',
      dataIndex: 'index',
      key: 'index',
      render: (_, __, index) => index + 1
    },
    {
      title: '登记主体名称',
      dataIndex: 'institutionName',
      key: 'institutionName',
      width: 250
    },
    {
      title: '统一社会信用代码',
      dataIndex: 'institutionCode',
      key: 'institutionCode',
      width: 150
    },
    {
      title: '操作',
      dataIndex: 'operation',
      key: 'operation',
      width: 200,
      render: (_, record) => (
        <Flex align='center'>
          {record?.isCurrent === 1 ? (
            <span>当前主体</span>
          ) : (
            <Button
              type='link'
              onClick={() => switchIns(record?.institutionCode)}
              style={{ margin: '10px 0' }}
              disabled={userInfo?.insList?.length === 1}
            >
              切换
            </Button>
          )}
          {userInfo?.insList?.length !== 1 && (
            <>
              <Button
                type='link'
                disabled={record?.setDefault === 1}
                onClick={() => setDefaultIns(record?.institutionCode)}
              >
                设为默认主体
              </Button>
            </>
          )}
        </Flex>
      )
    }
  ]
  return (
    <div className={styles.insSelect}>
      <Table<DataType>
        rowKey={(record) => record.institutionCode}
        pagination={false}
        columns={columns}
        dataSource={userInfo?.insList || []}
      />
    </div>
  )
}
export default InsSelect
