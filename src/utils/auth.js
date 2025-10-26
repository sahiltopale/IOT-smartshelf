import { useState, useEffect } from 'react';

const AUTH_KEY = 'smartshelf_auth';

// Demo credentials
const DEMO_CREDENTIALS = {
  email: 'admin@smartshelf.com',
  password: 'admin123'
};

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    const authData = localStorage.getItem(AUTH_KEY);
    if (authData) {
      try {
        const parsed = JSON.parse(authData);
        if (parsed.isAuthenticated) {
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.error('Error parsing auth data:', error);
        localStorage.removeItem(AUTH_KEY);
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    if (email === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password) {
      const authData = {
        isAuthenticated: true,
        user: { email, name: 'Smart Shelf Admin' },
        timestamp: Date.now()
      };
      localStorage.setItem(AUTH_KEY, JSON.stringify(authData));
      setIsAuthenticated(true);
      return { success: true };
    } else {
      return { success: false, error: 'Invalid credentials' };
    }
  };

  const logout = () => {
    localStorage.removeItem(AUTH_KEY);
    setIsAuthenticated(false);
  };

  return { isAuthenticated, login, logout, loading };
}