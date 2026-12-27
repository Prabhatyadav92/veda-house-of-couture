import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [adminUser, setAdminUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('vedara_admin_token');
    if (!token) {
      setAuthLoading(false);
      return;
    }

    api
      .get('/auth/me')
      .then(({ data }) => setAdminUser(data.user))
      .catch(() => {
        localStorage.removeItem('vedara_admin_token');
        setAdminUser(null);
      })
      .finally(() => setAuthLoading(false));
  }, []);

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('vedara_admin_token', data.token);
    setAdminUser(data.user);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem('vedara_admin_token');
    setAdminUser(null);
  };

  return (
    <AuthContext.Provider value={{ adminUser, authLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
