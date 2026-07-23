import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Building2, Users, LogOut, ShieldCheck } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export const Sidebar = () => {
  const { user, logout } = useAuth();

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col h-screen sticky top-0">
      {/* Brand Header */}
      <div className="p-6 border-b border-slate-800 flex items-center gap-3">
        <div className="p-2 bg-indigo-600 rounded-xl text-white">
          <ShieldCheck size={22} />
        </div>
        <div>
          <h2 className="font-bold text-white tracking-tight">Start Admin</h2>
          <p className="text-xs text-slate-400">Painel do Sistema</p>
        </div>
      </div>

      {/* Menu Principal */}
      <nav className="flex-1 p-4 space-y-1.5">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
              isActive
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`
          }
        >
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/clientes"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
              isActive
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`
          }
        >
          <Building2 size={18} />
          <span>Clientes</span>
        </NavLink>

        {/* Novo Item: Gestão de Usuários */}
        <NavLink
          to="/usuarios"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
              isActive
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`
          }
        >
          <Users size={18} />
          <span>Usuários</span>
        </NavLink>
      </nav>

      {/* Perfil & Logout */}
      <div className="p-4 border-t border-slate-800 space-y-3">
        <div className="flex items-center justify-between px-2">
          <div>
            <p className="text-xs font-semibold text-white truncate max-w-[130px]">
              {user?.nome || 'Administrador'}
            </p>
            <p className="text-[10px] text-slate-400 truncate max-w-[130px]">
              {user?.email}
            </p>
          </div>
          <button
            onClick={logout}
            className="text-slate-500 hover:text-rose-400 p-2 rounded-lg transition-colors cursor-pointer"
            title="Sair do sistema"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </aside>
  );
};