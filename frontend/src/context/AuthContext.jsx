import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api.js';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem('token')));

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  const authenticate = async (path, form) => {
    const { data } = await api.post(`/auth/${path}`, form);
    localStorage.setItem('token', data.data.token);
    setUser(data.data.user);
  };

  useEffect(() => {
    const onStorage = (e) => e.key === 'token' && window.location.reload();
    window.addEventListener('auth:expired', logout);
    window.addEventListener('storage', onStorage);
    if (localStorage.getItem('token'))
      api.get('/auth/me')
        .then(({ data }) => setUser(data.data))
        .catch(() => {})
        .finally(() => setLoading(false));
    return () => {
      window.removeEventListener('auth:expired', logout);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, logout,
      login: (form) => authenticate('login', form),
      register: (form) => authenticate('register', form) }}>
      {children}
    </AuthContext.Provider>
  );
}