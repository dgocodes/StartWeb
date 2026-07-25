// // import { useState, useEffect } from "react";
// // import type { FormEvent } from "react";
// // import { api } from "../api/client";
// // import type {
// //   ClienteResponse,
// //   CreateClienteRequest,
// //   BrasilApiCnpjResponse,
// //   CreateContatoRequest,
// // } from "../types";
// // import { SetorContato } from "../types";
// // import {
// //   Users,
// //   Plus,
// //   Search,
// //   Building2,
// //   Mail,
// //   Loader2,
// //   X,
// //   Trash2,
// //   CheckCircle,
// //   AlertTriangle,
// //   UserPlus,
// // } from "lucide-react";

// // export const ClientesPage = () => {
// //   const [clientes, setClientes] = useState<ClienteResponse[]>([]);
// //   const [isLoading, setIsLoading] = useState(true);
// //   const [isModalOpen, setIsModalOpen] = useState(false);
// //   const [isSearchingCnpj, setIsSearchingCnpj] = useState(false);
// //   const [isSaving, setIsSaving] = useState(false);
// //   const [deletingId, setDeletingId] = useState<string | null>(null);

// //   // Form State - Dados do Cliente
// //   const [cnpjInput, setCnpjInput] = useState("");
// //   const [razaoSocial, setRazaoSocial] = useState("");
// //   const [nomeFantasia, setNomeFantasia] = useState("");
// //   const [codigoAmazon, setCodigoAmazon] = useState("");
// //   const [situacaoCadastral, setSituacaoCadastral] = useState<string | null>(
// //     null,
// //   );

// //   // Form State - Novo Contato Temporário
// //   const [tempNome, setTempNome] = useState("");
// //   const [tempEmail, setTempEmail] = useState("");
// //   const [tempTelefone, setTempTelefone] = useState("");
// //   const [tempSetor, setTempSetor] = useState<SetorContato>(SetorContato.Geral);

// //   // Lista final de contatos adicionados na Grid do Modal
// //   const [contatos, setContatos] = useState<CreateContatoRequest[]>([]);

// //   // Busca os clientes na API .NET
// //   const fetchClientes = async () => {
// //     try {
// //       setIsLoading(true);
// //       const response = await api.get<ClienteResponse[]>("/clientes");
// //       setClientes(response.data);
// //     } catch (error) {
// //       console.error("Erro ao carregar clientes:", error);
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchClientes();
// //   }, []);

// //   // Função para Deletar Cliente
// //   const handleDeleteCliente = async (id: string, nome: string) => {
// //     const confirm = window.confirm(
// //       `Tem certeza que deseja apagar o cliente "${nome}"?`,
// //     );
// //     if (!confirm) return;

// //     try {
// //       setDeletingId(id);
// //       await api.delete(`/clientes/${id}`);

// //       // Atualiza a lista removendo o cliente deletado
// //       setClientes((prev) => prev.filter((cliente) => cliente.id !== id));
// //     } catch (error) {
// //       console.error("Erro ao apagar cliente:", error);
// //       alert(
// //         "Não foi possível excluir o cliente. Verifique se ele possui vínculos.",
// //       );
// //     } finally {
// //       setDeletingId(null);
// //     }
// //   };

// //   // Consulta CNPJ na BrasilAPI
// //   const handleConsultarCnpj = async () => {
// //     const cleanCnpj = cnpjInput.replace(/\D/g, "");
// //     if (cleanCnpj.length !== 14) {
// //       alert("Informe um CNPJ válido com 14 dígitos.");
// //       return;
// //     }

// //     try {
// //       setIsSearchingCnpj(true);
// //       const response = await api.get<BrasilApiCnpjResponse>(
// //         `/clientes/cnpj/${cleanCnpj}`,
// //       );

// //       setRazaoSocial(response.data.razao_social || "");
// //       setNomeFantasia(
// //         response.data.nome_fantasia || response.data.razao_social || "",
// //       );
// //       setSituacaoCadastral(
// //         response.data.descricao_situacao_cadastral || "ATIVA",
// //       );

// //       if (response.data.ddd_telefone_1) {
// //         setTempTelefone(response.data.ddd_telefone_1);
// //       }
// //     } catch (error) {
// //       console.error("Erro ao consultar CNPJ:", error);
// //       alert("Não foi possível buscar o CNPJ informado.");
// //     } finally {
// //       setIsSearchingCnpj(false);
// //     }
// //   };

// //   // Adiciona o contato do formulário na Grid do Modal
// //   const handleAddContatoGrid = () => {
// //     if (!tempNome.trim() || !tempEmail.trim()) {
// //       alert("Preencha ao menos o Nome e E-mail do contato.");
// //       return;
// //     }

// //     const novoContato: CreateContatoRequest = {
// //       nome: tempNome,
// //       email: tempEmail,
// //       telefone: tempTelefone,
// //       setor: tempSetor,
// //     };

// //     setContatos((prev) => [...prev, novoContato]);

// //     setTempNome("");
// //     setTempEmail("");
// //     setTempTelefone("");
// //     setTempSetor(SetorContato.Geral);
// //   };

// //   // Remove um contato da Grid do Modal
// //   const handleRemoveContatoGrid = (index: number) => {
// //     setContatos((prev) => prev.filter((_, i) => i !== index));
// //   };

// //   // Envio do Form
// //   const handleSubmit = async (e: FormEvent) => {
// //     e.preventDefault();

// //     if (contatos.length === 0) {
// //       alert("Adicione pelo menos um contato na grid antes de salvar.");
// //       return;
// //     }

// //     setIsSaving(true);

