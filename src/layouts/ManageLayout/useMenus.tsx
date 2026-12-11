import Icon from '@/components/Icon'
import useModal from '@/hooks/useModal'
import MenuLabel from '@/layouts/components/Menus/MenuLabel'
import { useEffect, useMemo } from 'react'

const transformItems = (menus: any[]) => {
  return menus.map((item: any) => {
    if (item.icon && typeof item.icon === 'string') {
      item.icon = <Icon name={item.icon} />
    }
    if (item.children) {
      item.children = transformItems(item.children)
    }
    return item
  })
}

const filterMenus = (
  menus: any[],
  accessMap: Record<string, boolean>
): any[] => {
  // 纯函数：返回新对象，避免修改 useMemo 源数据导致子菜单被永久清空
  return menus
    .map((item: any) =>
      item.children?.length
        ? { ...item, children: filterMenus(item.children, accessMap) }
        : item
    )
    .filter((item: any) =>
      item.access ? item.access.every((key: string) => accessMap[key]) : true
    )
}

const useMenus = () => {
  const {
    menuPermission = {},
    pendingCount,
    objectionCount,
    fetchObjectionCount,
    fetchPendingCount
  } = useModal('user')
  const siderMenusItems = useMemo(
    () => [
      {
        label: '首页',
        key: '/manage/manageHome',
        icon: 'HomeOutlined'
      },
      {
        label: '登记申请',
        key: '/manage/regApply',
        icon: 'FormOutlined',
        access: ['isMenuShowRegApply'],
        children: [
          {
            label: '登记数据申请',
            key: '/manage/regApply/regApplyList'
          },
          {
            label: '登记数据查询',
            key: '/manage/regApply/regDataQuery'
          }
        ]
      },
      {
        label: '确认单管理',
        key: '/manage/certManage',
        icon: 'FileDoneOutlined',
        access: ['isMenuShowCertManage']
      },
      {
        label: (
          <MenuLabel
            label='异议申诉管理'
            dot={objectionCount?.submit > 0 || objectionCount?.receive > 0}
          />
        ),
        key: '/manage/objection',
        icon: 'SignatureOutlined',
        access: ['isJoinSubject'],
        children: [
          {
            label: (
              <MenuLabel label='我提交的' count={objectionCount?.submit} />
            ),
            key: '/manage/objection/mySubmit'
          },
          {
            label: (
              <MenuLabel label='我接收的' count={objectionCount?.receive} />
            ),
            key: '/manage/objection/myReceive'
          }
        ]
      },
      {
        label: '个人账号管理',
        key: '/manage/personManage',
        icon: 'SolutionOutlined',
        access: ['isPersonal'],
        children: [
          {
            label: '个人基本信息',
            key: '/manage/personManage/personInfo'
          },
          {
            label: '申请邀请记录',
            key: '/manage/personManage/persApplyRecord'
          }
        ]
      },
      {
        label: '登记主体信息',
        key: '/manage/regSubjectInfo',
        icon: 'IdcardOutlined',
        access: ['isSubject']
      },
      {
        label: (
          <MenuLabel
            label='审批待办'
            dot={
              pendingCount?.dataRegisterApplyCount > 0 ||
              pendingCount?.userApplyCount > 0
            }
          />
        ),
        key: '/manage/approvalManage',
        icon: 'AuditOutlined',
        access: ['isSubject'],
        children: [
          {
            label: (
              <MenuLabel
                label='我的待办'
                count={
                  pendingCount?.userApplyCount +
                  pendingCount?.dataRegisterApplyCount
                }
              />
            ),
            key: '/manage/approvalManage/pendingApproval'
          },
          {
            label: <MenuLabel label='我的办结' />,
            key: '/manage/approvalManage/completeApproval'
          }
        ]
      },
      {
        label: '用户管理',
        key: '/manage/userManage',
        icon: 'UsergroupAddOutlined',
        access: ['isSubject'],
        children: [
          {
            label: '机构用户管理',
            key: '/manage/userManage/instUserList'
          },
          {
            label: '申请邀请记录',
            key: '/manage/userManage/instApplyRecord'
          }
        ]
      },
      {
        label: '用数需求',
        key: '/manage/demandNumbersManager',
        icon: 'DatabaseOutlined',
        access: ['isJoinSubject']
      },
      {
        label: '年度信息披露',
        key: '/manage/annualDisclosure',
        icon: 'CalendarOutlined',
        access: ['isMenuShowAnnDis'],
        children: [
          {
            label: '实施机构管理',
            key: '/manage/annualDisclosure/implementOrg',
            access: ['isMenuShowImp']
          },
          {
            label: '运营机构管理',
            key: '/manage/annualDisclosure/operationOrg',
            access: ['isMenuShowOpt']
          }
        ]
      },
      {
        label: '系统管理',
        key: '/manage/systemManage',
        icon: 'SettingOutlined',
        access: ['isAdmin'],
        children: [
          {
            label: '页面配置',
            key: '/manage/systemManage/pageConfig'
          },
          {
            label: '菜单配置',
            key: '/manage/systemManage/menuConfig'
          },
          {
            label: '日志管理',
            key: '/manage/systemManage/logsManage'
          }
        ]
      }
    ],
    [pendingCount, objectionCount, menuPermission]
  )

  const filterHasAccess = useMemo(
    () => filterMenus(siderMenusItems, menuPermission),
    [menuPermission, siderMenusItems]
  )

  useEffect(() => {
    fetchObjectionCount()
    fetchPendingCount()
  }, [])
  return {
    siderMenusItems: transformItems(filterHasAccess)
  }
}

export default useMenus
