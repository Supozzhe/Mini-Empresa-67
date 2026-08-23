"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { isValidEmail, validatePassword } from "@/utils/authValidation";
import TermsModal from "@/components/TermsModal";
import styles from "./CoachAuthModal.module.css";

const GAMES_LIST = [
  { id: "val", name: "Valorant", ranks: ["Radiant", "Immortal 3", "Immortal 2", "Immortal 1", "Ascendant 3"] },
  { id: "lol", name: "League of Legends", ranks: ["Challenger", "Grandmaster", "Master", "Diamond 1"] },
  { id: "dota", name: "Dota 2", ranks: ["Immortal Top 100", "Immortal Top 500", "Immortal Draft", "Divine 5"] },
  { id: "cs2", name: "CS2", ranks: ["Global Elite", "Premier 25k+", "FACEIT Level 10"] },
  { id: "fn", name: "Fortnite", ranks: ["Unreal Top 100", "Grand Champion", "FNCS Finalist"] },
];

export default function CoachAuthModal({ isOpen, onClose, initialTab = "login" }) {
  const router = useRouter();
  const [tab, setTab] = useState(initialTab); // "login" | "register"

  // Login State
  const [loginEmail, setLoginEmail] = useState("coach.darkphoenix@ggcoach.pe");
  const [loginPassword, setLoginPassword] = useState("Phoenix2026@#");

  // Formal Register / Verification State
  const [fullName, setFullName] = useState("");
  const [dni, setDni] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  
  // Gamer Specs
  const [selectedGame, setSelectedGame] = useState("val");
  const [gamerTag, setGamerTag] = useState("");
  const [rank, setRank] = useState("Radiant");
  const [trackerUrl, setTrackerUrl] = useState("");

  // Mandatory Normative Checks
  const [isOver18, setIsOver18] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);

  // Status & Verification Flow
  const [authError, setAuthError] = useState("");
  const [authSuccess, setAuthSuccess] = useState("");
  const [verificationPending, setVerificationPending] = useState(false);
  const [isSocialAuth, setIsSocialAuth] = useState(false);
  const [socialProvider, setSocialProvider] = useState("");

  if (!isOpen) return null;

  const currentGameObj = GAMES_LIST.find((g) => g.id === selectedGame) || GAMES_LIST[0];

  const handleSocialAuth = (provider) => {
    setAuthError("");
    setFullName(provider === "Google" ? "Carlos Mendoza (Google)" : "Carlos Mendoza (Discord)");
    setEmail(provider === "Google" ? "carlos.coach@gmail.com" : "carlos.coach@discord.com");
    setPassword("OAuthCoach2026%");
    setIsSocialAuth(true);
    setSocialProvider(provider);
    setTab("register");
    setAuthSuccess(`🌐 Autenticación inicial con ${provider} exitosa. Para cumplir con la normativa legal de GGCoach Perú, completa los datos obligatorios de verificación de DNI y Rango.`);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setAuthError("");

    if (!loginEmail.trim() || !loginPassword) {
      setAuthError("⚠️ Por favor ingresa tu correo y contraseña de Coach.");
      return;
    }

    if (!isValidEmail(loginEmail)) {
      setAuthError("⚠️ El correo ingresado no pertenece a un dominio válido existente.");
      return;
    }

    setAuthSuccess("✅ Credenciales de Coach autorizadas. Accediendo al Panel...");
    setTimeout(() => {
      onClose();
      router.push("/coach/dashboard");
    }, 1200);
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setAuthError("");

    // Step 1: Formal Identity Validation
    if (!fullName.trim() || !dni.trim() || !email.trim() || !phone.trim() || !password) {
      setAuthError("⚠️ Todos los campos personales (Nombre, DNI, Correo, Teléfono y Contraseña) son obligatorios para la verificación formal.");
      return;
    }

    if (dni.trim().length < 8) {
      setAuthError("⚠️ Ingresa un número de DNI o Pasaporte válido (mínimo 8 dígitos).");
      return;
    }

    if (!isValidEmail(email)) {
      setAuthError("⚠️ Por favor ingresa un correo electrónico válido con dominio existente (ej: .com, .pe, .org).");
      return;
    }

    const passValidation = validatePassword(password);
    if (!passValidation.isValid) {
      setAuthError(`⚠️ La contraseña no cumple con los requisitos de seguridad:\n• ${passValidation.errors.join("\n• ")}`);
      return;
    }

    // Step 2: Gaming Specs Validation
    if (!gamerTag.trim() || !trackerUrl.trim()) {
      setAuthError("⚠️ Ingresa tu GamerTag/Riot ID y la URL de tu perfil oficial (Tracker.gg / Riot / Steam) para verificar tu rango.");
      return;
    }

    // 🔞 Mandatory Checks
    if (!isOver18) {
      setAuthError("⚠️ Debes confirmar que tienes 18 años o más según las normativas legales vigentes.");
      return;
    }

    if (!acceptTerms) {
      setAuthError("⚠️ Debes aceptar los Términos y Condiciones y Políticas de Privacidad.");
      return;
    }

    // Pass all validations -> Trigger Formal Verification Modal State
    setVerificationPending(true);
  };

  const handleApproveVerification = () => {
    setAuthSuccess("🎉 ¡Postulación Aprobada por el Equipo de Validación GGCoach! Ingresando a tu Panel...");
    setTimeout(() => {
      onClose();
      router.push("/coach/dashboard");
    }, 1500);
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
        
        {/* Modal Header */}
        <div className={styles.header}>
          <div className={styles.badgeCoach}>🏆 Portal Exclusivo de Coaches</div>
          <button className={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        {/* Tab Switcher */}
        <div className={styles.tabSwitcher}>
          <button
            className={`${styles.tabBtn} ${tab === "login" ? styles.activeTab : ""}`}
            onClick={() => { setTab("login"); setAuthError(""); setAuthSuccess(""); setVerificationPending(false); }}
          >
            🔑 Iniciar Sesión Coach
          </button>
          <button
            className={`${styles.tabBtn} ${tab === "register" ? styles.activeTab : ""}`}
            onClick={() => { setTab("register"); setAuthError(""); setAuthSuccess(""); setVerificationPending(false); }}
          >
            📋 Postulación & Verificación Formal
          </button>
        </div>

        {/* Alerts */}
        {authError && <div className={styles.errorAlert}>{authError}</div>}
        {authSuccess && <div className={styles.successAlert}>{authSuccess}</div>}

        {/* ══════════════════════════════════════════ */}
        {/* ═══ STATE: VERIFICATION PENDING MODAL ═══ */}
        {/* ══════════════════════════════════════════ */}
        {verificationPending ? (
          <div className={styles.verificationBox}>
            <div className={styles.verifIcon}>⏳</div>
            <h2 className={styles.verifTitle}>Solicitud de Verificación Formal Encriptada</h2>
            <p className={styles.verifDesc}>
              Gracias <strong>{fullName}</strong>. Tu DNI (<strong>{dni}</strong>) y perfil de <strong>{currentGameObj.name}</strong> ({rank} - <code>{gamerTag}</code>) se han registrado para validación formal con el equipo de GGCoach Perú.
            </p>
            
            <div className={styles.verifSteps}>
              <div className={styles.verifStepDone}>✓ Identidad & DNI / Pasaporte registrado</div>
              <div className={styles.verifStepDone}>✓ Enlace de Tracker recibido para revisión de Rango</div>
              <div className={styles.verifStepActive}>🟡 En revisión de antecedentes e historial por GGCoach (Estimado 1-12 hrs)</div>
            </div>

            <div className={styles.demoActionBox}>
              <p className={styles.demoNotice}>
                ⚡ <strong>Entorno de Demostración:</strong> Puedes simular la aprobación formal instantánea para revisar tu panel de control como Coach verificado.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                style={{ width: "100%" }}
                onClick={handleApproveVerification}
              >
                ✅ Simular Aprobación Instantánea & Entrar al Panel Coach ➔
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* ══════════════════════════════════════════ */}
            {/* ═══ TAB: LOGIN COACH ═══ */}
            {/* ══════════════════════════════════════════ */}
            {tab === "login" && (
              <form onSubmit={handleLoginSubmit} className={styles.formBody}>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>Correo Electrónico de Coach *</label>
                  <input
                    type="email"
                    className={styles.input}
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="ej. coach.darkphoenix@ggcoach.pe"
                  />
                </div>

                <div className={styles.inputGroup}>
                  <label className={styles.label}>Contraseña de Acceso *</label>
                  <input
                    type="password"
                    className={styles.input}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Ingresa tu contraseña de coach"
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: "100%", marginTop: "10px" }}>
                  🏆 Acceder a Mi Dashboard de Coach ➔
                </button>

                <div className={styles.divider}>
                  <span>o inicia sesión de Coach con</span>
                </div>

                <div className={styles.socialRow}>
                  <button
                    type="button"
                    className={styles.socialBtn}
                    onClick={() => handleSocialAuth("Google")}
                  >
                    🌐 Google
                  </button>
                  <button
                    type="button"
                    className={styles.socialBtn}
                    onClick={() => handleSocialAuth("Discord")}
                  >
                    🎧 Discord
                  </button>
                </div>
              </form>
            )}

            {/* ══════════════════════════════════════════ */}
            {/* ═══ TAB: FORMAL REGISTER / VERIFICATION ═══ */}
            {/* ══════════════════════════════════════════ */}
            {tab === "register" && (
              <form onSubmit={handleRegisterSubmit} className={styles.formBody}>
                <div className={styles.sectionBadge}>1. Identidad Oficial & Contacto</div>

                <div className={styles.inputRow2}>
                  <div className={styles.inputGroup}>
                    <label className={styles.label}>Nombre Completo (Real) *</label>
                    <input
                      type="text"
                      className={styles.input}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="ej. Carlos Mendoza Rivera"
                    />
                  </div>
                  <div className={styles.inputGroup}>
                    <label className={styles.label}>DNI / Pasaporte (Verificación) *</label>
                    <input
                      type="text"
                      className={styles.input}
                      value={dni}
                      onChange={(e) => setDni(e.target.value)}
                      placeholder="ej. 72849103"
                    />
                  </div>
                </div>

                <div className={styles.inputRow2}>
                  <div className={styles.inputGroup}>
                    <label className={styles.label}>Correo Electrónico *</label>
                    <input
                      type="email"
                      className={styles.input}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ej. carlos.coach@gmail.com"
                    />
                  </div>
                  <div className={styles.inputGroup}>
                    <label className={styles.label}>Teléfono WhatsApp (Pagos Yape/Plin) *</label>
                    <input
                      type="tel"
                      className={styles.input}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="ej. +51 987 654 321"
                    />
                  </div>
                </div>

                <div className={styles.inputGroup}>
                  <label className={styles.label}>Contraseña Segura de Cuenta *</label>
                  <input
                    type="password"
                    className={styles.input}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Crea una contraseña segura"
                  />
                  {password.length > 0 && (
                    <div className={styles.passRulesHint}>
                      <p>🔒 <strong>Requisitos de Contraseña para Coaches:</strong></p>
                      <ul>
                        <li>Mínimo 8 caracteres sin espacios.</li>
                        <li>Mezcla de números, mayúsculas, minúsculas y caracteres especiales (ej. %, &, _, +, @, #, $, !).</li>
                      </ul>
                    </div>
                  )}
                </div>

                <div className={styles.sectionBadge} style={{ marginTop: "10px" }}>
                  2. Acreditación de Rango & Perfil Gamer
                </div>

                <div className={styles.inputRow2}>
                  <div className={styles.inputGroup}>
                    <label className={styles.label}>Juego Principal a Enseñar *</label>
                    <select
                      className={styles.input}
                      value={selectedGame}
                      onChange={(e) => {
                        setSelectedGame(e.target.value);
                        const gameObj = GAMES_LIST.find((g) => g.id === e.target.value);
                        if (gameObj) setRank(gameObj.ranks[0]);
                      }}
                    >
                      {GAMES_LIST.map((g) => (
                        <option key={g.id} value={g.id}>
                          {g.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className={styles.inputGroup}>
                    <label className={styles.label}>Rango Acreditable *</label>
                    <select
                      className={styles.input}
                      value={rank}
                      onChange={(e) => setRank(e.target.value)}
                    >
                      {currentGameObj.ranks.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className={styles.inputRow2}>
                  <div className={styles.inputGroup}>
                    <label className={styles.label}>GamerTag / Riot ID Oficial *</label>
                    <input
                      type="text"
                      className={styles.input}
                      value={gamerTag}
                      onChange={(e) => setGamerTag(e.target.value)}
                      placeholder="ej. DarkPhoenix#PE1"
                    />
                  </div>
                  <div className={styles.inputGroup}>
                    <label className={styles.label}>Enlace Tracker / Verificación de Rango *</label>
                    <input
                      type="url"
                      className={styles.input}
                      value={trackerUrl}
                      onChange={(e) => setTrackerUrl(e.target.value)}
                      placeholder="https://tracker.gg/valorant/profile/..."
                    />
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
                      🔞 <strong>Declaro bajo juramento que tengo 18 años de edad o más</strong> y cumplo con las normativas legales para ofrecer servicios como Coach.
                    </span>
                  </label>

                  <label className={styles.checkLabel}>
                    <input
                      type="checkbox"
                      checked={acceptTerms}
                      onChange={(e) => setAcceptTerms(e.target.checked)}
                    />
                    <span>
                      Certifico la autenticidad de mi DNI y Rango. Acepto los{" "}
                      <button
                        type="button"
                        className={styles.termsInlineBtn}
                        onClick={() => setShowTermsModal(true)}
                      >
                        Términos y Condiciones de Servicio y Políticas de Privacidad
                      </button>{" "}
                      para Coaches de GGCoach Perú.
                    </span>
                  </label>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: "100%", marginTop: "10px" }}>
                  📋 Enviar Postulación Formal de Coach ➔
                </button>
              </form>
            )}
          </>
        )}
      </div>

      {/* Terms Modal */}
      <TermsModal
        isOpen={showTermsModal}
        onClose={() => setShowTermsModal(false)}
      />
    </div>
  );
}
