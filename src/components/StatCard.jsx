import React from 'react';

export default function StatCard({ title, value, icon, color }) {
  return (
    <div style={{
      backgroundColor: '#fff',
      padding: '20px',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
      flex: '1',
      minWidth: '200px',
      borderLeft: `5px solid ${color || '#0070f3'}`
    }}>
      <div style={{ fontSize: '24px', marginBottom: '5px' }}>{icon}</div>
      <div style={{ color: '#666', fontSize: '14px', textTransform: 'uppercase' }}>{title}</div>
      <div style={{ fontSize: '22px', fontWeight: 'bold', marginTop: '5px' }}>{value}</div>
    </div>
  );
}