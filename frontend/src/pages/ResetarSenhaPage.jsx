// src/pages/ResetarSenhaPage.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../services/api";

function useQuery() {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
}

export default function ResetarSenhaPage() {
  const query = useQuery();
  const navigate = useNavigate();

  const email = (query.get("email") || "").toLowerCase();
  const token = query.get("token") || "";

  const [novaSenha, setNovaSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");

  const [mostrar1, setMostrar1] = useState(false);
  const [mostrar2, setMostrar2] = useState(false);

  const [mensagem, setMensagem] = useState("");
  const [tipoMsg, setTipoMsg] = useState("info"); // erro | aviso | info | sucesso
  const [carregando, setCarregando] = useState(false);

  const inputNovaRef = useRef(null);

  useEffect(() => {
    inputNovaRef.current?.focus?.();
  }, []);

  // 🚨 Se abrir sem token/email → bloqueia fluxo
  useEffect(() => {
    if (!email || !token) {
      setTipoMsg("aviso");
      setMensagem(
        "Link inválido ou incompleto. Solicite um novo link de redefinição de senha."
      );
    }
  }, [email, token]);

  function validarSenha(s) {
    if (s.length < 8) return "A senha deve ter pelo menos 8 caracteres.";
    if (!/[A-Za-z]/.test(s) || !/[0-9]/.test(s))
      return "A senha deve conter letras e números.";
    return "";
  }

  function alertStyle() {
    if (tipoMsg === "sucesso")
      return { background: "#d1fae5", border: "1px solid #6ee7b7", color: "#065f46" };
    if (tipoMsg === "aviso")
      return { background: "#fef3c7", border: "1px solid #fde68a", color: "#b45309" };
    if (tipoMsg === "info")
      return { background: "#dbeafe", border: "1px solid #bfdbfe", color: "#1e40af" };
    return { background: "#fee2e2", border: "1px solid #fecaca", color: "#b91c1c" };
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMensagem("");

    if (!email || !token) {
      setTipoMsg("aviso");
      setMensagem("Link inválido. Solicite um novo link.");
      return;
    }

    if (!novaSenha || !confirmarSenha) {
      setTipoMsg("erro");
      setMensagem("Informe e confirme a nova senha.");
      return;
    }

    const err = validarSenha(novaSenha);
    if (err) {
      setTipoMsg("erro");
      setMensagem(err);
      return;
    }

    if (novaSenha !== confirmarSenha) {
      setTipoMsg("erro");
      setMensagem("As senhas não conferem.");
      return;
    }

    setCarregando(true);
    try {
      await api.post("/auth/resetar-senha", {
        email,
        token,
        novaSenha,
        confirmarSenha,
      });

      setTipoMsg("sucesso");
      setMensagem("Senha redefinida com sucesso! Você já pode fazer login.");
    } catch (err) {
      const msg =
        err?.response?.data?.error ||
        "Falha ao redefinir senha. O link pode ter expirado.";

      const raw = msg.toLowerCase();

      if (raw.includes("expir") || raw.includes("token")) {
        setTipoMsg("aviso");
        setMensagem(
          "Este link expirou ou já foi utilizado. Solicite um novo link."
        );
      } else {
        setTipoMsg("erro");
        setMensagem(msg);
      }
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div style={wrapperStyle}>
      <div style={cardStyle}>
        <h1 style={{ textAlign: "center", fontSize: 22, color: "#111827", marginBottom: 8 }}>Redefinir senha</h1>
        <p style={{ textAlign: "center", fontSize: 14, color: "#6b7280", marginBottom: 18 }}>
          Defina uma nova senha para sua conta.
        </p>

        {mensagem && (
          <div style={{ ...alertStyle(), padding: 12, borderRadius: 12, marginBottom: 14 }}>
            {mensagem}

            {(tipoMsg === "aviso" || tipoMsg === "erro") && (
              <div style={{ marginTop: 10 }}>
                <button 
                  onClick={() => navigate("/esqueci-senha")} 
                  style={linkBtn}
                  onMouseEnter={(e) => {
                    e.target.style.color = "#e67415";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = "#ff8219";
                  }}
                >
                  Solicitar novo link
                </button>
              </div>
            )}

            {tipoMsg === "sucesso" && (
              <div style={{ marginTop: 10 }}>
                <button 
                  onClick={() => navigate("/login")} 
                  style={linkBtn}
                  onMouseEnter={(e) => {
                    e.target.style.color = "#e67415";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = "#ff8219";
                  }}
                >
                  Ir para login
                </button>
              </div>
            )}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <CampoSenha
            label="Nova senha"
            value={novaSenha}
            setValue={setNovaSenha}
            mostrar={mostrar1}
            setMostrar={setMostrar1}
            inputRef={inputNovaRef}
            disabled={carregando}
            placeholder="Crie uma nova senha (mín. 8 caracteres)"
          />

          <CampoSenha
            label="Confirmar senha"
            value={confirmarSenha}
            setValue={setConfirmarSenha}
            mostrar={mostrar2}
            setMostrar={setMostrar2}
            disabled={carregando}
            placeholder="Digite a senha novamente"
          />

          <button 
            type="submit" 
            disabled={carregando} 
            style={submitBtn(carregando)}
            onMouseEnter={(e) => {
              if (!carregando) {
                e.target.style.backgroundColor = "#e67415";
              }
            }}
            onMouseLeave={(e) => {
              if (!carregando) {
                e.target.style.backgroundColor = "#ff8219";
              }
            }}
          >
            {carregando ? "Salvando..." : "Salvar nova senha"}
          </button>
        </form>
      </div>
    </div>
  );
}

function CampoSenha({ label, value, setValue, mostrar, setMostrar, inputRef, disabled, placeholder }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ fontSize: 14, fontWeight: 500, color: "#374151", display: "block", marginBottom: 4 }}>{label}</label>
      <div style={{ display: "flex", gap: 8 }}>
        <input
          ref={inputRef}
          type={mostrar ? "text" : "password"}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          required
          disabled={disabled}
          placeholder={placeholder}
          style={inputStyle}
          onFocus={(e) => {
            e.target.style.borderColor = "#ff8219";
            e.target.style.boxShadow = "0 0 0 3px rgba(255, 130, 25, 0.1)";
          }}
          onBlur={(e) => {
            e.target.style.borderColor = "#d1d5db";
            e.target.style.boxShadow = "none";
          }}
        />
        <button 
          type="button" 
          onClick={() => setMostrar(v => !v)} 
          style={eyeBtn}
          onMouseEnter={(e) => {
            if (!disabled) {
              e.target.style.borderColor = "#ff8219";
              e.target.style.color = "#ff8219";
            }
          }}
          onMouseLeave={(e) => {
            if (!disabled) {
              e.target.style.borderColor = "#d1d5db";
              e.target.style.color = "#6b7280";
            }
          }}
        >
          {mostrar ? "Ocultar" : "Ver"}
        </button>
      </div>
    </div>
  );
}
/* ===== estilos ===== */

const wrapperStyle = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#fcfbfa",
  padding: 16,
};

