import React, { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { Link } from "react-router-dom";
import ComingSoonModal from "../components/ui/ComingSoonModal.jsx";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSubmitting(true);
    const result = await login(email, password);
    setSubmitting(false);

    if (result && !result.success) {
      setErrorMessage(result.message || "Credenciales inválidas");
    }
  };

  return (
    <div className="login-page">
      {/* Fondo oscuro completo */}
      <div className="login-container">
        <div className="login-header">
          <Link to="/" className="back-link">
            ← Volver
          </Link>
          <img src="/images/logo.svg" alt="Lounge Coffe" width="150" />
          <h2>Bienvenido de nuevo!</h2>
        </div>

        {errorMessage && (
          <div className="login-error" role="alert">
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label>Correo Electronico:</label>
            <input
              type="email"
              placeholder="admin@lounge.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Contraseña:</label>
            <input
              type="password"
              placeholder="********"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="btn-primary full-width"
            disabled={submitting}
          >
            {submitting ? "Ingresando..." : "Iniciar Sesión"}
          </button>
        </form>
        <p className="login-footer">
          ¿No tienes una cuenta?{" "}
          <button
            type="button"
            className="link-button"
            onClick={() => setIsRegisterModalOpen(true)}
          >
            Regístrate aquí
          </button>
        </p>
      </div>

      <ComingSoonModal
        isOpen={isRegisterModalOpen}
        onClose={() => setIsRegisterModalOpen(false)}
        featureName="Registro de Clientes"
        description="El registro público de nuevas cuentas desde la web estará habilitado muy pronto. Por ahora, los accesos se gestionan desde el panel administrativo."
      />
    </div>
  );
};
export default LoginPage;