// //     const payload: CreateClienteRequest = {
// //       razaoSocial,
// //       nomeFantasia,
// //       cnpj: cnpjInput.replace(/\D/g, ""),
// //       codigoAmazon,
// //       contatos,
// //     };

// //     try {
// //       await api.post("/clientes", payload);
// //       setIsModalOpen(false);
// //       resetForm();
// //       fetchClientes();
// //     } catch (error) {
// //       console.error("Erro ao criar cliente:", error);
// //       alert("Erro ao salvar cliente. Verifique os dados.");
// //     } finally {
// //       setIsSaving(false);
// //     }
// //   };

// //   const resetForm = () => {
// //     setCnpjInput("");
// //     setRazaoSocial("");
// //     setNomeFantasia("");
// //     setCodigoAmazon("");
// //     setSituacaoCadastral(null);
// //     setTempNome("");
// //     setTempEmail("");
// //     setTempTelefone("");
// //     setTempSetor(SetorContato.Geral);
// //     setContatos([]);
// //   };

// //   return (
// //     <div className="space-y-6 w-full px-4 sm:px-6 lg:px-8">
// //       {/* Header */}
// //       <div className="flex items-center justify-between">
// //         <div>
// //           <h1 className="text-2xl font-bold text-white tracking-tight">
// //             Gestão de Clientes
// //           </h1>
// //           <p className="text-sm text-slate-400 mt-1">
// //             Visualize e cadastre os clientes da sua base.
// //           </p>
// //         </div>

// //         <button
// //           onClick={() => {
// //             resetForm();
// //             setIsModalOpen(true);
// //           }}
// //           className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center gap-2 shadow-lg shadow-indigo-600/20 cursor-pointer"
// //         >
// //           <Plus size={18} />
// //           <span>Novo Cliente</span>
// //         </button>
// //       </div>

// //       {/* Tabela Principal de Clientes */}
// //       <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
// //         {isLoading ? (
// //           <div className="p-12 text-center text-slate-400 flex flex-col items-center justify-center gap-3">
// //             <Loader2 className="animate-spin text-indigo-500" size={32} />
// //             <span>Carregando clientes...</span>
// //           </div>
// //         ) : clientes.length === 0 ? (
// //           <div className="p-12 text-center text-slate-500">
// //             Nenhum cliente cadastrado ainda. Clique em "Novo Cliente" para
// //             começar.
// //           </div>
// //         ) : (
// //           <div className="overflow-x-auto">
// //             <table className="w-full text-left text-sm text-slate-300">
// //               <thead className="bg-slate-950/50 text-xs uppercase tracking-wider text-slate-400 border-b border-slate-800">
// //                 <tr>
// //                   <th className="px-6 py-4">Empresa</th>
// //                   <th className="px-6 py-4">CNPJ</th>
// //                   <th className="px-6 py-4">Contatos</th>
// //                   <th className="px-6 py-4">Data de Cadastro</th>
// //                   <th className="px-6 py-4 text-right">Ações</th>
// //                 </tr>
// //               </thead>
// //               <tbody className="divide-y divide-slate-800/60">
// //                 {clientes.map((cliente) => (
// //                   <tr
// //                     key={cliente.id}
// //                     className="hover:bg-slate-800/30 transition-colors"
// //                   >
// //                     <td className="px-6 py-4">
// //                       <div className="flex items-center gap-3">
// //                         <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
// //                           <Building2 size={20} />
// //                         </div>
// //                         <div>
// //                           <div className="font-semibold text-white">
// //                             {cliente.nomeFantasia || cliente.razaoSocial}
// //                           </div>
// //                           <div className="text-xs text-slate-400">
// //                             {cliente.razaoSocial}
// //                           </div>
// //                         </div>
// //                       </div>
// //                     </td>
// //                     <td className="px-6 py-4 font-mono text-xs text-slate-400">
// //                       {cliente.cnpj}
// //                     </td>
// //                     <td className="px-6 py-4">
// //                       {cliente.contatos && cliente.contatos.length > 0 ? (
// //                         <div className="space-y-1">
// //                           <div className="text-xs font-medium text-slate-200">
// //                             {cliente.contatos[0].nome}{" "}
// //                             {cliente.contatos.length > 1 && (
// //                               <span className="text-indigo-400 font-normal">
// //                                 (+{cliente.contatos.length - 1})
// //                               </span>
// //                             )}
// //                           </div>
// //                           <div className="text-xs text-slate-400 flex items-center gap-2">
// //                             <Mail size={12} /> {cliente.contatos[0].email}
// //                           </div>
// //                         </div>
// //                       ) : (
// //                         <span className="text-xs text-slate-500">
// //                           Sem contatos
// //                         </span>
// //                       )}
// //                     </td>
// //                     <td className="px-6 py-4 text-xs text-slate-400">
// //                       {new Date(cliente.dataCriacao).toLocaleDateString(
// //                         "pt-BR",
// //                       )}
// //                     </td>
// //                     <td className="px-6 py-4 text-right">
// //                       <button
// //                         type="button"
// //                         onClick={() =>
// //                           handleDeleteCliente(
// //                             cliente.id,
// //                             cliente.nomeFantasia || cliente.razaoSocial,
// //                           )
// //                         }
// //                         disabled={deletingId === cliente.id}
// //                         className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
// //                         title="Deletar cliente"
// //                       >
// //                         {deletingId === cliente.id ? (
// //                           <Loader2
// //                             className="animate-spin text-rose-400"
// //                             size={18}
// //                           />
// //                         ) : (
// //                           <Trash2 size={18} />
// //                         )}
// //                       </button>
// //                     </td>
// //                   </tr>
// //                 ))}
// //               </tbody>
// //             </table>
// //           </div>
// //         )}
// //       </div>

