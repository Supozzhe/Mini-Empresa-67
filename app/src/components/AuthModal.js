"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { isValidEmail, validatePassword } from "@/utils/authValidation";
import TermsModal from "@/components/TermsModal";
import styles from "./AuthModal.module.css";

const GAMES_OPTIONS = [
  { id: "val", name: "Valorant", icon: "🎯" },
  { id: "lol", name: "League of Legends", icon: "⚔️" },
  { id: "dota", name: "Dota 2", icon: "🛡️" },
  { id: "cs2", name: "CS2", icon: "💥" },
  { id: "fn", name: "Fortnite", icon: "🏗️" },
];

export default function AuthModal({ isOpen, onClose, initialTab = "login", onOpenCoachAuth }) {
  const router = useRouter();
  const [tab, setTab] = useState(initialTab); // "login" | "register"

  // Login state
  const [loginEmail, setLoginEmail] = useState("gamer.peru@gmail.com");
  const [loginPassword, setLoginPassword] = useState("••••••••");
  const [rememberMe, setRememberMe] = useState(true);

  // Register state
  const [regFullName, setRegFullName] = useState("");
  const [regUsername, setRegUsername] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [selectedGames, setSelectedGames] = useState(["val", "lol"]);

  // Mandatory Normative Checks
  const [isOver18, setIsOver18] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);

  // Status
  const [authError, setAuthError] = useState("");
  const [authSuccess, setAuthSuccess] = useState("");

  if (!isOpen) return null;

  const toggleGameSelection = (gameId) => {
    setSelectedGames((prev) =>
      prev.includes(gameId) ? prev.filter((id) => id !== gameId) : [...prev, gameId]
    );
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setAuthError("");
    if (!loginEmail.trim() || !loginPassword.trim()) {
      setAuthError("⚠️ Por favor ingresa tu correo y contraseña.");
      return;
    }

    setAuthSuccess("¡Inicio de sesión exitoso! Redirigiendo a tu panel gamer...");
    setTimeout(() => {
      onClose();
      router.push("/gamer/dashboard");
    }, 1200);
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setAuthError("");

    if (!regFullName.trim() || !regUsername.trim() || !regEmail.trim() || !regPassword) {
      setAuthError("⚠️ Por favor completa todos los campos del registro.");
      return;
    }

    // Email validation
    if (!isValidEmail(regEmail)) {
      setAuthError("⚠️ Por favor ingresa un correo electrónico válido y sin espacios en blanco.");
      return;
    }

    // Password validation rules
    const passValidation = validatePassword(regPassword);
    if (!passValidation.isValid) {
      setAuthError(`⚠️ La contraseña no cumple con los requisitos de seguridad:\n• ${passValidation.errors.join("\n• ")}`);
      return;
    }

    if (selectedGames.length === 0) {
      setAuthError("⚠️ Selecciona al menos 1 juego de tu interés para adaptar tus coaches recomendados.");
      return;
    }

    // 🔞 Mandatory Age & Legal Normative Checks
    if (!isOver18) {
      setAuthError("⚠️ Debes confirmar que tienes 18 años o más según las normativas legales vigentes.");
      return;
    }

    if (!acceptTerms) {
      setAuthError("⚠️ Debes aceptar los Términos y Condiciones y Políticas de Privacidad.");
      return;
    }

    setAuthSuccess("🎉 ¡Cuenta creada con éxito! Bienvenido a GGCoach Perú.");
    setTimeout(() => {
      onClose();
      router.push("/gamer/dashboard");
    }, 1500);
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className={styles.header}>
          <div className={styles.badgeGamer}>🎮 Zona Gamers</div>
          <button className={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        {/* Tab Switcher */}
        <div className={styles.tabSwitcher}>
          <button
            className={`${styles.tabBtn} ${tab === "login" ? styles.activeTab : ""}`}
            onClick={() => { setTab("login"); setAuthError(""); setAuthSuccess(""); }}
          >
            🔑 Iniciar Sesión Gamer
          </button>
          <button
            className={`${styles.tabBtn} ${tab === "register" ? styles.activeTab : ""}`}
            onClick={() => { setTab("register"); setAuthError(""); setAuthSuccess(""); }}
          >
            ✨ Crear Cuenta Gamer
          </button>
        </div>

        {/* Banners */}
        {authError && <div className={styles.errorAlert}>{authError}</div>}
        {authSuccess && <div className={styles.successAlert}>{authSuccess}</div>}

        {/* ══════════════════════════════════════════ */}
        {/* ═══ TAB: LOGIN GAMER ═══ */}
        {/* ══════════════════════════════════════════ */}
        {tab === "login" && (
          <form onSubmit={handleLoginSubmit} className={styles.formBody}>
            <div className={styles.inputGroup}>
              <label className={styles.label}>Correo Electrónico o GamerTag</label>
              <input
                type="text"
                className={styles.input}
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="ej: gamer.peru@gmail.com o ProGamer_PE"
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label}>Contraseña</label>
              <input
                type="password"
                className={styles.input}
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Ingresa tu contraseña"
              />
            </div>

            <div className={styles.optionsRow}>
              <label className={styles.rememberLabel}>
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Recordarme en esta PC</span>
              </label>
              <a href="#" className={styles.forgotLink} onClick={(e) => e.preventDefault()}>
                ¿Olvidaste tu contraseña?
              </a>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: "100%", marginTop: "10px" }}>
              🎮 Ingresar a mi Panel Gamer ➔
            </button>

            <div className={styles.divider}>
              <span>o ingresa con</span>
            </div>

            <div className={styles.socialRow}>
              <button
                type="button"
                className={styles.socialBtn}
                onClick={() => { setAuthSuccess("Autenticando con Google..."); setTimeout(() => { onClose(); router.push("/gamer/dashboard"); }, 1000); }}
              >
                🌐 Google
              </button>
              <button
                type="button"
                className={styles.socialBtn}
                onClick={() => { setAuthSuccess("Autenticando con Discord..."); setTimeout(() => { onClose(); router.push("/gamer/dashboard"); }, 1000); }}
              >
                🎧 Discord
              </button>
            </div>
          </form>
        )}

        {/* ══════════════════════════════════════════ */}
        {/* ═══ TAB: REGISTER GAMER ═══ */}
        {/* ══════════════════════════════════════════ */}
        {tab === "register" && (
          <form onSubmit={handleRegisterSubmit} className={styles.formBody}>
            <div className={styles.inputRow2}>
              <div className={styles.inputGroup}>
                <label className={styles.label}>Nombre Completo *</label>
                <input
                  type="text"
                  className={styles.input}
                  value={regFullName}
                  onChange={(e) => setRegFullName(e.target.value)}
                  placeholder="ej. Mateo Torres"
                />
              </div>
              <div className={styles.inputGroup}>
                <label className={styles.label}>Username *</label>
                <input
                  type="text"
                  className={styles.input}
                  value={regUsername}
                  onChange={(e) => setRegUsername(e.target.value)}
                  placeholder="ej. ProGamer_PE"
                />
              </div>
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label}>Correo Electrónico *</label>
              <input
                type="email"
                className={styles.input}
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                placeholder="ej. mateo.gamer@gmail.com"
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label}>Contraseña *</label>
              <input
                type="password"
                className={styles.input}
                value={regPassword}
                onChange={(e) => setRegPassword(e.target.value)}
                placeholder="Crea tu contraseña segura"
              />
              {regPassword.length > 0 && (
                <div className={styles.passRulesHint}>
                  <p>🔒 <strong>Requisitos para una contraseña segura:</strong></p>
                  <ul>
                    <li>Mínimo 8 caracteres y sin espacios.</li>
                    <li>Incluir números (0-9).</li>
                    <li>Mezcla de mayúsculas (A-Z) y minúsculas (a-z).</li>
                    <li>Al menos un carácter especial: <code>- * ? ! @ # $ % & _ + / () {} = . , ; : ^ ~ &lt; &gt;</code></li>
                  </ul>
                </div>
              )}
            </div>

            {/* Games selection */}
            <div className={styles.inputGroup}>
              <label className={styles.label}>🎮 Selecciona tus Juegos de Interés:</label>
              <div className={styles.gamesSelectGrid}>
                {GAMES_OPTIONS.map((g) => {
                  const isSelected = selectedGames.includes(g.id);
                  return (
                    <button
                      type="button"
                      key={g.id}
                      className={`${styles.gameSelectPill} ${isSelected ? styles.gameSelected : ""}`}
                      onClick={() => toggleGameSelection(g.id)}
                    >
                      <span>{g.icon}</span> {g.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 🔞 Mandatory Legal Checks */}
            <div className={styles.legalChecksGroup}>
              <label className={styles.checkLabel}>
                <input
                  type="checkbox"
                  checked={isOver18}
                  onChange={(e) => setIsOver18(e.target.checked)}
                />
                <span>
                  🔞 <strong>Declaro que tengo 18 años de edad o más</strong> y cumplo con el requisito de edad legal mínima para registrarme en la plataforma.
                </span>
              </label>

              <label className={styles.checkLabel}>
                <input
                  type="checkbox"
                  checked={acceptTerms}
                  onChange={(e) => setAcceptTerms(e.target.checked)}
                />
                <span>
                  He leído y acepto los{" "}
                  <button
                    type="button"
                    className={styles.termsInlineBtn}
                    onClick={() => setShowTermsModal(true)}
                  >
                    Términos y Condiciones de Uso y Políticas de Privacidad
                  </button>{" "}
                  de GGCoach Perú.
                </span>
              </label>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: "100%", marginTop: "10px" }}>
              🚀 Crear Mi Cuenta Gamer ➔
            </button>
          </form>
        )}

        <div className={styles.coachNoticeFooter}>
          <span>🏆 ¿Eres Coach o te gustaría dar sesiones?</span>
          <button
            type="button"
            className={styles.coachNoticeBtn}
            onClick={() => {
              if (onOpenCoachAuth) onOpenCoachAuth();
            }}
          >
            Acceso Portal Coach ➔
          </button>
        </div>
      </div>

      {/* Terms Modal */}
      <TermsModal
        isOpen={showTermsModal}
        onClose={() => setShowTermsModal(false)}
      />
    </div>
  );
}
