import { useAuth } from "../contexts/AuthContext";
import { Users, UserCheck, Shield, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export const DashboardPage = () => {
  const { user } = useAuth();

  const cards = [
    {
      title: "Total de Clientes",
      value: "12",
      icon: Users,
      color: "text-indigo-400",
      bg: "bg-indigo-500/10",
    },
    {
      title: "Contatos Ativos",
      value: "38",
      icon: UserCheck,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      title: "Perfil do Usuário",
      value: user?.perfil || "-",
      icon: Shield,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
    },
  ];

  return (
    <div className="space-y-6 w-full px-4 sm:px-6 lg:px-8">
      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Dashboard
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Olá,{" "}
            <span className="text-indigo-400 font-medium">{user?.nome}</span>!
            Acompanhe o resumo da sua aplicação.
          </p>
        </div>

        <Link
          to="/clientes"
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center gap-2 shadow-lg shadow-indigo-600/20"
        >
          <span>Gerenciar Clientes</span>
          <ArrowUpRight size={16} />
        </Link>
      </div>

      {/* Cards de Métricas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center gap-4"
            >
              <div className={`p-3.5 rounded-xl ${card.bg} ${card.color}`}>
                <Icon size={24} />
              </div>
              <div>
                <span className="text-xs font-medium text-slate-400 block">
                  {card.title}
                </span>
                <span className="text-xl font-bold text-white mt-1 block">
                  {card.value}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Seção de Atalhos / Info */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <h3 className="font-semibold text-white">Status da Conexão</h3>
        <p className="text-sm text-slate-400 leading-relaxed">
          Sua aplicação React está conectada via{" "}
          <code className="bg-slate-950 px-2 py-1 rounded text-indigo-400">
            Axios Interceptors
          </code>{" "}
          com a API em C# .NET. O token JWT e o Refresh Token estão ativos e
          operando em segundo plano.
        </p>
      </div>
    </div>
  );
};
