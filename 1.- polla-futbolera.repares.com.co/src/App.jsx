import React, { useState, useEffect } from 'react';
import './App.css';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Admin from './components/Admin';

function App() {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  // Cargar sesión persistente si existe (Solo para mantener el login)
  useEffect(() => {
    const savedUser = localStorage.getItem('polla_user_session');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      if (userData.is_admin) {
        setIsAdmin(true);
      }
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('polla_user_session', JSON.stringify(userData));
    if (userData.is_admin) {
      setIsAdmin(true);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setIsAdmin(false);
    localStorage.removeItem('polla_user_session');
  };

  return (
    <div className="">
      <header className="">

      </header>

      <main className="">
        {!user ? (
          <Login onLogin={handleLogin} />
        ) : isAdmin ? (
          <Admin onLogout={handleLogout} />
        ) : (
          <Dashboard user={user} onLogout={handleLogout} />
        )}
      </main>

      <footer className="">

      </footer>
    </div>
  );
}

export default App;
