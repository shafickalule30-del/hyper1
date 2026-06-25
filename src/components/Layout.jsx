import React from 'react';

const Layout = ({ children }) => {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f6f9' }}>
      {/* Sidebar Navigation */}
      <aside style={{ width: '240px', backgroundColor: '#1e293b', color: '#fff', padding: '20px' }}>
        <h2 style={{ fontSize: '20px', marginBottom: '30px', color: '#38bdf8' }}>Hyper Admin</h2>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <a href="#" style={{ color: '#cbd5e1', textDecoration: 'none', fontWeight: 'bold' }}>📊 Dashboard</a>
          <a href="#" style={{ color: '#cbd5e1', textDecoration: 'none' }}>⚙️ Machine Leases</a>
          <a href="#" style={{ color: '#cbd5e1', textDecoration: 'none' }}>👤 Profile Settings</a>
        </nav>
      </aside>

      {/* Main Panel Content Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <header style={{ backgroundColor: '#fff', padding: '15px 30px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', display: 'flex', justifyContent: 'end' }}>
          <span style={{ color: '#64748b', fontWeight: '500' }}>Admin Workspace Active</span>
        </header>
        <main style={{ padding: '30px', flex: 1 }}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;