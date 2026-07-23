import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export const PrivateRoute = () => {
  const {user, isAuthenticated, isLoading } = useAuth();

  // Exibe uma tela de carregamento simples enquanto verifica o LocalStorage
  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-900 text-white">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent"></div>
      </div>
    );
  }

// Se não está autenticado, manda para o Login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Se tem senha temporária E NÃO ESTÁ na tela de trocar senha, força o redirecionamento
  if (user?.senhaTemporaria && location.pathname !== '/alterar-senha-obrigatoria') {
    return <Navigate to="/alterar-senha-obrigatoria" replace />;
  }

  // Se tem senha temporária E JÁ ESTÁ na tela de trocar senha, renderiza o componente da rota
  return <Outlet />;
};