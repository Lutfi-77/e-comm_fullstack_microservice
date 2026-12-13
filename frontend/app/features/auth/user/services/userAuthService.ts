import axiosInstance from '~/lib/axios';
import type { LoginPayload, RegisterPayload } from '../types/auth.types';

export const userAuthService = {
  register: async (payload: RegisterPayload) => {
    const response = await axiosInstance.post('/users/register', payload);
    return response.data;
  },

  login: async (payload: LoginPayload) => {
    const response = await axiosInstance.post('/users/login', payload);
    console.log(response);
    const { accessToken } = response.data.data;
    if (accessToken) {
      localStorage.setItem('token', accessToken);
    }
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
  },

  isTokenExpired: (token: string): boolean => {
    try {
      const base64Url = token.split('.')[1];
      if (!base64Url) return true;

      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const payload = JSON.parse(atob(base64));

      if (!payload.exp) return false;
      return Date.now() >= payload.exp * 1000;
    } catch {
      return true;
    }
  },

  getToken: () => {
    if (typeof window === 'undefined') return null;

    const token = localStorage.getItem('token');
    if (!token) return null;

    if (userAuthService.isTokenExpired(token)) {
      localStorage.removeItem('token');
      return null;
    }

    return token;
  },
};
