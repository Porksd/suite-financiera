import React, { useState } from 'react';
import AppHeader from './components/AppHeader';
import AppSider from './components/AppSider';
import AppContent from './components/AppContent';

const MainLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(true);

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--bg)', color: 'var(--text)', fontFamily: 'Inter, sans-serif' }}>
      <AppSider collapsed={collapsed} setCollapsed={setCollapsed} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflow: 'hidden' }}>
        <AppHeader
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          colorBgContainer=""
        />
        <div style={{ flex: 1, overflowY: 'auto', background: 'var(--bg)' }}>
          <AppContent colorBgContainer="" borderRadiusLG={0} />
        </div>
      </div>
    </div>
  );
};

export default MainLayout; 