import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Login from './pages/Login';

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    // Check if an admin token is already stored in the browser session on load
    useEffect(() => {
        const token = localStorage.getItem('adminToken');
        if (token) {
            setIsAuthenticated(true);
        }
    }, []);

    const handleLoginSuccess = () => {
        setIsAuthenticated(true);
    };

    // If not signed in, force show the secure login page gateway
    if (!isAuthenticated) {
        return <Login onLoginSuccess={handleLoginSuccess} />;
    }

    // Once authenticated, render the full admin dashboard workspace
    return (
        <Layout>
            <div style={{ backgroundColor: '#fff', padding: '25px', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
                <h1 style={{ color: '#0f172a', marginTop: 0 }}>System Overview Dashboard</h1>
                <p style={{ color: '#475569' }}>Welcome back! Live status of your active asset infrastructure node profiles.</p>

                <div style={{ display: 'flex', gap: '20px', marginTop: '25px' }}>
                    <div style={{ flex: 1, padding: '20px', backgroundColor: '#f0fdf4', borderLeft: '4px solid #22c55e', borderRadius: '4px' }}>
                        <h4 style={{ margin: '0 0 5px 0', color: '#166534' }}>Active Leases</h4>
                        <p style={{ margin: 0, fontSize: '24px', fontWeight: 'bold', color: '#14532d' }}>12 Active</p>
                    </div>
                    <div style={{ flex: 1, padding: '20px', backgroundColor: '#eff6ff', borderLeft: '4px solid #3b82f6', borderRadius: '4px' }}>
                        <h4 style={{ margin: '0 0 5px 0', color: '#1e40af' }}>System Core Health</h4>
                        <p style={{ margin: 0, fontSize: '24px', fontWeight: 'bold', color: '#1e3a8a' }}>98.4% Optimal</p>
                    </div>
                </div>
            </div>
        </Layout>
    );
}

export default App;