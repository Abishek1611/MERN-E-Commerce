import { createContext, useContext, useEffect, useState } from 'react';
import { authApi } from '../api';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const raw = localStorage.getItem('shopnest_user');
    if (raw) {
      try {
        setUser(JSON.parse(raw));
      } catch {
        localStorage.removeItem('shopnest_user');
      }
    }
    setLoading(false);
  }, []);

  const persist = (data) => {
    setUser(data);
    localStorage.setItem('shopnest_user', JSON.stringify(data));
  };

  const login = async (email, password) => {
    const { data } = await authApi.login({ email, password });
    persist(data.data);
    toast.success('Welcome back!');
    return data.data;
  };

  const register = async (name, email, password) => {
    const { data } = await authApi.register({ name, email, password });
    persist(data.data);
    toast.success('Account created!');
    return data.data;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('shopnest_user');
    toast.success('Logged out');
  };

  const updateUser = (data) => persist(data);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        updateUser,
        isAdmin: user?.role === 'admin',
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