const cardStyle = {
  width: "100%",
  maxWidth: 460,
  padding: 24,
  borderRadius: 16,
  background: "white",
  border: "1px solid #e5e7eb",
  color: "#111827",
  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
};

const inputStyle = {
  flex: 1,
  padding: "10px 12px",
  borderRadius: 8,
  border: "1px solid #d1d5db",
  background: "white",
  color: "#111827",
  fontSize: 14,
  outline: "none",
  transition: "all 0.2s",
};

const eyeBtn = {
  padding: "10px 12px",
  borderRadius: 8,
  border: "1px solid #d1d5db",
  background: "white",
  color: "#6b7280",
  cursor: "pointer",
  fontSize: 13,
  transition: "all 0.2s",
};

const submitBtn = (loading) => ({
  width: "100%",
  padding: "12px",
  borderRadius: 8,
  border: "none",
  fontWeight: 600,
  fontSize: 14,
  cursor: loading ? "not-allowed" : "pointer",
  background: "#ff8219",
  color: "white",
  opacity: loading ? 0.7 : 1,
  transition: "all 0.2s",
});

const linkBtn = {
  background: "transparent",
  border: "none",
  color: "#ff8219",
  cursor: "pointer",
  textDecoration: "underline",
  fontWeight: 600,
  fontSize: 14,
  transition: "color 0.2s",
};

