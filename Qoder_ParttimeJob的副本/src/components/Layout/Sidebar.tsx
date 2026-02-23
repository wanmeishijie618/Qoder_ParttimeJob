import React, { useEffect, useState } from 'react';
import { Menu } from 'antd';
import {
  DashboardOutlined,
  CloudServerOutlined,
  FileTextOutlined,
  ApiOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import type { MenuProps } from 'antd';

type MenuItem = Required<MenuProps>['items'][number];

const items: MenuItem[] = [
  {
    key: '/dashboard',
    icon: <DashboardOutlined />,
    label: '数据看板',
  },
  {
    key: '/platform',
    icon: <CloudServerOutlined />,
    label: '平台管理',
    children: [
      {
        key: '/platform/list',
        label: '平台列表',
      },
    ],
  },
  {
    key: '/job',
    icon: <FileTextOutlined />,
    label: '岗位管理',
    children: [
      {
        key: '/job/list',
        label: '岗位列表',
      },
      {
        key: '/job/audit',
        label: '岗位审核',
      },
      {
        key: '/job/category',
        label: '分类管理',
      },
    ],
  },
  {
    key: '/callback',
    icon: <ApiOutlined />,
    label: '回传配置',
    children: [
      {
        key: '/callback/config',
        label: '配置列表',
      },
      {
        key: '/callback/logs',
        label: '回传日志',
      },
      {
        key: '/callback/binding',
        label: '岗位关联',
      },
    ],
  },
  {
    key: '/system',
    icon: <SettingOutlined />,
    label: '系统管理',
    children: [
      {
        key: '/system/account',
        label: '账号管理',
      },
      {
        key: '/system/role',
        label: '角色权限',
      },
      {
        key: '/system/logs',
        label: '操作日志',
      },
      {
        key: '/system/settings',
        label: '系统设置',
      },
    ],
  },
];

const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedKey, setSelectedKey] = useState<string>('/dashboard');
  const [openKeys, setOpenKeys] = useState<string[]>([]);

  useEffect(() => {
    const path = location.pathname;
    setSelectedKey(path);

    // 自动打开当前路径对应的子菜单
    const parentPath = '/' + path.split('/')[1];
    if (parentPath !== path) {
      setOpenKeys([parentPath]);
    }
  }, [location.pathname]);

  const handleMenuClick: MenuProps['onClick'] = (e) => {
    navigate(e.key);
  };

  const handleOpenChange: MenuProps['onOpenChange'] = (keys) => {
    setOpenKeys(keys);
  };

  return (
    <Menu
      mode="inline"
      theme="dark"
      selectedKeys={[selectedKey]}
      openKeys={openKeys}
      onOpenChange={handleOpenChange}
      onClick={handleMenuClick}
      items={items}
      style={{ borderRight: 0 }}
    />
  );
};

export default Sidebar;
