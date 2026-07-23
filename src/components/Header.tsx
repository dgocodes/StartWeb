import { useAuth } from '../contexts/AuthContext';
import { LogOut, User as UserIcon } from 'lucide-react';

export const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="h-16 bg-slate-900/50 backdrop-blur-md border-b border-slate-800 sticky top-0 z-10 px-8 flex items-center justify-between">
      <div className="text-sm font-medium text-slate-400">
        Bem-vindo ao painel
      </div>

      <div className="flex items-center gap-6">
        {/* Perfil do Usuário */}
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300">
            <UserIcon size={18} />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-slate-200">{user?.nome}</span>
            <span className="text-xs text-slate-400 capitalize">{user?.perfil}</span>
          </div>
        </div>

        <div className="h-6 w-[1px] bg-slate-800" />

        {/* Sair */}
        <button
          onClick={logout}
          className="flex items-center gap-2 text-sm text-slate-400 hover:text-rose-400 transition-colors py-2 px-3 rounded-lg hover:bg-slate-800/50 cursor-pointer"
          title="Sair da aplicação"
        >
          <LogOut size={16} />
          <span>Sair</span>
        </button>
      </div>
    </header>
  );
};