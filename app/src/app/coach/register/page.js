"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { isValidEmail, validatePassword } from "@/utils/authValidation";
import TermsModal from "@/components/TermsModal";
import styles from "./page.module.css";

const GAMES_LIST = [
  { id: "val", name: "Valorant", ranks: ["Radiant", "Immortal 3", "Immortal 2", "Immortal 1", "Ascendant 3"] },
  { id: "lol", name: "League of Legends", ranks: ["Challenger", "Grandmaster", "Master", "Diamond 1"] },
  { id: "dota", name: "Dota 2", ranks: ["Immortal Top 100", "Immortal Top 500", "Immortal Draft", "Divine 5"] },
  { id: "cs2", name: "CS2", ranks: ["Global Elite", "Premier 25k+", "FACEIT Level 10"] },
  { id: "fn", name: "Fortnite", ranks: ["Unreal Top 100", "Grand Champion", "FNCS Finalist"] },
];

export default function CoachRegisterPage() {
  const router = useRouter();

  // Formal Register State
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
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [verificationPending, setVerificationPending] = useState(false);

  const currentGameObj = GAMES_LIST.find((g) => g.id === selectedGame) || GAMES_LIST[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!fullName.trim() || !dni.trim() || !email.trim() || !phone.trim() || !password) {
      setError("⚠️ Todos los campos personales (Nombre, DNI, Correo, Teléfono y Contraseña) son obligatorios para la verificación formal.");
      return;
    }

    if (dni.trim().length < 8) {
      setError("⚠️ Ingresa un número de DNI o Pasaporte válido (mínimo 8 dígitos).");
      return;
    }

    if (!isValidEmail(email)) {
      setError("⚠️ Por favor ingresa un correo electrónico válido con dominio existente (ej: .com, .pe, .org).");
      return;
    }

    const passValidation = validatePassword(password);
    if (!passValidation.isValid) {
      setError(`⚠️ La contraseña no cumple con los requisitos de seguridad:\n• ${passValidation.errors.join("\n• ")}`);
      return;
    }

    if (!gamerTag.trim() || !trackerUrl.trim()) {
      setError("⚠️ Ingresa tu GamerTag/Riot ID y la URL de tu perfil oficial (Tracker.gg / Riot / Steam) para verificar tu rango.");
      return;
    }

    // 🔞 Mandatory Checks
    if (!isOver18) {
      setError("⚠️ Debes confirmar que tienes 18 años o más según las normativas legales vigentes.");
      return;
    }

    if (!acceptTerms) {
      setError("⚠️ Debes aceptar los Términos y Condiciones y Políticas de Privacidad.");
      return;
    }

    setVerificationPending(true);
  };

  const handleApproveVerification = () => {
    setSuccess("🎉 ¡Postulación Aprobada por el Equipo de Validación GGCoach! Redirigiendo a tu Dashboard...");
    setTimeout(() => {
      router.push("/coach/dashboard");
    }, 1500);
  };

  return (
    <>
      <Navbar />
      <div className={styles.authPage}>
        <div className={`container ${styles.authContainer}`}>
          <div className={`glass-card ${styles.authCard}`}>
            <div className={styles.cardHeader}>
              <span className={styles.badgeCoach}>📋 Verificación Formal Coach</span>
              <h1 className={styles.title}>Postular como Coach en GGCoach</h1>
              <p className={styles.subtitle}>
                Completa tus datos personales y acreditación de rango. Todas las solicitudes son verificadas manualmente por nuestro equipo para asegurar la máxima calidad.
              </p>
            </div>

            {error && <div className={styles.errorAlert}>{error}</div>}
            {success && <div className={styles.successAlert}>{success}</div>}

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
              <form onSubmit={handleSubmit} className={styles.form}>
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
                  <label className={styles.label}>Contraseña Segura *</label>
                  <input
                    type="password"
                    className={styles.input}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Crea tu contraseña segura"
                  />
                  <div className={styles.passRulesHint}>
                    <p>🔒 <strong>Requisitos para una contraseña segura:</strong></p>
                    <ul>
                      <li>Mínimo 8 caracteres y sin espacios.</li>
                      <li>Incluir números (0-9).</li>
                      <li>Mezcla de mayúsculas (A-Z) y minúsculas (a-z).</li>
                      <li>Al menos un carácter especial (ej. %, &, _, +, @, #, $, !).</li>
                    </ul>
                  </div>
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

            <div className={styles.footerRow}>
              <span>¿Ya eres un Coach verificado?</span>
              <Link href="/coach/login" className={styles.linkAccent}>
                Iniciar Sesión Coach 🔑
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />

      {/* Terms Modal */}
      <TermsModal
        isOpen={showTermsModal}
        onClose={() => setShowTermsModal(false)}
      />
    </>
  );
}
