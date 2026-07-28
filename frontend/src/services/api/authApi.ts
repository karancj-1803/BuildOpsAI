import { apiClient } from './client';

export interface RegisterRequest {
  email: string;
  password: string;
  full_name: string;
  role: string;
  department?: string;
}

export interface LoginRequest {
  username: string; // Form urlencoded username = email
  password: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
  user: {
    id: string;
    email: string;
    full_name: string;
    role: string;
    department?: string;
    is_active: boolean;
  };
}

export const authApi = {
  login: async (credentials: LoginRequest): Promise<TokenResponse> => {
    const formData = new URLSearchParams();
    formData.append('username', credentials.username);
    formData.append('password', credentials.password);
    
    const res = await apiClient.post<TokenResponse>('/auth/login', formData, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });
    return res.data;
  },

  register: async (payload: RegisterRequest) => {
    const res = await apiClient.post('/auth/register', payload);
    return res.data;
  },

  getCurrentUser: async () => {
    const res = await apiClient.get('/auth/me');
    return res.data;
  },

  logout: async () => {
    try {
      await apiClient.post('/auth/logout');
    } catch {
      // ignore
    }
  },
};
