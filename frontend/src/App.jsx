import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import ManagerDashboard from './pages/ManagerDashboard';
import TeamMemberPage from './pages/TeamMemberPage';
import { getToken, logout } from './services/auth';

function App() {
  const [token, setToken] = useState(getToken());
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, [token]);

  const handleLogin = (userData, token) => {
    setToken(token);
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', token);
  };

  const handleLogout = () => {
    logout();
    setToken(null);
    setUser(null);
  };

  if (!token) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/manager-dashboard" element={
            user?.role === 'manager' ? 
              <ManagerDashboard user={user} onLogout={handleLogout} /> : 
              <Navigate to="/team-member" />
          } />
          <Route path="/team-member" element={
            <TeamMemberPage user={user} onLogout={handleLogout} />
          } />
          <Route path="/" element={
            user?.role === 'manager' ? 
              <Navigate to="/manager-dashboard" /> : 
              <Navigate to="/team-member" />
          } />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
