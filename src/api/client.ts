import axios from 'axios';
import type { LoginResponse } from '../types';


// URL base da sua API .NET (ajuste a porta se necessário)
//const API_URL = 'http://localhost:8080/api';
const API_URL = 'https://localhost:7229/api';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 1. Interceptor de Requisição: Injeta o Token JWT no Header Authorization
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('@App:token');
  
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  
  return config;
}, (error) => {
  return Promise.reject(error);
});

// 2. Interceptor de Resposta: Trata o erro 401 e renova o Token com o Refresh Token
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Se o erro for 401 e ainda não tentamos renovar o token
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('@App:refreshToken');

        if (!refreshToken) {
          // Se não houver refresh token, força o logout
          localStorage.clear();
          window.location.href = '/login';
          return Promise.reject(error);
        }

        // Chama o endpoint de Refresh Token que criamos no .NET
        const response = await axios.post<LoginResponse>(`${API_URL}/auth/refresh`, {
          refreshToken,
        });

        const { token: newAccessToken, refreshToken: newRefreshToken } = response.data;

        // Atualiza os tokens no LocalStorage
        localStorage.setItem('@App:token', newAccessToken);
        localStorage.setItem('@App:refreshToken', newRefreshToken);

        // Atualiza o header da requisição que falhou e reenvia ela
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        // Se o Refresh Token também expirou/for inválido, desloga o usuário
        localStorage.clear();
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);