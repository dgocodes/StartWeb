import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { api } from '../api/client';
import type { UsuarioResponse, CreateUsuarioRequest, ClienteResponse } from '../types';
import { PerfilUsuario } from '../types';
import { Shield, Mail, Loader2, X, KeyRound, UserPlus, Building2 } from 'lucide-react';

export const UsuariosPage = () => {
  const [usuarios, setUsuarios] = useState<UsuarioResponse[]>([]);
  const [clientes, setClientes] = useState<ClienteResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Form State
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('Start@123'); // Senha padrão inicial sugerida
  const [perfil, setPerfil] = useState<PerfilUsuario>(PerfilUsuario.Funcionario);
  const [clienteId, setClienteId] = useState<string>('');

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [resUsuarios, resClientes] = await Promise.all([
        api.get<UsuarioResponse[]>('/usuarios'),
        api.get<ClienteResponse[]>('/clientes'),
      ]);
      setUsuarios(resUsuarios.data);
      setClientes(resClientes.data);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (perfil === PerfilUsuario.Cliente && !clienteId) {
      alert('Selecione a empresa vinculada para este usuário de perfil Cliente.');
      return;
    }

    setIsSaving(true);

    const payload: CreateUsuarioRequest = {
      nome,
      email,
      senha,
      perfil,
      clienteId: perfil === PerfilUsuario.Cliente ? clienteId : null,
    };

    try {
      await api.post('/usuarios', payload);
      alert('Usuário cadastrado com sucesso!');
      setIsModalOpen(false);
      resetForm();
      fetchData();
    } catch (error) {
      console.error('Erro ao criar usuário:', error);
      alert('Erro ao cadastrar usuário. Verifique se o e-mail já está em uso.');
    } finally {
      setIsSaving(false);
    }
  };

  const resetForm = () => {
    setNome('');
    setEmail('');
    setSenha('Start@123');
    setPerfil(PerfilUsuario.Funcionario);
    setClienteId('');
  };

  return (
    <div className="space-y-6 w-full px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Gestão de Usuários</h1>
          <p className="text-sm text-slate-400 mt-1">Gerencie os acessos e contas do sistema.</p>
        </div>

        <button
          onClick={() => {
            resetForm();
            setIsModalOpen(true);
          }}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center gap-2 shadow-lg shadow-indigo-600/20 cursor-pointer"
        >
          <UserPlus size={18} />
          <span>Novo Usuário</span>
        </button>
      </div>

      {/* Tabela de Usuários */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        {isLoading ? (
          <div className="p-12 text-center text-slate-400 flex flex-col items-center justify-center gap-3">
            <Loader2 className="animate-spin text-indigo-500" size={32} />
            <span>Carregando usuários...</span>
          </div>
        ) : usuarios.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            Nenhum usuário cadastrado.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-slate-950/50 text-xs uppercase tracking-wider text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="px-6 py-4">Usuário</th>
                  <th className="px-6 py-4">Perfil</th>
                  <th className="px-6 py-4">Vínculo Cliente</th>
                  <th className="px-6 py-4">Status Troca Senha</th>
                  <th className="px-6 py-4">Data Cadastro</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {usuarios.map((usr) => (
                  <tr key={usr.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                          <Shield size={20} />
                        </div>
                        <div>
                          <div className="font-semibold text-white">{usr.nome}</div>
                          <div className="text-xs text-slate-400 flex items-center gap-1.5">
                            <Mail size={12} /> {usr.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-800 text-indigo-300 border border-slate-700">
                        {usr.perfil}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs font-mono text-slate-400">
                      {usr.codigoCliente ? (
                        <span className="flex items-center gap-1 text-slate-300">
                          <Building2 size={14} className="text-indigo-400" />
                          {usr.codigoCliente}
                        </span>
                      ) : (
                        <span className="text-slate-600">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {usr.senhaTemporaria ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-medium">
                          <KeyRound size={12} /> Pendente Troca
                        </span>
                      ) : (
                        <span className="text-xs text-slate-500">Senha Alterada</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-400">
                      {new Date(usr.dataCriacao).toLocaleDateString('pt-BR')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal de Cadastro */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg p-6 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <UserPlus className="text-indigo-400" size={22} />
                <span>Novo Usuário</span>
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-300">Nome Completo</label>
                <input
                  type="text"
                  required
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Ex: Amanda Silva"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-300">E-mail de Acesso</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="amanda@empresa.com"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-300">Senha Inicial Temporária</label>
                <input
                  type="text"
                  required
                  minLength={6}
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  placeholder="Mínimo 6 caracteres"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 font-mono"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-300">Perfil de Acesso</label>
                  <select
                    value={perfil}
                    onChange={(e) => setPerfil(e.target.value as PerfilUsuario)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                  >
                    <option value={PerfilUsuario.Funcionario}>Funcionario</option>
                    <option value={PerfilUsuario.Admin}>Administrador</option>
                    <option value={PerfilUsuario.Cliente}>Cliente</option>
                  </select>
                </div>

                {/* Exibe o seletor de empresa APENAS quando o perfil for Cliente */}
                {perfil === PerfilUsuario.Cliente && (
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-amber-400">Empresa Cliente *</label>
                    <select
                      required
                      value={clienteId}
                      onChange={(e) => setClienteId(e.target.value)}
                      className="w-full bg-slate-950 border border-amber-500/40 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-amber-500"
                    >
                      <option value="">Selecione...</option>
                      {clientes.map((cli) => (
                        <option key={cli.id} value={cli.id}>
                          {cli.nomeFantasia || cli.razaoSocial}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-sm font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSaving && <Loader2 className="animate-spin" size={16} />}
                  <span>Cadastrar Usuário</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};