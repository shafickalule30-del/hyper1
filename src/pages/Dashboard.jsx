import React, { useState, useEffect } from 'react';
import axios from 'axios';

// CONFIGURATION: Replace these keys with your MongoDB Atlas Data API Details
const MONGODB_ENDPOINT_BASE = "https://data.mongodb-api.com/app/your-app-id/endpoint/data/v1/action";
const MONGODB_API_KEY = "YOUR_MONGODB_DATA_API_KEY";
const DATA_CONFIG = {
  dataSource: "Cluster0",       // Your Atlas Cluster Name
  database: "hyper_db",         // Your Database Name
  collection: "deposits"        // Your User Deposits Collection Name
};

const headers = {
  "Content-Type": "application/json",
  "api-key": MONGODB_API_KEY
};

const Dashboard = () => {
  const [deposits, setDeposits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);

  // 1. Fetch pending and approved deposits from MongoDB
  const fetchDeposits = async () => {
    setLoading(true);
    try {
      const response = await axios.post(
        `${MONGODB_ENDPOINT_BASE}/find`,
        { ...DATA_CONFIG, sort: { createdAt: -1 } },
        { headers }
      );
      setDeposits(response.data.documents || []);
    } catch (error) {
      console.error("Error pulling data from MongoDB:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDeposits();
  }, []);

  // 2. Handle Approval Action
  const handleApprove = async (id) => {
    setActionLoading(id);
    try {
      await axios.post(
        `${MONGODB_ENDPOINT_BASE}/updateOne`,
        {
          ...DATA_CONFIG,
          filter: { _id: { "$oid": id } },
          update: { "$set": { status: "approved" } }
        },
        { headers }
      );
      
      // Update UI state instantly locally
      setDeposits(prev => 
        prev.map(dep => dep._id === id ? { ...dep, status: 'approved' } : dep)
      );
    } catch (error) {
      console.error("Failed to approve deposit:", error);
      alert("Error processing approval in MongoDB.");
    } finally {
      setActionLoading(null);
    }
  };

  // Calculate high level metric aggregates dynamically
  const pendingCount = deposits.filter(d => d.status === 'pending').length;
  const totalVolume = deposits.reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);

  return (
    <div style={{ padding: '30px', backgroundColor: '#0f172a', minHeight: '100vh', color: '#fff', fontFamily: 'Arial, sans-serif' }}>
      
      {/* Upper Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div style={{ backgroundColor: '#1e293b', padding: '20px', borderRadius: '8px', border: '1px solid #334155' }}>
          <p style={{ color: '#94a3b8', margin: '0 0 10px 0', fontSize: '14px' }}>Active Review Queue</p>
          <h2 style={{ color: '#f59e0b', margin: 0, fontSize: '28px' }}>{pendingCount} Pending</h2>
        </div>
        <div style={{ backgroundColor: '#1e293b', padding: '20px', borderRadius: '8px', border: '1px solid #334155' }}>
          <p style={{ color: '#94a3b8', margin: '0 0 10px 0', fontSize: '14px' }}>Total Pipeline Vol</p>
          <h2 style={{ color: '#38bdf8', margin: 0, fontSize: '28px' }}>{totalVolume.toLocaleString()} UGX</h2>
        </div>
      </div>

      {/* Main Operations Data Table */}
      <div style={{ backgroundColor: '#1e293b', borderRadius: '8px', border: '1px solid #334155', padding: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 style={{ margin: 0, fontSize: '18px', color: '#cbd5e1' }}>Incoming User Deposits</h3>
          <button onClick={fetchDeposits} style={{ backgroundColor: '#475569', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer' }}>Refresh Data</button>
        </div>

        {loading ? (
          <p style={{ color: '#94a3b8' }}>Polling MongoDB cluster channels...</p>
        ) : deposits.length === 0 ? (
          <p style={{ color: '#94a3b8' }}>No deposit records logged in this collection environment.</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #334155', color: '#94a3b8', fontSize: '14px' }}>
                <th style={{ padding: '12px' }}>User Reference ID</th>
                <th style={{ padding: '12px' }}>Amount</th>
                <th style={{ padding: '12px' }}>Txn Reference</th>
                <th style={{ padding: '12px' }}>Status</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>Management Action</th>
              </tr>
            </thead>
            <tbody>
              {deposits.map((deposit) => (
                <tr key={deposit._id} style={{ borderBottom: '1px solid #334155', fontSize: '15px' }}>
                  <td style={{ padding: '16px 12px', color: '#e2e8f0' }}>{deposit.userId}</td>
                  <td style={{ padding: '16px 12px', color: '#38bdf8', fontWeight: 'bold' }}>{Number(deposit.amount).toLocaleString()} {deposit.currency || 'UGX'}</td>
                  <td style={{ padding: '16px 12px', color: '#64748b', fontFamily: 'monospace' }}>{deposit.transactionReference || 'N/A'}</td>
                  <td style={{ padding: '16px 12px' }}>
                    <span style={{ backgroundColor: deposit.status === 'approved' ? '#064e3b' : '#78350f', color: deposit.status === 'approved' ? '#34d399' : '#fbbf24', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold' }}>
                      {deposit.status.toUpperCase()}
                    </span>
                  </td>
                  <td style={{ padding: '16px 12px', textAlign: 'right' }}>
                    {deposit.status === 'pending' ? (
                      <button 
                        onClick={() => handleApprove(deposit._id)} 
                        disabled={actionLoading === deposit._id}
                        style={{ backgroundColor: '#10b981', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                      >
                        {actionLoading === deposit._id ? 'Processing...' : 'Approve Deposit'}
                      </button>
                    ) : (
                      <span style={{ color: '#64748b', fontSize: '14px' }}>Settled</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Dashboard;