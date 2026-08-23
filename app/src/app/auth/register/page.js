"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { isValidEmail, validatePassword } from "@/utils/authValidation";
import TermsModal from "@/components/TermsModal";
import styles from "./page.module.css";

const GAMES_OPTIONS = [
  { id: "val", name: "Valorant", icon: "🎯" },
  { id: "lol", name: "League of Legends", icon: "⚔️" },
  { id: "dota", name: "Dota 2", icon: "🛡️" },
  { id: "cs2", name: "CS2", icon: "💥" },
  { id: "fn", name: "Fortnite", icon: "🏗️" },
];

export default function GamerRegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedGames, setSelectedGames] = useState(["val", "lol"]);

  // Mandatory Normative Checks
  const [isOver18, setIsOver18] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const toggleGameSelection = (gameId) => {
    setSelectedGames((prev) =>
      prev.includes(gameId) ? prev.filter((id) => id !== gameId) : [...prev, gameId]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!fullName.trim() || !username.trim() || !email.trim() || !password) {
      setError("⚠️ Por favor completa todos los campos del registro.");
      return;
    }

    if (!isValidEmail(email)) {
      setError("⚠️ Por favor ingresa un correo electrónico válido y sin espacios en blanco.");
      return;
    }

    const passValidation = validatePassword(password);
    if (!passValidation.isValid) {
      setError(`⚠️ La contraseña no cumple con los requisitos de seguridad:\n• ${passValidation.errors.join("\n• ")}`);
      return;
    }

    if (selectedGames.length === 0) {
      setError("⚠️ Selecciona al menos 1 juego de tu interés.");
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

    setSuccess("🎉 ¡Cuenta de Gamer creada con éxito! Bienvenido a GGCoach Perú.");
    setTimeout(() => {
      router.push("/gamer/dashboard");
    }, 1500);
  };

  return (
    <>
      <Navbar />
      <div className={styles.authPage}>
        <div className={`container ${styles.authContainer}`}>
          <div className={`glass-card ${styles.authCard}`}>
            <div className={styles.cardHeader}>
              <span className={styles.badgeGamer}>🎮 Registro de Gamer</span>
              <h1 className={styles.title}>Crear Tu Cuenta Gamer</h1>
              <p className={styles.subtitle}>Regístrate en 1 minuto para contratar coaches profesionales en Perú y mejorar tu nivel de juego.</p>
            </div>

            {error && <div className={styles.errorAlert}>{error}</div>}
            {success && <div className={styles.successAlert}>{success}</div>}

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.inputRow2}>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>Nombre Completo *</label>
                  <input
                    type="text"
                    className={styles.input}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="ej. Mateo Torres"
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>Username *</label>
                  <input
                    type="text"
                    className={styles.input}
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="ej. ProGamer_PE"
                  />
                </div>
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label}>Correo Electrónico *</label>
                <input
                  type="email"
                  className={styles.input}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ej. mateo.gamer@gmail.com"
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label}>Contraseña *</label>
                <input
                  type="password"
                  className={styles.input}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Crea una contraseña segura"
                />
                {password.length > 0 && (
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

            <div className={styles.footerRow}>
              <span>¿Ya tienes una cuenta?</span>
              <Link href="/auth/login" className={styles.linkAccent}>
                Iniciar Sesión 🔑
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