// //       {/* Modal de Cadastro */}
// //       {isModalOpen && (
// //         <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
// //           <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-3xl p-6 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
// //             <div className="flex items-center justify-between border-b border-slate-800 pb-4 sticky top-0 bg-slate-900 z-10">
// //               <h2 className="text-xl font-bold text-white flex items-center gap-2">
// //                 <Users className="text-indigo-400" size={22} />
// //                 <span>Cadastrar Novo Cliente</span>
// //               </h2>
// //               <button
// //                 onClick={() => setIsModalOpen(false)}
// //                 className="text-slate-400 hover:text-white cursor-pointer"
// //               >
// //                 <X size={20} />
// //               </button>
// //             </div>

// //             <form onSubmit={handleSubmit} className="space-y-6">
// //               {/* Seção 1: Dados da Empresa */}
// //               <div className="space-y-4">
// //                 <div className="space-y-1">
// //                   <label className="text-xs font-medium text-slate-300">
// //                     CNPJ
// //                   </label>
// //                   <div className="flex gap-2">
// //                     <input
// //                       type="text"
// //                       required
// //                       value={cnpjInput}
// //                       onChange={(e) => setCnpjInput(e.target.value)}
// //                       placeholder="00.000.000/0000-00"
// //                       className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500"
// //                     />
// //                     <button
// //                       type="button"
// //                       onClick={handleConsultarCnpj}
// //                       disabled={isSearchingCnpj}
// //                       className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-xl text-sm font-medium transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-50"
// //                     >
// //                       {isSearchingCnpj ? (
// //                         <Loader2 className="animate-spin" size={16} />
// //                       ) : (
// //                         <Search size={16} />
// //                       )}
// //                       <span>Buscar CNPJ</span>
// //                     </button>
// //                   </div>
// //                 </div>

// //                 {/* Badge da Situação Cadastral */}
// //                 {situacaoCadastral && (
// //                   <div className="flex items-center gap-2">
// //                     <span className="text-xs text-slate-400">
// //                       Situação Cadastral:
// //                     </span>
// //                     {situacaoCadastral.toUpperCase() === "ATIVA" ? (
// //                       <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
// //                         <CheckCircle size={14} />
// //                         {situacaoCadastral}
// //                       </span>
// //                     ) : (
// //                       <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20">
// //                         <AlertTriangle size={14} />
// //                         {situacaoCadastral}
// //                       </span>
// //                     )}
// //                   </div>
// //                 )}

// //                 {/* Razão Social e Nome Fantasia */}
// //                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// //                   <div className="space-y-1">
// //                     <label className="text-xs font-medium text-slate-300">
// //                       Razão Social
// //                     </label>
// //                     <input
// //                       type="text"
// //                       required
// //                       value={razaoSocial}
// //                       onChange={(e) => setRazaoSocial(e.target.value)}
// //                       className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
// //                     />
// //                   </div>
// //                   <div className="space-y-1">
// //                     <label className="text-xs font-medium text-slate-300">
// //                       Nome Fantasia
// //                     </label>
// //                     <input
// //                       type="text"
// //                       required
// //                       value={nomeFantasia}
// //                       onChange={(e) => setNomeFantasia(e.target.value)}
// //                       className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
// //                     />
// //                   </div>
// //                 </div>
// //               </div>

// //               <hr className="border-slate-800 my-4" />

// //               {/* Seção 2: Integração Amazon */}
// //               <div className="space-y-3 bg-slate-950/50 p-4 border border-slate-800/80 rounded-2xl">
// //                 <h4 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">
// //                   Integração Amazon
// //                 </h4>

// //                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// //                   <div className="space-y-1">
// //                     <label className="text-xs text-slate-400">
// //                       Código Amazon
// //                     </label>

// //                     <input
// //                       type="text"
// //                       required
// //                       value={codigoAmazon}
// //                       onChange={(e) => setCodigoAmazon(e.target.value)}
// //                       placeholder="Ex: AMZ12345"
// //                       maxLength={30}
// //                       className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
// //                     />
// //                   </div>
// //                 </div>
// //               </div>

// //               <hr className="border-slate-800 my-4" />

// //               {/* Seção 3: Adicionar Novo Contato */}
// //               <div className="space-y-3 bg-slate-950/50 p-4 border border-slate-800/80 rounded-2xl">
// //                 <h4 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">
// //                   Novo Contato
// //                 </h4>

// //                 <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
// //                   <div className="space-y-1">
// //                     <label className="text-xs text-slate-400">Nome</label>
// //                     <input
// //                       type="text"
// //                       value={tempNome}
// //                       onChange={(e) => setTempNome(e.target.value)}
// //                       placeholder="Ex: Carlos Oliveira"
// //                       className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
// //                     />
// //                   </div>
// //                   <div className="space-y-1">
// //                     <label className="text-xs text-slate-400">E-mail</label>
// //                     <input
// //                       type="email"
// //                       value={tempEmail}
// //                       onChange={(e) => setTempEmail(e.target.value)}
// //                       placeholder="carlos@empresa.com"
// //                       className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
// //                     />
// //                   </div>
// //                   <div className="space-y-1">
// //                     <label className="text-xs text-slate-400">Telefone</label>
// //                     <input
// //                       type="text"
// //                       value={tempTelefone}
// //                       onChange={(e) => setTempTelefone(e.target.value)}
// //                       placeholder="(11) 99999-9999"
// //                       className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
// //                     />
// //                   </div>
// //                   <div className="space-y-1">
// //                     <label className="text-xs text-slate-400">Setor</label>
// //                     <select
// //                       value={tempSetor}
// //                       onChange={(e) =>
// //                         setTempSetor(e.target.value as SetorContato)
// //                       }
// //                       className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
// //                     >
// //                       <option value={SetorContato.Geral}>Geral</option>
// //                       <option value={SetorContato.Financeiro}>
// //                         Financeiro
// //                       </option>
// //                       <option value={SetorContato.Comercial}>Comercial</option>
// //                     </select>
// //                   </div>
// //                 </div>

