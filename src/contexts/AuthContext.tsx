import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { api } from '../api/client';
import type { LoginResponse, UserState } from '../types';

interface AuthContextType {
  user: UserState | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, senha: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserState | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('@App:user');
    const storedToken = localStorage.getItem('@App:token');

    if (storedUser && storedToken) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Erro ao restaurar sessão:', error);
        localStorage.clear();
      }
    }

    setIsLoading(false);
  }, []);

  const login = async (email: string, senha: string) => {
    const response = await api.post<LoginResponse>('/auth/login', { email, senha });
    const { token, refreshToken, nome, perfil, codigoCliente, senhaTemporaria } = response.data;

    const userData: UserState = {
      nome,
      email,
      perfil,
      codigoCliente,
      senhaTemporaria
    };

    localStorage.setItem('@App:token', token);
    localStorage.setItem('@App:refreshToken', refreshToken);
    localStorage.setItem('@App:user', JSON.stringify(userData));

    setUser(userData);
  };

  const logout = () => {
    api.post('/auth/revoke').catch(() => {});
    localStorage.clear();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Garante que o hook useAuth é exportado corretamente
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
};