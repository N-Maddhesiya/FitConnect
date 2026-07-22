import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('fitconnect-auth');
    if (saved) {
      const parsed = JSON.parse(saved);
      setUser(parsed.user || null);
      setToken(parsed.token || '');
    }
  }, []);

  const login = (payload) => {
    setUser(payload.user);
    setToken(payload.token);
    localStorage.setItem('fitconnect-auth', JSON.stringify(payload));
  };

  const logout = () => {
    setUser(null);
    setToken('');
    localStorage.removeItem('fitconnect-auth');
  };

  const value = useMemo(() => ({ user, token, login, logout, isAuthenticated: Boolean(token) }), [user, token]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