// //                 <div className="flex justify-end pt-2">
// //                   <button
// //                     type="button"
// //                     onClick={handleAddContatoGrid}
// //                     className="bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer"
// //                   >
// //                     <UserPlus size={16} />
// //                     <span>Adicionar à Lista</span>
// //                   </button>
// //                 </div>
// //               </div>

// //               {/* Seção 3: Grid de Contatos Adicionados */}
// //               <div className="space-y-2">
// //                 <div className="flex items-center justify-between">
// //                   <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
// //                     Contatos Adicionados ({contatos.length})
// //                   </h4>
// //                 </div>

// //                 <div className="border border-slate-800 rounded-xl overflow-hidden bg-slate-950/40">
// //                   {contatos.length === 0 ? (
// //                     <div className="p-6 text-center text-xs text-slate-500">
// //                       Nenhum contato adicionado ainda. Preencha os campos acima
// //                       e clique em "Adicionar à Lista".
// //                     </div>
// //                   ) : (
// //                     <table className="w-full text-left text-xs text-slate-300">
// //                       <thead className="bg-slate-900 text-slate-400 border-b border-slate-800">
// //                         <tr>
// //                           <th className="px-4 py-2.5">Nome</th>
// //                           <th className="px-4 py-2.5">E-mail</th>
// //                           <th className="px-4 py-2.5">Telefone</th>
// //                           <th className="px-4 py-2.5">Setor</th>
// //                           <th className="px-4 py-2.5 text-right">Ação</th>
// //                         </tr>
// //                       </thead>
// //                       <tbody className="divide-y divide-slate-800/50">
// //                         {contatos.map((contato, idx) => (
// //                           <tr
// //                             key={idx}
// //                             className="hover:bg-slate-900/40 transition-colors"
// //                           >
// //                             <td className="px-4 py-2.5 font-medium text-white">
// //                               {contato.nome}
// //                             </td>
// //                             <td className="px-4 py-2.5 text-slate-400">
// //                               {contato.email}
// //                             </td>
// //                             <td className="px-4 py-2.5 text-slate-400">
// //                               {contato.telefone || "-"}
// //                             </td>
// //                             <td className="px-4 py-2.5">
// //                               <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 text-[10px] font-medium border border-slate-700">
// //                                 {contato.setor}
// //                               </span>
// //                             </td>
// //                             <td className="px-4 py-2.5 text-right">
// //                               <button
// //                                 type="button"
// //                                 onClick={() => handleRemoveContatoGrid(idx)}
// //                                 className="text-slate-500 hover:text-rose-400 transition-colors p-1 cursor-pointer"
// //                                 title="Remover contato"
// //                               >
// //                                 <Trash2 size={15} />
// //                               </button>
// //                             </td>
// //                           </tr>
// //                         ))}
// //                       </tbody>
// //                     </table>
// //                   )}
// //                 </div>
// //               </div>

// //               {/* Botões de Ação Final */}
// //               <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
// //                 <button
// //                   type="button"
// //                   onClick={() => setIsModalOpen(false)}
// //                   className="px-4 py-2 rounded-xl text-sm font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
// //                 >
// //                   Cancelar
// //                 </button>
// //                 <button
// //                   type="submit"
// //                   disabled={isSaving || contatos.length === 0}
// //                   className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
// //                 >
// //                   {isSaving && <Loader2 className="animate-spin" size={16} />}
// //                   <span>Salvar Cliente</span>
// //                 </button>
// //               </div>
// //             </form>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };


// import { useState, useEffect } from "react";
// import type { FormEvent } from "react";
// import { api } from "../api/client";
// import type {
//   ClienteResponse,
//   CreateClienteRequest,
//   BrasilApiCnpjResponse,
//   CreateContatoRequest,
// } from "../types";
// import { SetorContato } from "../types";
// import {
//   Users,
//   Plus,
//   Search,
//   Building2,
//   Mail,
//   Loader2,
//   X,
//   Trash2,
//   CheckCircle,
//   AlertTriangle,
//   UserPlus,
//   ShoppingBag,
// } from "lucide-react";

// export const ClientesPage = () => {
//   const [clientes, setClientes] = useState<ClienteResponse[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isSearchingCnpj, setIsSearchingCnpj] = useState(false);
//   const [isSaving, setIsSaving] = useState(false);
//   const [deletingId, setDeletingId] = useState<string | null>(null);

//   // Form State - Dados do Cliente
//   const [cnpjInput, setCnpjInput] = useState("");
//   const [razaoSocial, setRazaoSocial] = useState("");
//   const [nomeFantasia, setNomeFantasia] = useState("");
//   const [situacaoCadastral, setSituacaoCadastral] = useState<string | null>(
//     null,
//   );

//   // Form State - Integração Amazon
//   const [codigoAmazon, setCodigoAmazon] = useState("");
//   const [vendorCode, setVendorCode] = useState("");
//   const [marketplaceId, setMarketplaceId] = useState("A2Q3Y263D00KWC"); // Padrão Brasil (A2Q3Y263D00KWC)
//   const [merchantId, setMerchantId] = useState("");

