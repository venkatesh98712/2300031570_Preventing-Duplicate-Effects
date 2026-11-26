import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const MOCK_ADMIN = {
  id: 'usr-admin-1',
  email: 'admin@safecart.io',
  fullName: 'SafeCart Admin',
  role: 'ADMIN'
};

const MOCK_USER = {
  id: 'usr-cust-1',
  email: 'user@example.com',
  fullName: 'KL University Student',
  role: 'CUSTOMER'
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('safecart_user');
    return saved ? JSON.parse(saved) : MOCK_USER; // Default logged in as customer for instant UI preview
  });
  const [token, setToken] = useState(() => localStorage.getItem('safecart_token') || 'mock-jwt-token-12345');

  useEffect(() => {
    if (user) {
      localStorage.setItem('safecart_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('safecart_user');
    }
  }, [user]);

  const login = async (email, password) => {
    if (email.includes('admin')) {
      setUser(MOCK_ADMIN);
      setToken('mock-admin-token-777');
      localStorage.setItem('safecart_token', 'mock-admin-token-777');
      return MOCK_ADMIN;
    }
    const loggedUser = {
      id: 'usr-' + Date.now(),
      email,
      fullName: email.split('@')[0],
      role: 'CUSTOMER'
    };
    setUser(loggedUser);
    setToken('mock-user-token-' + Date.now());
    localStorage.setItem('safecart_token', 'mock-user-token-' + Date.now());
    return loggedUser;
  };

  const register = async (fullName, email, password) => {
    const newUser = {
      id: 'usr-' + Date.now(),
      email,
      fullName,
      role: 'CUSTOMER'
    };
    setUser(newUser);
    setToken('mock-user-token-' + Date.now());
    localStorage.setItem('safecart_token', 'mock-user-token-' + Date.now());
    return newUser;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('safecart_user');
    localStorage.removeItem('safecart_token');
  };

  const switchRole = (role) => {
    if (role === 'ADMIN') {
      setUser(MOCK_ADMIN);
    } else {
      setUser(MOCK_USER);
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout, switchRole, isAdmin: user?.role === 'ADMIN' }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
