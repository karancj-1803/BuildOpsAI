import React, { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { authApi, LoginRequest, RegisterRequest } from '../services/api/authApi';
import { UserProfile } from '../types';

interface AuthContextType {
  user: UserProfile | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginRequest) => Promise<void>;
  register: (payload: RegisterRequest) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (updatedFields: Partial<UserProfile>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('buildops_token'));
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('buildops_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    async function loadUser() {
      if (token && !user) {
        try {
          setIsLoading(true);
          const userData = await authApi.getCurrentUser();
          const loadedUser: UserProfile = {
            id: userData.id,
            name: userData.full_name,
            email: userData.email,
            role: userData.role as any,
            department: userData.department || 'Site Operations',
          };
          setUser(loadedUser);
          localStorage.setItem('buildops_user', JSON.stringify(loadedUser));
        } catch {
          setToken(null);
          setUser(null);
          localStorage.removeItem('buildops_token');
          localStorage.removeItem('buildops_user');
        } finally {
          setIsLoading(false);
        }
      }
    }
    loadUser();
  }, [token, user]);

  const updateUser = (updatedFields: Partial<UserProfile>) => {
    setUser((prev) => {
      if (!prev) return null;
      const updated = { ...prev, ...updatedFields };
      localStorage.setItem('buildops_user', JSON.stringify(updated));
      return updated;
    });
  };

  const login = async (credentials: LoginRequest) => {
    setIsLoading(true);
    try {
      const res = await authApi.login(credentials);
      const userProfile: UserProfile = {
        id: res.user.id,
        name: res.user.full_name,
        email: res.user.email,
        role: res.user.role as any,
        department: res.user.department || 'Site Operations',
      };
      setToken(res.access_token);
      setUser(userProfile);
      localStorage.setItem('buildops_token', res.access_token);
      localStorage.setItem('buildops_user', JSON.stringify(userProfile));
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (payload: RegisterRequest) => {
    setIsLoading(true);
    try {
      await authApi.register(payload);
      // Auto login after registration
      await login({ username: payload.email, password: payload.password });
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    await authApi.logout();
    setToken(null);
    setUser(null);
    localStorage.removeItem('buildops_token');
    localStorage.removeItem('buildops_user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token,
        isLoading,
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
