import React, { useState } from 'react';
import { Layout, Menu, Button, Typography, Avatar, Tooltip, Segmented, Switch, Space, Drawer, Grid } from 'antd';
import {
  DashboardOutlined,
  UserOutlined,
  SettingOutlined,
  FileTextOutlined,
  BarChartOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  BellOutlined,
  AntDesignOutlined,
  GoogleOutlined,
  SunOutlined,
  MoonOutlined,
  ThunderboltTwoTone,
} from '@ant-design/icons';
import './main-layout.css';

const { Sider, Header, Content } = Layout;
const { Text } = Typography;
const { useBreakpoint } = Grid;

const menuItems = [
  { key: '1', icon: <DashboardOutlined />, label: 'Dashboard' },
  { key: '2', icon: <UserOutlined />, label: 'Users' },
  { key: '3', icon: <FileTextOutlined />, label: 'Reports' },
  { key: '4', icon: <BarChartOutlined />, label: 'Analytics' },
  { key: '5', icon: <SettingOutlined />, label: 'Settings' },
];

const MainLayout = ({ onLogout, styleMode, setStyleMode, darkMode, setDarkMode, primaryColor }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const screens = useBreakpoint();
  const isMobile = !screens.md;

  const handleLogout = () => {
    if (onLogout) onLogout();
  };

  const menuContent = (
    <>
      <div className="sider-logo">
        {!collapsed && !isMobile ? (
          <span className="logo-text"> Optimus</span>
        ) : isMobile ? (
          <span className="logo-text"> Optimus</span>
        ) : (
          <span className="logo-icon"></span>
        )}
      </div>

      <Menu
        mode="inline"
        defaultSelectedKeys={['1']}
        items={menuItems}
        className="sider-menu"
        onClick={() => isMobile && setDrawerOpen(false)}
      />

      <div className="sider-footer">
        <Tooltip title={collapsed && !isMobile ? 'Logout' : ''} placement="right">
          <Button
            type="text"
            icon={<LogoutOutlined />}
            onClick={handleLogout}
            className="logout-btn"
            block
          >
            {(!collapsed || isMobile) && 'Logout'}
          </Button>
        </Tooltip>
      </div>
    </>
  );

  return (
    <Layout className={`main-layout ${darkMode ? 'dark' : 'light'}`}>
      {isMobile ? (
        <Drawer
          placement="left"
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          width={240}
          styles={{ body: { padding: 0, display: 'flex', flexDirection: 'column' } }}
          className={`mobile-drawer ${darkMode ? 'dark' : 'light'}`}
          title={null}
          closable={false}
        >
          {menuContent}
        </Drawer>
      ) : (
        <Sider
          collapsible
          collapsed={collapsed}
          onCollapse={setCollapsed}
          trigger={null}
          width={240}
          className="main-sider"
        >
          {menuContent}
        </Sider>
      )}

      <Layout>
        <Header className="main-header">
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => isMobile ? setDrawerOpen(true) : setCollapsed(!collapsed)}
            className="collapse-btn"
          />

          <div className="header-right">
            {setStyleMode && (
              <Segmented
                size="small"
                options={[
                  { label: 'Antd', value: 'antd', icon: <AntDesignOutlined /> },
                  { label: 'MUI', value: 'mui', icon: <GoogleOutlined /> },
                ]}
                value={styleMode}
                onChange={setStyleMode}
              />
            )}
            {setDarkMode && (
              <Space align="center">
                <SunOutlined style={{ color: darkMode ? '#888' : '#faad14', fontSize: 14 }} />
                <Switch
                  size="small"
                  checked={darkMode}
                  onChange={setDarkMode}
                  id="layout-dark-mode-toggle"
                />
                <MoonOutlined style={{ color: darkMode ? (primaryColor || '#1677ff') : '#888', fontSize: 14 }} />
              </Space>
            )}

            <Tooltip title="Notifications">
              <Button type="text" icon={<BellOutlined />} className="header-icon-btn" />
            </Tooltip>
            <Avatar icon={<UserOutlined />} className="header-avatar" />
            <Text strong style={{ marginLeft: 8 }}>Admin</Text>
          </div>
        </Header>

        <Content className="main-content">
          <div className="content-placeholder">
            <Text type="secondary" style={{ fontSize: 18 }}>
              Select an option from the menu to get started
            </Text>
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
