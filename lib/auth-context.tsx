'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { LoginResponse } from './api';

interface AuthContextType {
  user: LoginResponse | null;
  isAuthenticated: boolean;
  login: (response: LoginResponse) => void;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<LoginResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    const authToken = localStorage.getItem('authToken');
    const userData = localStorage.getItem('userData');
    
    console.log('AuthContext - useEffect - authToken:', authToken);
    console.log('AuthContext - useEffect - userData:', userData);
    
    if (authToken && userData) {
      try {
        const parsedUser = JSON.parse(userData);
        console.log('AuthContext - useEffect - parsedUser:', parsedUser);
        setUser(parsedUser);
        
        // Restore session ID in API service when reloading the app
        const sessionId = parsedUser.sid || authToken;
        if (sessionId) {
          console.log('AuthContext - Restoring session ID to API service:', sessionId);
          import('@/lib/api').then(({ apiService }) => {
            apiService.setSessionId(sessionId);
          });
        }
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('authToken');
        localStorage.removeItem('userData');
      }
    }
    
    setLoading(false);
  }, []);

  const login = (response: LoginResponse) => {
    console.log('AuthContext - Login called with response:', response);
    setUser(response);
    localStorage.setItem('authToken', response.sid || '');
    localStorage.setItem('userData', JSON.stringify(response));
    
    // Set session ID in API service for future requests
    if (response.sid) {
      import('@/lib/api').then(({ apiService }) => {
        apiService.setSessionId(response.sid);
      });
    }
    
    console.log('AuthContext - User state updated:', response);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    login,
    logout,
    loading,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
} 