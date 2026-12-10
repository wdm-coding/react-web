import PageContainer from '@/layouts/ManageLayout/PageContainer'
import { Card, Transfer } from 'antd'
import SystemApi from '@/api/system'
import { useRequest } from '@/hooks/useRequest'
import { Key, useEffect, useMemo, useState } from 'react'
interface RecordType {
  key: string
  title: string
  disabled: boolean
}
const MenuConfig = () => {
  const { data: allUserList } = useRequest(SystemApi.getAllUserList)
  const [impKeys, setImpKeys] = useState<Key[]>([])
  const [optKeys, setOptKeys] = useState<Key[]>([])
  const dataSource = useMemo(
    () =>
      (allUserList || []).map((item) => ({
        key: item?.userId,
        title: item?.userName,
        disabled: false
      })),
    [allUserList]
  )
  const filterOption = (inputValue: string, option: RecordType) => {
    return option.title.toLowerCase().indexOf(inputValue.toLowerCase()) !== -1
  }
  const getConfigIds = async () => {
    const { code, data } = await SystemApi.getAssignUserList()
    if (code === 20000) {
      setImpKeys(data?.impUserIds || [])
      setOptKeys(data?.optUserIds || [])
    }
  }
  useEffect(() => {
    getConfigIds()
  }, [])
  const onAuth = async (targetKeys: Key[], type: 'imp' | 'opt') => {
    const { code, data } = await SystemApi.assignMenus({
      type,
      userIds: targetKeys.join(',')
    })
    if (code === 20000 && data) {
      window.$message.success('授权成功')
      getConfigIds()
    }
  }
  return (
    <PageContainer title='菜单配置'>
      <div style={{ padding: 20 }}>
        <Card
          style={{ marginBottom: 20 }}
          title={
            <div className='detailCardTitle'>
              “实施机构信息管理” 菜单可见性设置
            </div>
          }
        >
          <Transfer
            styles={{
              section: {
                width: '400px',
                height: '400px'
              }
            }}
            dataSource={dataSource}
            titles={['未授权用户', '已授权用户']}
            targetKeys={impKeys}
            onChange={(targetKeys) => {
              setImpKeys(targetKeys)
              onAuth(targetKeys, 'imp')
            }}
            render={(item) => item?.title}
            showSelectAll={false}
            showSearch
            filterOption={filterOption}
            locale={{
              itemsUnit: '项',
              itemUnit: '项',
              notFoundContent: '暂无数据',
              searchPlaceholder: '请输入搜索内容'
            }}
            pagination
          />
        </Card>
        <Card
          title={
            <div className='detailCardTitle'>
              “运营机构信息管理” 菜单可见性设置
            </div>
          }
        >
          <Transfer
            styles={{
              section: {
                width: '400px',
                height: '400px'
              }
            }}
            dataSource={dataSource}
            titles={['未授权用户', '已授权用户']}
            targetKeys={optKeys}
            onChange={(targetKeys) => {
              setOptKeys(targetKeys)
              onAuth(targetKeys, 'opt')
            }}
            render={(item) => item?.title}
            showSelectAll={false}
            showSearch
            filterOption={filterOption}
            locale={{
              itemsUnit: '项',
              itemUnit: '项',
              notFoundContent: '暂无数据',
              searchPlaceholder: '请输入搜索内容'
            }}
            pagination
          />
        </Card>
      </div>
    </PageContainer>
  )
}

export default MenuConfig
