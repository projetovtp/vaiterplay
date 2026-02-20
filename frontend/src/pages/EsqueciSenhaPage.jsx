// src/pages/EsqueciSenhaPage.jsx
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function EsqueciSenhaPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [carregando, setCarregando] = useState(false);

  const [mensagem, setMensagem] = useState("");
  const [tipoMsg, setTipoMsg] = useState("info"); // "erro" | "aviso" | "info" | "sucesso"

  const inputEmailRef = useRef(null);

  useEffect(() => {
    inputEmailRef.current?.focus?.();
  }, []);

  function alertStyle() {
    if (!mensagem) return {};
    if (tipoMsg === "sucesso") {
      return {
        background: "#d1fae5",
        border: "1px solid #6ee7b7",
        color: "#065f46",
      };
    }
    if (tipoMsg === "aviso") {
      return {
        background: "#fef3c7",
        border: "1px solid #fde68a",
        color: "#b45309",
      };
    }
    if (tipoMsg === "info") {
      return {
        background: "#dbeafe",
        border: "1px solid #bfdbfe",
        color: "#1e40af",
      };
    }
    return {
      background: "#fee2e2",
      border: "1px solid #fecaca",
      color: "#b91c1c",
    };
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMensagem("");
    setTipoMsg("info");

    const emailNorm = String(email || "").trim().toLowerCase();
    if (!emailNorm) {
      setTipoMsg("erro");
      setMensagem("Informe seu e-mail.");
      inputEmailRef.current?.focus?.();
      return;
    }

    setCarregando(true);

    try {
      // ✅ Ajuste aqui se seu backend usa outro endpoint
      await api.post("/auth/esqueci-senha", { email: emailNorm });

      // Segurança: não revelar se existe ou não
      setTipoMsg("sucesso");
      setMensagem(
        "Se este e-mail estiver cadastrado, enviamos um link de redefinição. Verifique sua caixa de entrada e o spam."
      );
    } catch (err) {
      console.error("[ESQUECI-SENHA] Erro:", err);

      const msgBackend = err?.response?.data?.error;
      const raw = String(msgBackend || err?.message || "").toLowerCase();

      if (raw.includes("rate") || raw.includes("muitas") || raw.includes("aguarde")) {
        setTipoMsg("aviso");
        setMensagem("Muitas tentativas. Aguarde alguns minutos e tente novamente.");
      } else {
        setTipoMsg("erro");
        setMensagem(msgBackend || "Não foi possível solicitar a redefinição. Tente novamente.");
      }
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fcfbfa",
        color: "#111827",
        padding: 16,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 440,
          padding: 24,
          borderRadius: 16,
          backgroundColor: "white",
          boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
          border: "1px solid #e5e7eb",
        }}
      >
        <h1 style={{ fontSize: 22, marginBottom: 8, textAlign: "center", color: "#111827" }}>
          Esqueci minha senha
        </h1>
        <p style={{ fontSize: 14, marginBottom: 18, textAlign: "center", color: "#6b7280" }}>
          Informe seu e-mail para receber o link de redefinição.
        </p>

        {mensagem ? (
          <div
            role="alert"
            style={{
              marginBottom: 14,
              padding: "10px 12px",
              borderRadius: 12,
              fontSize: 13,
              lineHeight: 1.35,
              ...alertStyle(),
            }}
          >
            {mensagem}
          </div>
        ) : (
          <div
            style={{
              marginBottom: 14,
              padding: "10px 12px",
              borderRadius: 12,
              fontSize: 13,
              lineHeight: 1.35,
              background: "#dbeafe",
              border: "1px solid #bfdbfe",
              color: "#1e40af",
            }}
          >
            Dica: pode demorar alguns minutos. Verifique também o <strong>spam</strong>.
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 12 }}>
            <label htmlFor="email" style={{ display: "block", marginBottom: 4, fontSize: 14 }}>
              E-mail
            </label>
            <input
              ref={inputEmailRef}
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: 8,
                border: "1px solid #d1d5db",
                backgroundColor: "white",
                color: "#111827",
                fontSize: 14,
                outline: "none",
                opacity: carregando ? 0.75 : 1,
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#ff8219";
                e.target.style.boxShadow = "0 0 0 3px rgba(255, 130, 25, 0.1)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#d1d5db";
                e.target.style.boxShadow = "none";
              }}
              placeholder="Digite seu e-mail cadastrado"
              autoComplete="email"
              disabled={carregando}
            />
          </div>

          <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
            <button
              type="button"
              onClick={() => navigate("/login")}
              disabled={carregando}
              style={{
                flex: 1,
                padding: "10px 12px",
                borderRadius: 8,
                border: "2px solid #d1d5db",
                fontSize: 14,
                fontWeight: 600,
                cursor: carregando ? "not-allowed" : "pointer",
                background: "white",
                color: "#374151",
                opacity: carregando ? 0.7 : 1,
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                if (!carregando) {
                  e.target.style.backgroundColor = "#f9fafb";
                  e.target.style.borderColor = "#9ca3af";
                }
              }}
              onMouseLeave={(e) => {
                if (!carregando) {
                  e.target.style.backgroundColor = "white";
                  e.target.style.borderColor = "#d1d5db";
                }
              }}
            >
              Voltar
            </button>

            <button
              type="submit"
              disabled={carregando}
              style={{
                flex: 1,
                padding: "10px 12px",
                borderRadius: 8,
                border: "none",
                fontSize: 14,
                fontWeight: 600,
                cursor: carregando ? "not-allowed" : "pointer",
                background: "#ff8219",
                color: "white",
                opacity: carregando ? 0.7 : 1,
                transition: "all 0.2s",
              }}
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
              {carregando ? "Enviando..." : "Enviar link"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
