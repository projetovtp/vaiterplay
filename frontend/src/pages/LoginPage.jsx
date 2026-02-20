// src/pages/LoginPage.jsx
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import loginImage from "../assets/23d74f35-26f6-49bd-9d7a-06996653420f (1).png";
import logo from "../assets/Logos PNG - Vai Ter Play_Logotipo-02 (1).png";
import "./LoginPage.css";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [lembrarMe, setLembrarMe] = useState(false);
  const [erro, setErro] = useState("");
  const [tipoErro, setTipoErro] = useState("erro");
  const [carregando, setCarregando] = useState(false);
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();
  const inputEmailRef = useRef(null);

  useEffect(() => {
    inputEmailRef.current?.focus?.();
  }, []);

  function normalizarMensagemErro(err) {
    const msg =
      err?.response?.data?.error ||
      err?.message ||
      "Falha no login. Verifique email/senha e tente novamente.";

    const s = String(msg).toLowerCase();

    if (s.includes("senha") && (s.includes("invál") || s.includes("incorre") || s.includes("errad"))) {
      return {
        tipo: "erro",
        titulo: "Senha incorreta",
        texto: "A senha informada não confere. Tente novamente ou clique em \"Esqueci minha senha\".",
        raw: msg,
      };
    }

    if (s.includes("email") && (s.includes("invál") || s.includes("não encontrado") || s.includes("nao encontrado"))) {
      return {
        tipo: "erro",
        titulo: "E-mail não encontrado",
        texto: "Esse e-mail não está cadastrado. Verifique se digitou corretamente.",
        raw: msg,
      };
    }

    if (s.includes("bloque") || s.includes("inativ") || s.includes("desativ")) {
      return {
        tipo: "aviso",
        titulo: "Acesso bloqueado",
        texto: "Seu acesso está bloqueado/inativo. Fale com o administrador para liberar.",
        raw: msg,
      };
    }

    if (s.includes("trocar") && s.includes("senha")) {
      return {
        tipo: "info",
        titulo: "Troca de senha necessária",
        texto: "Para continuar, você precisa redefinir sua senha.",
        raw: msg,
      };
    }

    return {
      tipo: "erro",
      titulo: "Não foi possível entrar",
      texto: msg,
      raw: msg,
    };
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setErro("");
    setTipoErro("erro");
    setCarregando(true);

    try {
      const emailNorm = String(email || "").trim().toLowerCase();

      if (!emailNorm) {
        setTipoErro("erro");
        setErro("Informe seu e-mail.");
        setCarregando(false);
        inputEmailRef.current?.focus?.();
        return;
      }

      if (!senha) {
        setTipoErro("erro");
        setErro("Informe sua senha.");
        setCarregando(false);
        return;
      }

      const usuario = await login(emailNorm, senha);

      if (usuario?.precisa_trocar_senha) {
        navigate("/trocar-senha");
        return;
      }

      if (usuario?.tipo === "admin") {
        navigate("/admin");
      } else if (usuario?.tipo === "gestor") {
        navigate("/gestor");
      } else {
        navigate("/");
      }
    } catch (err) {
      console.error(err);
      const info = normalizarMensagemErro(err);
      setTipoErro(info.tipo);
      setErro(`${info.titulo}: ${info.texto}`);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="login-page-wrapper">
      {/* Image Section - 2/3 */}
      <div className="login-image-section">
        <img 
          src={loginImage}
          alt="Área de login VaiTerPlay - Sistema de agendamento de quadras"
        />
      </div>

      {/* Login Form Section - 1/3 */}
      <div className="login-form-section">
        <div className="login-content">
          {/* Logo */}
          <div className="login-header">
            <img 
              src={logo}
              alt="VaiTerPlay"
              className="login-logo"
            />
            <h2 className="login-title">
              Área do Gestor
            </h2>
            <p className="login-subtitle">
              Entre com suas credenciais para acessar o painel
            </p>
          </div>

          {/* Login Form */}
          <div className="login-card">
            {erro && (
              <div className={`login-error login-error-${tipoErro}`}>
                {erro}
              </div>
            )}

            <form onSubmit={handleSubmit} className="login-form">
              {/* Email Field */}
              <div className="form-field">
                <Label htmlFor="email">
                  Email
                </Label>
                <div className="input-wrapper">
                  <Mail className="input-icon" size={20} />
                  <Input
                    ref={inputEmailRef}
                    id="email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Digite seu e-mail"
                    className="pl-10"
                    required
                    disabled={carregando}
                    autoComplete="email"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="form-field">
                <Label htmlFor="senha">
                  Senha
                </Label>
                <div className="input-wrapper">
                  <Lock className="input-icon" size={20} />
                  <Input
                    id="senha"
                    name="senha"
                    type={mostrarSenha ? "text" : "password"}
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    placeholder="Digite sua senha"
                    className="pl-10 pr-10"
                    required
                    disabled={carregando}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setMostrarSenha(!mostrarSenha)}
                    className="password-toggle"
                    disabled={carregando}
                    title={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
                  >
                    {mostrarSenha ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember & Forgot */}
              <div className="form-options">
                <div className="checkbox-wrapper">
                  <input
                    id="remember"
                    name="remember"
                    type="checkbox"
                    checked={lembrarMe}
                    onChange={(e) => setLembrarMe(e.target.checked)}
                    disabled={carregando}
                    className="checkbox-input"
                  />
                  <label htmlFor="remember" className="checkbox-label">
                    Lembrar-me
                  </label>
                </div>

                <button
                  type="button"
                  onClick={() => navigate("/esqueci-senha")}
                  className="forgot-password-link"
                  disabled={carregando}
                >
                  Esqueceu a senha?
                </button>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={carregando}
                className="w-full h-12 text-base"
                size="lg"
              >
                {carregando ? "Entrando..." : "Entrar"}
              </Button>

              {/* Divider */}
              <div className="form-divider">
                <span>ou</span>
              </div>

              {/* Back to Home */}
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate("/")}
                disabled={carregando}
                className="w-full h-12 text-base"
                size="lg"
              >
                Voltar para o site
              </Button>
            </form>
          </div>

          {/* Sign Up Link */}
          <div className="login-footer">
            <p>
              Ainda não tem uma conta?{" "}
              <button
                type="button"
                onClick={() => navigate("/")}
                className="demo-link"
              >
                Solicite uma demonstração
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
