// Enums convertidos para Objetos Imutáveis
export const PerfilUsuario = {
  Admin: 'Admin',
  Funcionario: 'Funcionario',
  Cliente: 'Cliente',
} as const;

export type PerfilUsuario = (typeof PerfilUsuario)[keyof typeof PerfilUsuario];

export const SetorContato = {
  Geral: 'Geral',
  Financeiro: 'Financeiro',
  Comercial: 'Comercial',
} as const;

export type SetorContato = (typeof SetorContato)[keyof typeof SetorContato];

// Resposta do Login e Refresh Token
export interface LoginResponse {
  token: string;
  refreshToken: string;
  nome: string;
  email: string;
  perfil: PerfilUsuario;
  codigoCliente?: string | null;
  senhaTemporaria : boolean;
}

// Dados do Usuário Logado (Armazenados no Contexto/LocalStorage)
export interface UserState {
  nome: string;
  email: string;
  perfil: PerfilUsuario;
  codigoCliente?: string | null;
  senhaTemporaria : boolean;
}

// DTOs de Contato
export interface ContatoResponse {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  setor: string;
}

export interface CreateContatoRequest {
  nome: string;
  email: string;
  telefone: string;
  setor: SetorContato;
}

// DTOs de Cliente
export interface ClienteResponse {
  id: string;
  razaoSocial: string;
  nomeFantasia: string;
  cnpj: string;
  dataCriacao: string;
  contatos: ContatoResponse[];
}

export interface CreateClienteRequest {
  razaoSocial: string;
  nomeFantasia: string;
  cnpj: string;
  codigoAmazon: string; 
  contatos: CreateContatoRequest[];
}

// Resposta da BrasilAPI
export interface BrasilApiCnpjResponse {
  cnpj: string;
  razao_social: string;
  nome_fantasia: string;
  descricao_situacao_cadastral: string;
  logradouro: string;
  numero: string;
  bairro: string;
  municipio: string;
  uf: string;
  cep: string;
  ddd_telefone_1: string;
}

export interface UsuarioResponse {
  id: string;
  nome: string;
  email: string;
  perfil: string;
  codigoCliente?: string | null;
  dataCriacao: string;
  senhaTemporaria: boolean;
}

export interface CreateUsuarioRequest {
  nome: string;
  email: string;
  senha: string;
  perfil: PerfilUsuario;
  clienteId?: string | null;
}