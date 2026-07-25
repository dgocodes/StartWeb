import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client";
import type {
  CreateClienteRequest,
  BrasilApiCnpjResponse,
  CreateContatoRequest,
} from "../types";
import { SetorContato } from "../types";
import {
  ArrowLeft,
  Search,
  Loader2,
  Trash2,
  CheckCircle,
  AlertTriangle,
  UserPlus,
  ShoppingBag,
  Save,
  Building2,
  Users,
  MapPin,
  Globe,
} from "lucide-react";

export const ClientesFormPage = () => {
  const navigate = useNavigate();

  const [isSearchingCnpj, setIsSearchingCnpj] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // 1. Dados da Receita / Empresa
  const [cnpjInput, setCnpjInput] = useState("");
  const [razaoSocial, setRazaoSocial] = useState("");
  const [nomeFantasia, setNomeFantasia] = useState("");
  const [situacaoCadastral, setSituacaoCadastral] = useState<string | null>(null);

  // Campos Adicionais retornados da BrasilAPI
  const [logradouro, setLogradouro] = useState("");
  const [numero, setNumero] = useState("");
  const [bairro, setBairro] = useState("");
  const [municipio, setMunicipio] = useState("");
  const [uf, setUf] = useState("");
  const [cep, setCep] = useState("");

  // 2. Parâmetros Amazon
  const [codigoAmazon, setCodigoAmazon] = useState("");
  const [vendorCode, setVendorCode] = useState("");
  const [marketplaceId, setMarketplaceId] = useState("A2Q3Y263D00KWC");
  const [merchantId, setMerchantId] = useState("");

  // 3. Contatos
  const [tempNome, setTempNome] = useState("");
  const [tempEmail, setTempEmail] = useState("");
  const [tempTelefone, setTempTelefone] = useState("");
  const [tempSetor, setTempSetor] = useState<SetorContato>(SetorContato.Geral);
  const [contatos, setContatos] = useState<CreateContatoRequest[]>([]);

  // Consulta CNPJ e auto-preenchimento
  const handleConsultarCnpj = async () => {
    const cleanCnpj = cnpjInput.replace(/\D/g, "");
    if (cleanCnpj.length !== 14) {
      alert("Informe um CNPJ válido com 14 dígitos.");
      return;
    }

    try {
      setIsSearchingCnpj(true);
      const response = await api.get<BrasilApiCnpjResponse>(
        `/clientes/cnpj/${cleanCnpj}`
      );

      const data = response.data;

      // Preenchimento automático dos dados principais
      setRazaoSocial(data.razao_social || "");
      setNomeFantasia(data.nome_fantasia || data.razao_social || "");
      setSituacaoCadastral(data.descricao_situacao_cadastral || "ATIVA");

      // Preenchimento automático do endereço completo
      setLogradouro(data.logradouro || "");
      setNumero(data.numero || "");
      setBairro(data.bairro || "");
      setMunicipio(data.municipio || "");
      setUf(data.uf || "");
      setCep(data.cep || "");

      // Preenchimento automático do telefone no contato temporário caso esteja vazio
      if (data.ddd_telefone_1 && !tempTelefone) {
        setTempTelefone(data.ddd_telefone_1);
      }
    } catch (error) {
      console.error("Erro ao consultar CNPJ:", error);
      alert("Não foi possível buscar o CNPJ informado.");
    } finally {
      setIsSearchingCnpj(false);
    }
  };

  const handleAddContatoGrid = () => {
    if (!tempNome.trim() || !tempEmail.trim()) {
      alert("Preencha ao menos o Nome e E-mail do contato.");
      return;
    }

    const novoContato: CreateContatoRequest = {
      nome: tempNome,
      email: tempEmail,
      telefone: tempTelefone,
      setor: tempSetor,
    };

    setContatos((prev) => [...prev, novoContato]);
    setTempNome("");
    setTempEmail("");
    setTempTelefone("");
    setTempSetor(SetorContato.Geral);
  };

  const handleRemoveContatoGrid = (index: number) => {
    setContatos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (contatos.length === 0) {
      alert("Adicione pelo menos um contato antes de salvar o cliente.");
      return;
    }

    setIsSaving(true);

    // Ajuste o payload conforme seu DTO do backend necessitar
    const payload: CreateClienteRequest & {
      logradouro?: string;
      numero?: string;
      bairro?: string;
      municipio?: string;
      uf?: string;
      cep?: string;
    } = {
      razaoSocial,
      nomeFantasia,
      cnpj: cnpjInput.replace(/\D/g, ""),
      codigoAmazon,
    //   vendorCode,
    //   marketplaceId,
    //   merchantId,
    //   logradouro,
    //   numero,
    //   bairro,
    //   municipio,
    //   uf,
    //   cep,
      contatos,
    };

    try {
      await api.post("/clientes", payload);
      navigate("/clientes");
    } catch (error) {
      console.error("Erro ao criar cliente:", error);
      alert("Erro ao salvar cliente. Verifique os dados.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-full mx-auto space-y-6 pb-20">
      {/* Topo / Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate("/clientes")}
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Novo Cadastro de Cliente
            </h1>
            <p className="text-xs text-slate-400">
              Digite o CNPJ para buscar os dados automaticamente na Receita Federal.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate("/clientes")}
            className="px-4 py-2.5 rounded-xl text-xs font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={isSaving || contatos.length === 0}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-indigo-600/20 disabled:opacity-50"
          >
            {isSaving ? (
              <Loader2 className="animate-spin" size={16} />
            ) : (
              <Save size={16} />
            )}
            <span>Salvar Cliente</span>
          </button>
        </div>
      </div>

      {/* Grid Principal: Form do lado esquerdo + Preview em Sidebar do lado direito */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Coluna Esquerda: Formulários Divididos em Blocos Claros (2 Colunas no Grid) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* BUSCA DE CNPJ E DADOS DE ENDEREÇO */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-indigo-400">
                  <Building2 size={18} />
                </div>
                <h2 className="text-base font-bold text-white">Dados da Empresa</h2>
              </div>

              {situacaoCadastral && (
                <div>
                  {situacaoCadastral.toUpperCase() === "ATIVA" ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      <CheckCircle size={13} />
                      {situacaoCadastral}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                      <AlertTriangle size={13} />
                      {situacaoCadastral}
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Input CNPJ */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-300">CNPJ *</label>
              <div className="flex gap-2.5">
                <input
                  type="text"
                  required
                  value={cnpjInput}
                  onChange={(e) => setCnpjInput(e.target.value)}
                  placeholder="00.000.000/0000-00"
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="button"
                  onClick={handleConsultarCnpj}
                  disabled={isSearchingCnpj}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl text-xs font-semibold transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-50 shadow-md shadow-indigo-600/20"
                >
                  {isSearchingCnpj ? (
                    <Loader2 className="animate-spin" size={16} />
                  ) : (
                    <Search size={16} />
                  )}
                  <span>Consultar Receita</span>
                </button>
              </div>
            </div>

            {/* Razão e Fantasia */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300">
                  Razão Social *
                </label>
                <input
                  type="text"
                  required
                  value={razaoSocial}
                  onChange={(e) => setRazaoSocial(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300">
                  Nome Fantasia *
                </label>
                <input
                  type="text"
                  required
                  value={nomeFantasia}
                  onChange={(e) => setNomeFantasia(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Bloco de Endereço Preenchido Automaticamente */}
            <div className="pt-2 border-t border-slate-800/60 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
                <MapPin size={15} className="text-indigo-400" />
                <span>Endereço Cadastral (Auto-preenchido)</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2 space-y-1">
                  <label className="text-[11px] text-slate-400">Logradouro</label>
                  <input
                    type="text"
                    value={logradouro}
                    onChange={(e) => setLogradouro(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400">Número</label>
                  <input
                    type="text"
                    value={numero}
                    onChange={(e) => setNumero(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400">Bairro</label>
                  <input
                    type="text"
                    value={bairro}
                    onChange={(e) => setBairro(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400">Município</label>
                  <input
                    type="text"
                    value={municipio}
                    onChange={(e) => setMunicipio(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400">UF</label>
                  <input
                    type="text"
                    value={uf}
                    onChange={(e) => setUf(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400">CEP</label>
                  <input
                    type="text"
                    value={cep}
                    onChange={(e) => setCep(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 font-mono"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* PARÂMETROS AMAZON */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
            <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
              <div className="p-2 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-indigo-400">
                <ShoppingBag size={18} />
              </div>
              <h2 className="text-base font-bold text-white">Parâmetros Amazon</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300">
                  Código Amazon *
                </label>
                <input
                  type="text"
                  required
                  value={codigoAmazon}
                  onChange={(e) => setCodigoAmazon(e.target.value)}
                  placeholder="Ex: AMZ12345"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300">Vendor Code</label>
                <input
                  type="text"
                  value={vendorCode}
                  onChange={(e) => setVendorCode(e.target.value)}
                  placeholder="Ex: ABCDE"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300">Marketplace ID</label>
                <input
                  type="text"
                  value={marketplaceId}
                  onChange={(e) => setMarketplaceId(e.target.value)}
                  placeholder="Ex: A2Q3Y263D00KWC"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300">Merchant / Seller ID</label>
                <input
                  type="text"
                  value={merchantId}
                  onChange={(e) => setMerchantId(e.target.value)}
                  placeholder="Ex: A1234567890XYZ"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 font-mono"
                />
              </div>
            </div>
          </div>

          {/* CONTATOS */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
            <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
              <div className="p-2 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-indigo-400">
                <Users size={18} />
              </div>
              <h2 className="text-base font-bold text-white">Pontos de Contato</h2>
            </div>

            <div className="bg-slate-950/70 p-4 border border-slate-800/80 rounded-xl space-y-3">
              <span className="text-xs font-semibold text-slate-300">
                Incluir Contato
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={tempNome}
                  onChange={(e) => setTempNome(e.target.value)}
                  placeholder="Nome do contato"
                  className="bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                />
                <input
                  type="email"
                  value={tempEmail}
                  onChange={(e) => setTempEmail(e.target.value)}
                  placeholder="E-mail"
                  className="bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                />
                <input
                  type="text"
                  value={tempTelefone}
                  onChange={(e) => setTempTelefone(e.target.value)}
                  placeholder="Telefone / Celular"
                  className="bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:border-indigo-500 font-mono"
                />
                <select
                  value={tempSetor}
                  onChange={(e) => setTempSetor(e.target.value as SetorContato)}
                  className="bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                >
                  <option value={SetorContato.Geral}>Setor: Geral</option>
                  <option value={SetorContato.Financeiro}>Setor: Financeiro</option>
                  <option value={SetorContato.Comercial}>Setor: Comercial</option>
                </select>
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={handleAddContatoGrid}
                  className="bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer"
                >
                  <UserPlus size={15} />
                  <span>Adicionar à Lista</span>
                </button>
              </div>
            </div>

            {/* Tabela de contatos salvos */}
            <div className="border border-slate-800 rounded-xl overflow-hidden bg-slate-950/40">
              {contatos.length === 0 ? (
                <div className="p-6 text-center text-xs text-slate-500">
                  Nenhum contato adicionado ainda.
                </div>
              ) : (
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-950/80 text-slate-400 border-b border-slate-800">
                    <tr>
                      <th className="px-4 py-2.5">Nome</th>
                      <th className="px-4 py-2.5">E-mail</th>
                      <th className="px-4 py-2.5">Setor</th>
                      <th className="px-4 py-2.5 text-right">Ação</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/50">
                    {contatos.map((contato, idx) => (
                      <tr key={idx} className="hover:bg-slate-900/40 transition-colors">
                        <td className="px-4 py-2.5 font-medium text-white">{contato.nome}</td>
                        <td className="px-4 py-2.5 text-slate-400">{contato.email}</td>
                        <td className="px-4 py-2.5">
                          <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 text-[10px] font-medium border border-slate-700">
                            {contato.setor}
                          </span>
                        </td>
                        <td className="px-4 py-2.5 text-right">
                          <button
                            type="button"
                            onClick={() => handleRemoveContatoGrid(idx)}
                            className="text-slate-500 hover:text-rose-400 transition-colors p-1 cursor-pointer"
                          >
                            <Trash2 size={15} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>

        {/* Coluna Direita: Card de Resumo do Cadastro em Tempo Real */}
        <aside className="lg:col-span-1 sticky top-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-2xl">
            <div className="border-b border-slate-800 pb-3 flex items-center gap-2">
              <Globe size={18} className="text-indigo-400" />
              <h3 className="text-sm font-bold text-white">Resumo do Cadastro</h3>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <span className="text-slate-500 block text-[11px]">Empresa</span>
                <p className="font-semibold text-white text-sm truncate">
                  {nomeFantasia || razaoSocial || "Nome da Empresa"}
                </p>
                <p className="text-slate-400 font-mono text-[11px] mt-0.5">
                  {cnpjInput || "CNPJ não informado"}
                </p>
              </div>

              {municipio && uf && (
                <div>
                  <span className="text-slate-500 block text-[11px]">Localização</span>
                  <p className="text-slate-300">
                    {municipio} - {uf}
                  </p>
                  <p className="text-slate-500 text-[11px]">
                    {logradouro} {numero ? `, ${numero}` : ""}
                  </p>
                </div>
              )}

              <div>
                <span className="text-slate-500 block text-[11px]">Código Amazon</span>
                <p className="font-mono text-indigo-400 font-medium">
                  {codigoAmazon || "Pendente"}
                </p>
              </div>

              <div>
                <span className="text-slate-500 block text-[11px]">Contatos Inclusos</span>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-lg font-bold text-white">{contatos.length}</span>
                  <span className="text-slate-400 text-[11px]">cadastrado(s)</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800">
              <button
                type="submit"
                disabled={isSaving || contatos.length === 0}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-indigo-600/20 disabled:opacity-50"
              >
                {isSaving ? (
                  <Loader2 className="animate-spin" size={16} />
                ) : (
                  <Save size={16} />
                )}
                <span>Salvar Cliente</span>
              </button>
            </div>
          </div>
        </aside>
      </div>
    </form>
  );
};