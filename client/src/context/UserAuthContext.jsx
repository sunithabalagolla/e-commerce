import { createContext, useContext, useState } from 'react';
import api from '../utils/api';

const UserAuthContext = createContext(null);

export function UserAuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('shopnova_user')); } catch { return null; }
  });
  const [userToken, setUserToken] = useState(() => localStorage.getItem('userToken'));
  const [loading, setLoading] = useState(false);

  async function register(name, email, password) {
    setLoading(true);
    try {
      await api.post('/api/users/register', { name, email, password });
    } finally {
      setLoading(false);
    }
  }

  async function verifyOTP(email, otp) {
    setLoading(true);
    try {
      await api.post('/api/users/verify-otp', { email, otp });
    } finally {
      setLoading(false);
    }
  }

  async function login(email, password) {
    setLoading(true);
    try {
      const { data } = await api.post('/api/users/login', { email, password });
      localStorage.setItem('userToken', data.token);
      localStorage.setItem('shopnova_user', JSON.stringify(data.user));
      setUserToken(data.token);
      setUser(data.user);
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem('userToken');
    localStorage.removeItem('shopnova_user');
    setUserToken(null);
    setUser(null);
  }

  return (
    <UserAuthContext.Provider value={{ user, userToken, loading, register, verifyOTP, login, logout }}>
      {children}
    </UserAuthContext.Provider>
  );
}

export function useUserAuth() {
  return useContext(UserAuthContext);
}