//   // Form State - Novo Contato Temporário
//   const [tempNome, setTempNome] = useState("");
//   const [tempEmail, setTempEmail] = useState("");
//   const [tempTelefone, setTempTelefone] = useState("");
//   const [tempSetor, setTempSetor] = useState<SetorContato>(SetorContato.Geral);

//   // Lista final de contatos adicionados na Grid do Modal
//   const [contatos, setContatos] = useState<CreateContatoRequest[]>([]);

//   // Busca os clientes na API .NET
//   const fetchClientes = async () => {
//     try {
//       setIsLoading(true);
//       const response = await api.get<ClienteResponse[]>("/clientes");
//       setClientes(response.data);
//     } catch (error) {
//       console.error("Erro ao carregar clientes:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchClientes();
//   }, []);

//   // Função para Deletar Cliente
//   const handleDeleteCliente = async (id: string, nome: string) => {
//     const confirm = window.confirm(
//       `Tem certeza que deseja apagar o cliente "${nome}"?`,
//     );
//     if (!confirm) return;

//     try {
//       setDeletingId(id);
//       await api.delete(`/clientes/${id}`);

//       // Atualiza a lista removendo o cliente deletado
//       setClientes((prev) => prev.filter((cliente) => cliente.id !== id));
//     } catch (error) {
//       console.error("Erro ao apagar cliente:", error);
//       alert(
//         "Não foi possível excluir o cliente. Verifique se ele possui vínculos.",
//       );
//     } finally {
//       setDeletingId(null);
//     }
//   };

//   // Consulta CNPJ na BrasilAPI
//   const handleConsultarCnpj = async () => {
//     const cleanCnpj = cnpjInput.replace(/\D/g, "");
//     if (cleanCnpj.length !== 14) {
//       alert("Informe um CNPJ válido com 14 dígitos.");
//       return;
//     }

//     try {
//       setIsSearchingCnpj(true);
//       const response = await api.get<BrasilApiCnpjResponse>(
//         `/clientes/cnpj/${cleanCnpj}`,
//       );

//       setRazaoSocial(response.data.razao_social || "");
//       setNomeFantasia(
//         response.data.nome_fantasia || response.data.razao_social || "",
//       );
//       setSituacaoCadastral(
//         response.data.descricao_situacao_cadastral || "ATIVA",
//       );

//       if (response.data.ddd_telefone_1) {
//         setTempTelefone(response.data.ddd_telefone_1);
//       }
//     } catch (error) {
//       console.error("Erro ao consultar CNPJ:", error);
//       alert("Não foi possível buscar o CNPJ informado.");
//     } finally {
//       setIsSearchingCnpj(false);
//     }
//   };

//   // Adiciona o contato do formulário na Grid do Modal
//   const handleAddContatoGrid = () => {
//     if (!tempNome.trim() || !tempEmail.trim()) {
//       alert("Preencha ao menos o Nome e E-mail do contato.");
//       return;
//     }

//     const novoContato: CreateContatoRequest = {
//       nome: tempNome,
//       email: tempEmail,
//       telefone: tempTelefone,
//       setor: tempSetor,
//     };

//     setContatos((prev) => [...prev, novoContato]);

//     setTempNome("");
//     setTempEmail("");
//     setTempTelefone("");
//     setTempSetor(SetorContato.Geral);
//   };

//   // Remove um contato da Grid do Modal
//   const handleRemoveContatoGrid = (index: number) => {
//     setContatos((prev) => prev.filter((_, i) => i !== index));
//   };

//   // Envio do Form
//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();

//     if (contatos.length === 0) {
//       alert("Adicione pelo menos um contato na grid antes de salvar.");
//       return;
//     }

//     setIsSaving(true);

//     const payload: CreateClienteRequest = {
//       razaoSocial,
//       nomeFantasia,
//       cnpj: cnpjInput.replace(/\D/g, ""),
//       codigoAmazon,
//       // vendorCode,
//       // marketplaceId,
//       // merchantId,
//       contatos,
//     };

