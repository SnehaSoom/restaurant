import React, { useState, useEffect } from 'react';
import './App.css';
import Login from './components/Login';
import OtpVerification from './components/OtpVerification';
import Dashboard from './components/Dashboard';
import { useUser } from './context/UserContext';
import { getCookie, isTokenExpired, clearAuth } from './utils/auth';

function App() {
  const [phone, setPhone] = useState('');
  const [restData, setRestData] = useState(null);
  const { setUser } = useUser();
  const [page, setPage] = useState('loading');

  useEffect(() => {
    const savedToken = getCookie('auth_token');
    const savedUser = localStorage.getItem('user_data');

    if (savedToken && savedUser) {
          if (isTokenExpired(savedToken)) {
        clearAuth();
        setPage('login');
        return;
      }
      setUser(JSON.parse(savedUser));
      setPage('list');
    } else {
      setPage('login');
    }
  }, [setUser]);

  const handleLogin = (num) => {
    setPhone(num);
    setPage('otp');
  };

  const handleOtpSuccess = (token, restData) => {
    setRestData(restData);
    setPage('list');
  };

  if (page === 'loading') {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p className="text-gray-400 text-sm">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {page === 'login' && <Login onSubmit={handleLogin} />}
      {page === 'otp' && (
        <OtpVerification
          phone={phone}
          onSuccess={handleOtpSuccess}
          onBack={() => setPage('login')}
        />
      )}
      {page === 'list' && (
        <Dashboard token={getCookie('auth_token')} restData={restData} />
      )}
    </div>
  );
}

export default App;