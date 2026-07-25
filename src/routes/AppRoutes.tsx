import { Routes, Route, Navigate } from "react-router-dom";
import { PrivateRoute } from "./PrivateRoute";

// Criaremos essas telas nos próximos passos
import { LoginPage } from "../pages/LoginPage";
import { DashboardPage } from "../pages/DashboardPage";
import { ClientesPage } from "../pages/ClientesPage";
import { Layout } from "../components/Layout";
import { AlterarSenhaObrigatoriaPage } from "../pages/AlterarSenhaObrigatoriaPage";
import { UsuariosPage } from "../pages/UsuarioPage";
import { ClientesFormPage } from "../pages/ClientesFormPage";

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Rota Pública */}
      <Route path="/login" element={<LoginPage />} />

      <Route
        path="/alterar-senha-obrigatoria"
        element={<AlterarSenhaObrigatoriaPage />}
      />

      {/* Rotas Privadas (Exigem Autenticação) */}
      <Route element={<PrivateRoute />}>
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/clientes" element={<ClientesPage />} />
          <Route path="/usuarios" element={<UsuariosPage />} />
          <Route path="/clientes/novo" element={<ClientesFormPage />} />
        </Route>
      </Route>

      {/* Redirecionamento Padrão */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};
