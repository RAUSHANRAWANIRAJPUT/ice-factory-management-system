import './globals.css';
import LoginPage from '../components/LoginPage';
import AdminDashboard from '../components/AdminDashboard';
import StaffDashboard from '../components/StaffDashboard';
import { useState, useEffect } from 'react';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    // Check if already logged in (for demo, redirect immediately)
    const checkAuth = () => {
      const storedRole = localStorage.getItem('icefactory_user_role');
      if (storedRole) {
        setUserRole(storedRole);
        setIsLoggedIn(true);
      }
    };
    checkAuth();
  }, []);

  const handleLogin = (role) => {
    setUserRole(role);
    setIsLoggedIn(true);
    localStorage.setItem('icefactory_user_role', role);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
    localStorage.removeItem('icefactory_user_role');
    showToast('Logged out successfully');
  };

  // Toast function for App component
  const showToast = (message, type = 'success') => {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
      const container = document.createElement('div');
      container.id = 'toast-container';
      container.style.cssText = `
        position: fixed; top: 20px; right: 20px; z-index: 9999;
        display: flex; flex-direction: column; gap: 10px;
      `;
      document.body.appendChild(container);
    }
    const existing = document.querySelector('.toast-msg');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = `toast-msg bg-navy-900 text-white px-6 py-3 rounded-xl shadow-lg shadow-navy-500/25 transition-all animate-in fade-in-pointer duration-500 ${
      type === 'error' ? 'border-red-500/50' : ''
    }`;
    toast.textContent = message;
    toast.style.marginBottom = '10px';
    const container = document.getElementById('toast-container');
    if (container) container.appendChild(toast);
    setTimeout(() => toast.remove(), 3500);
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  // Role-based routing
  if (userRole === 'admin') {
    return <AdminDashboard onLogout={handleLogout} />;
  } else if (userRole === 'staff') {
    return <StaffDashboard onLogout={handleLogout} />;
  }

  return <LoginPage onLogin={handleLogin} />;
}

export default App;
