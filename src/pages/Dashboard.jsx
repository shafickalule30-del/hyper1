import React, { useState, useEffect } from 'react';
import API from '../services/api';
import StatCard from '../components/StatCard';

export default function Dashboard() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPendingRequests = async () => {
    try {
      const res = await API.get('/admin/pending-leases');
      setRequests(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching requests", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingRequests();
  }, []);

  const handleAction = async (id, action) => {
    try {
      await API.post(`/admin/approve-lease/${id}`, { action });
      setRequests(requests.filter(req => req._id !== id));
      alert(`Request ${action} successfully!`);
    } catch (err) {
      alert("Failed to update request status.");
    }
  };

  if (loading) return <div style={{ padding: '30px' }}>Loading Terminal Data...</div>;

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', backgroundColor: '#f4f6f9', minHeight: '100vh' }}>
      <h2>🛠️ Machine Leasing Admin Terminal</h2>
      <p>Manage, validate, and approve user machine lease requests in real-time.</p>
      
      {/* Overview Metrics section */}
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginBottom: '30px' }}>
        <StatCard title="Pending Approvals" value={requests.length} icon="⏳" color="#ffc107" />
        <StatCard title="System Status" value="Online" icon="⚡" color="#28a745" />
      </div>

      {requests.length === 0 ? (
        <div style={{ background: '#fff', padding: '30px', borderRadius: '8px', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
          🎉 No pending approval requests! All catch-ups completed.
        </div>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
          <thead>
            <tr style={{ backgroundColor: '#0070f3', color: '#fff', textAlign: 'left' }}>
              <th style={{ padding: '12px' }}>User Details</th>
              <th style={{ padding: '12px' }}>Machine Name</th>
              <th style={{ padding: '12px' }}>Tier</th>
              <th style={{ padding: '12px' }}>Cost</th>
              <th style={{ padding: '12px', textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((req) => (
              <tr key={req._id} style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '12px' }}>
                  <strong>{req.userId?.name || 'Unknown User'}</strong>
                  <br/><small style={{ color: '#666' }}>{req.userId?.email}</small>
                </td>
                <td style={{ padding: '12px' }}>{req.machineName}</td>
                <td style={{ padding: '12px' }}>
                  <span style={{ padding: '4px 8px', borderRadius: '4px', backgroundColor: '#eee', fontSize: '12px', fontWeight: 'bold' }}>
                    {req.tier}
                  </span>
                </td>
                <td style={{ padding: '12px', fontWeight: 'bold', color: '#333' }}>{req.amount.toLocaleString()} UGX</td>
                <td style={{ padding: '12px', textAlign: 'center' }}>
                  <button onClick={() => handleAction(req._id, 'approved')} style={{ backgroundColor: '#28a745', color: 'white', border: 'none', padding: '8px 14px', marginRight: '8px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
                    Approve
                  </button>
                  <button onClick={() => handleAction(req._id, 'rejected')} style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '8px 14px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}