//     try {
//       await api.post("/clientes", payload);
//       setIsModalOpen(false);
//       resetForm();
//       fetchClientes();
//     } catch (error) {
//       console.error("Erro ao criar cliente:", error);
//       alert("Erro ao salvar cliente. Verifique os dados.");
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   const resetForm = () => {
//     setCnpjInput("");
//     setRazaoSocial("");
//     setNomeFantasia("");
//     setSituacaoCadastral(null);
//     setCodigoAmazon("");
//     setVendorCode("");
//     setMarketplaceId("A2Q3Y263D00KWC");
//     setMerchantId("");
//     setTempNome("");
//     setTempEmail("");
//     setTempTelefone("");
//     setTempSetor(SetorContato.Geral);
//     setContatos([]);
//   };

//   return (
//     <div className="space-y-6 w-full px-4 sm:px-6 lg:px-8">
//       {/* Header */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-2xl font-bold text-white tracking-tight">
//             Gestão de Clientes
//           </h1>
//           <p className="text-sm text-slate-400 mt-1">
//             Visualize e cadastre os clientes da sua base.
//           </p>
//         </div>

//         <button
//           onClick={() => {
//             resetForm();
//             setIsModalOpen(true);
//           }}
//           className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center gap-2 shadow-lg shadow-indigo-600/20 cursor-pointer"
//         >
//           <Plus size={18} />
//           <span>Novo Cliente</span>
//         </button>
//       </div>

//       {/* Tabela Principal de Clientes */}
//       <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
//         {isLoading ? (
//           <div className="p-12 text-center text-slate-400 flex flex-col items-center justify-center gap-3">
//             <Loader2 className="animate-spin text-indigo-500" size={32} />
//             <span>Carregando clientes...</span>
//           </div>
//         ) : clientes.length === 0 ? (
//           <div className="p-12 text-center text-slate-500">
//             Nenhum cliente cadastrado ainda. Clique em "Novo Cliente" para
//             começar.
//           </div>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="w-full text-left text-sm text-slate-300">
//               <thead className="bg-slate-950/50 text-xs uppercase tracking-wider text-slate-400 border-b border-slate-800">
//                 <tr>
//                   <th className="px-6 py-4">Empresa</th>
//                   <th className="px-6 py-4">CNPJ</th>
//                   <th className="px-6 py-4">Contatos</th>
//                   <th className="px-6 py-4">Data de Cadastro</th>
//                   <th className="px-6 py-4 text-right">Ações</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-slate-800/60">
//                 {clientes.map((cliente) => (
//                   <tr
//                     key={cliente.id}
//                     className="hover:bg-slate-800/30 transition-colors"
//                   >
//                     <td className="px-6 py-4">
//                       <div className="flex items-center gap-3">
//                         <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
//                           <Building2 size={20} />
//                         </div>
//                         <div>
//                           <div className="font-semibold text-white">
//                             {cliente.nomeFantasia || cliente.razaoSocial}
//                           </div>
//                           <div className="text-xs text-slate-400">
//                             {cliente.razaoSocial}
//                           </div>
//                         </div>
//                       </div>
//                     </td>
//                     <td className="px-6 py-4 font-mono text-xs text-slate-400">
//                       {cliente.cnpj}
//                     </td>
//                     <td className="px-6 py-4">
//                       {cliente.contatos && cliente.contatos.length > 0 ? (
//                         <div className="space-y-1">
//                           <div className="text-xs font-medium text-slate-200">
//                             {cliente.contatos[0].nome}{" "}
//                             {cliente.contatos.length > 1 && (
//                               <span className="text-indigo-400 font-normal">
//                                 (+{cliente.contatos.length - 1})
//                               </span>
//                             )}
//                           </div>
//                           <div className="text-xs text-slate-400 flex items-center gap-2">
//                             <Mail size={12} /> {cliente.contatos[0].email}
//                           </div>
//                         </div>
//                       ) : (
//                         <span className="text-xs text-slate-500">
//                           Sem contatos
//                         </span>
//                       )}
//                     </td>
//                     <td className="px-6 py-4 text-xs text-slate-400">
//                       {new Date(cliente.dataCriacao).toLocaleDateString(
//                         "pt-BR",
//                       )}
//                     </td>
//                     <td className="px-6 py-4 text-right">
//                       <button
//                         type="button"
//                         onClick={() =>
//                           handleDeleteCliente(
//                             cliente.id,
//                             cliente.nomeFantasia || cliente.razaoSocial,
//                           )
//                         }
//                         disabled={deletingId === cliente.id}
//                         className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
//                         title="Deletar cliente"
//                       >
//                         {deletingId === cliente.id ? (
//                           <Loader2
//                             className="animate-spin text-rose-400"
//                             size={18}
//                           />
//                         ) : (
//                           <Trash2 size={18} />
//                         )}
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>

//       {/* Modal de Cadastro */}
//       {isModalOpen && (
//         <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
//           <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-3xl p-6 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
//             <div className="flex items-center justify-between border-b border-slate-800 pb-4 sticky top-0 bg-slate-900 z-10">
//               <h2 className="text-xl font-bold text-white flex items-center gap-2">
//                 <Users className="text-indigo-400" size={22} />
//                 <span>Cadastrar Novo Cliente</span>
//               </h2>
//               <button
//                 onClick={() => setIsModalOpen(false)}
//                 className="text-slate-400 hover:text-white cursor-pointer"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             <form onSubmit={handleSubmit} className="space-y-6">
//               {/* Seção 1: Dados da Empresa */}
//               <div className="space-y-4">
//                 <div className="space-y-1">
//                   <label className="text-xs font-medium text-slate-300">
//                     CNPJ
//                   </label>
//                   <div className="flex gap-2">
//                     <input
//                       type="text"
//                       required
//                       value={cnpjInput}
//                       onChange={(e) => setCnpjInput(e.target.value)}
//                       placeholder="00.000.000/0000-00"
//                       className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500"
//                     />
//                     <button
//                       type="button"
//                       onClick={handleConsultarCnpj}
//                       disabled={isSearchingCnpj}
//                       className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-xl text-sm font-medium transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-50"
//                     >
//                       {isSearchingCnpj ? (
//                         <Loader2 className="animate-spin" size={16} />
//                       ) : (
//                         <Search size={16} />
//                       )}
//                       <span>Buscar CNPJ</span>
//                     </button>
//                   </div>
//                 </div>

//                 {/* Badge da Situação Cadastral */}
//                 {situacaoCadastral && (
//                   <div className="flex items-center gap-2">
//                     <span className="text-xs text-slate-400">
//                       Situação Cadastral:
//                     </span>
//                     {situacaoCadastral.toUpperCase() === "ATIVA" ? (
//                       <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
//                         <CheckCircle size={14} />
//                         {situacaoCadastral}
//                       </span>
//                     ) : (
//                       <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20">
//                         <AlertTriangle size={14} />
//                         {situacaoCadastral}
//                       </span>
//                     )}
//                   </div>
//                 )}

//                 {/* Razão Social e Nome Fantasia */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div className="space-y-1">
//                     <label className="text-xs font-medium text-slate-300">
//                       Razão Social
//                     </label>
//                     <input
//                       type="text"
//                       required
//                       value={razaoSocial}
//                       onChange={(e) => setRazaoSocial(e.target.value)}
//                       className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
//                     />
//                   </div>
//                   <div className="space-y-1">
//                     <label className="text-xs font-medium text-slate-300">
//                       Nome Fantasia
//                     </label>
//                     <input
//                       type="text"
//                       required
//                       value={nomeFantasia}
//                       onChange={(e) => setNomeFantasia(e.target.value)}
//                       className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <hr className="border-slate-800 my-4" />

//               {/* Seção 2: Integração Amazon */}
//               <div className="space-y-4 bg-slate-950/50 p-4 border border-slate-800/80 rounded-2xl">
//                 <div className="flex items-center gap-2 text-indigo-400">
//                   <ShoppingBag size={18} />
//                   <h4 className="text-xs font-semibold uppercase tracking-wider">
//                     Parâmetros de Integração Amazon
//                   </h4>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div className="space-y-1">
//                     <label className="text-xs text-slate-400">
//                       Código Amazon
//                     </label>
//                     <input
//                       type="text"
//                       required
//                       value={codigoAmazon}
//                       onChange={(e) => setCodigoAmazon(e.target.value)}
//                       placeholder="Ex: AMZ12345"
//                       maxLength={30}
//                       className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
//                     />
//                   </div>

//                   <div className="space-y-1">
//                     <label className="text-xs text-slate-400">
//                       Vendor Code (Vendor Central)
//                     </label>
//                     <input
//                       type="text"
//                       value={vendorCode}
//                       onChange={(e) => setVendorCode(e.target.value)}
//                       placeholder="Ex: ABCDE"
//                       className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
//                     />
//                   </div>

//                   <div className="space-y-1">
//                     <label className="text-xs text-slate-400">
//                       Marketplace ID
//                     </label>
//                     <input
//                       type="text"
//                       value={marketplaceId}
//                       onChange={(e) => setMarketplaceId(e.target.value)}
//                       placeholder="Ex: A2Q3Y263D00KWC"
//                       className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
//                     />
//                   </div>

//                   <div className="space-y-1">
//                     <label className="text-xs text-slate-400">
//                       Merchant ID / Seller ID
//                     </label>
//                     <input
//                       type="text"
//                       value={merchantId}
//                       onChange={(e) => setMerchantId(e.target.value)}
//                       placeholder="Ex: A1234567890XYZ"
//                       className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <hr className="border-slate-800 my-4" />

//               {/* Seção 3: Adicionar Novo Contato */}
//               <div className="space-y-3 bg-slate-950/50 p-4 border border-slate-800/80 rounded-2xl">
//                 <h4 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">
//                   Novo Contato
//                 </h4>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//                   <div className="space-y-1">
//                     <label className="text-xs text-slate-400">Nome</label>
//                     <input
//                       type="text"
//                       value={tempNome}
//                       onChange={(e) => setTempNome(e.target.value)}
//                       placeholder="Ex: Carlos Oliveira"
//                       className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
//                     />
//                   </div>
//                   <div className="space-y-1">
//                     <label className="text-xs text-slate-400">E-mail</label>
//                     <input
//                       type="email"
//                       value={tempEmail}
//                       onChange={(e) => setTempEmail(e.target.value)}
//                       placeholder="carlos@empresa.com"
//                       className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
//                     />
//                   </div>
//                   <div className="space-y-1">
//                     <label className="text-xs text-slate-400">Telefone</label>
//                     <input
//                       type="text"
//                       value={tempTelefone}
//                       onChange={(e) => setTempTelefone(e.target.value)}
//                       placeholder="(11) 99999-9999"
//                       className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
//                     />
//                   </div>
//                   <div className="space-y-1">
//                     <label className="text-xs text-slate-400">Setor</label>
//                     <select
//                       value={tempSetor}
//                       onChange={(e) =>
//                         setTempSetor(e.target.value as SetorContato)
//                       }
//                       className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
//                     >
//                       <option value={SetorContato.Geral}>Geral</option>
//                       <option value={SetorContato.Financeiro}>
//                         Financeiro
//                       </option>
//                       <option value={SetorContato.Comercial}>Comercial</option>
//                     </select>
//                   </div>
//                 </div>

//                 <div className="flex justify-end pt-2">
//                   <button
//                     type="button"
//                     onClick={handleAddContatoGrid}
//                     className="bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer"
//                   >
//                     <UserPlus size={16} />
//                     <span>Adicionar à Lista</span>
//                   </button>
//                 </div>
//               </div>

//               {/* Seção 4: Grid de Contatos Adicionados */}
//               <div className="space-y-2">
//                 <div className="flex items-center justify-between">
//                   <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
//                     Contatos Adicionados ({contatos.length})
//                   </h4>
//                 </div>

//                 <div className="border border-slate-800 rounded-xl overflow-hidden bg-slate-950/40">
//                   {contatos.length === 0 ? (
//                     <div className="p-6 text-center text-xs text-slate-500">
//                       Nenhum contato adicionado ainda. Preencha os campos acima
//                       e clique em "Adicionar à Lista".
//                     </div>
//                   ) : (
//                     <table className="w-full text-left text-xs text-slate-300">
//                       <thead className="bg-slate-900 text-slate-400 border-b border-slate-800">
//                         <tr>
//                           <th className="px-4 py-2.5">Nome</th>
//                           <th className="px-4 py-2.5">E-mail</th>
//                           <th className="px-4 py-2.5">Telefone</th>
//                           <th className="px-4 py-2.5">Setor</th>
//                           <th className="px-4 py-2.5 text-right">Ação</th>
//                         </tr>
//                       </thead>
//                       <tbody className="divide-y divide-slate-800/50">
//                         {contatos.map((contato, idx) => (
//                           <tr
//                             key={idx}
//                             className="hover:bg-slate-900/40 transition-colors"
//                           >
//                             <td className="px-4 py-2.5 font-medium text-white">
//                               {contato.nome}
//                             </td>
//                             <td className="px-4 py-2.5 text-slate-400">
//                               {contato.email}
//                             </td>
//                             <td className="px-4 py-2.5 text-slate-400">
//                               {contato.telefone || "-"}
//                             </td>
//                             <td className="px-4 py-2.5">
//                               <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 text-[10px] font-medium border border-slate-700">
//                                 {contato.setor}
//                               </span>
//                             </td>
//                             <td className="px-4 py-2.5 text-right">
//                               <button
//                                 type="button"
//                                 onClick={() => handleRemoveContatoGrid(idx)}
//                                 className="text-slate-500 hover:text-rose-400 transition-colors p-1 cursor-pointer"
//                                 title="Remover contato"
//                               >
//                                 <Trash2 size={15} />
//                               </button>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   )}
//                 </div>
//               </div>

//               {/* Botões de Ação Final */}
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
//                 <button
//                   type="button"
//                   onClick={() => setIsModalOpen(false)}
//                   className="px-4 py-2 rounded-xl text-sm font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
//                 >
//                   Cancelar
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={isSaving || contatos.length === 0}
//                   className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
//                 >
//                   {isSaving && <Loader2 className="animate-spin" size={16} />}
//                   <span>Salvar Cliente</span>
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client";
import type { ClienteResponse } from "../types";
import {
  Plus,
  Building2,
  Mail,
  Loader2,
  Trash2,
} from "lucide-react";

export const ClientesPage = () => {
  const navigate = useNavigate();
  const [clientes, setClientes] = useState<ClienteResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchClientes = async () => {
    try {
      setIsLoading(true);
      const response = await api.get<ClienteResponse[]>("/clientes");
      setClientes(response.data);
    } catch (error) {
      console.error("Erro ao carregar clientes:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchClientes();
  }, []);

  const handleDeleteCliente = async (id: string, nome: string) => {
    const confirm = window.confirm(
      `Tem certeza que deseja apagar o cliente "${nome}"?`
    );
    if (!confirm) return;

    try {
      setDeletingId(id);
      await api.delete(`/clientes/${id}`);
      setClientes((prev) => prev.filter((cliente) => cliente.id !== id));
    } catch (error) {
      console.error("Erro ao apagar cliente:", error);
      alert(
        "Não foi possível excluir o cliente. Verifique se ele possui vínculos."
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6 w-full px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Gestão de Clientes
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Visualize e gerencie os clientes cadastrados na sua base.
          </p>
        </div>

        <button
          onClick={() => navigate("/clientes/novo")}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center gap-2 shadow-lg shadow-indigo-600/20 cursor-pointer"
        >
          <Plus size={18} />
          <span>Novo Cliente</span>
        </button>
      </div>

      {/* Tabela Principal de Clientes */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        {isLoading ? (
          <div className="p-12 text-center text-slate-400 flex flex-col items-center justify-center gap-3">
            <Loader2 className="animate-spin text-indigo-500" size={32} />
            <span>Carregando clientes...</span>
          </div>
        ) : clientes.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            Nenhum cliente cadastrado ainda. Clique em "Novo Cliente" para
            começar.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-slate-950/50 text-xs uppercase tracking-wider text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="px-6 py-4">Empresa</th>
                  <th className="px-6 py-4">CNPJ</th>
                  <th className="px-6 py-4">Contatos</th>
                  <th className="px-6 py-4">Data de Cadastro</th>
                  <th className="px-6 py-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {clientes.map((cliente) => (
                  <tr
                    key={cliente.id}
                    className="hover:bg-slate-800/30 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                          <Building2 size={20} />
                        </div>
                        <div>
                          <div className="font-semibold text-white">
                            {cliente.nomeFantasia || cliente.razaoSocial}
                          </div>
                          <div className="text-xs text-slate-400">
                            {cliente.razaoSocial}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-slate-400">
                      {cliente.cnpj}
                    </td>
                    <td className="px-6 py-4">
                      {cliente.contatos && cliente.contatos.length > 0 ? (
                        <div className="space-y-1">
                          <div className="text-xs font-medium text-slate-200">
                            {cliente.contatos[0].nome}{" "}
                            {cliente.contatos.length > 1 && (
                              <span className="text-indigo-400 font-normal">
                                (+{cliente.contatos.length - 1})
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-slate-400 flex items-center gap-2">
                            <Mail size={12} /> {cliente.contatos[0].email}
                          </div>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-500">
                          Sem contatos
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-400">
                      {new Date(cliente.dataCriacao).toLocaleDateString(
                        "pt-BR"
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          handleDeleteCliente(
                            cliente.id,
                            cliente.nomeFantasia || cliente.razaoSocial
                          )
                        }
                        disabled={deletingId === cliente.id}
                        className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                        title="Deletar cliente"
                      >
                        {deletingId === cliente.id ? (
                          <Loader2
                            className="animate-spin text-rose-400"
                            size={18}
                          />
                        ) : (
                          <Trash2 size={18} />
                        )}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};