"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import styles from "./page.module.css";

export default function GamerLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("gamer.peru@gmail.com");
  const [password, setPassword] = useState("••••••••");
  const [rememberMe, setRememberMe] = useState(true);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!email.trim() || !password.trim()) {
      setError("⚠️ Por favor ingresa tu correo y contraseña.");
      return;
    }

    setSuccess("¡Inicio de sesión exitoso! Redirigiendo a tu panel gamer...");
    setTimeout(() => {
      router.push("/gamer/dashboard");
    }, 1200);
  };

  return (
    <>
      <Navbar />
      <div className={styles.authPage}>
        <div className={`container ${styles.authContainer}`}>
          <div className={`glass-card ${styles.authCard}`}>
            <div className={styles.cardHeader}>
              <span className={styles.badgeGamer}>🎮 Zona Gamers</span>
              <h1 className={styles.title}>Iniciar Sesión como Gamer</h1>
              <p className={styles.subtitle}>Accede a tu panel para ver tus sesiones, chatear con tu coach y ver tus comprobantes.</p>
            </div>

            {error && <div className={styles.errorAlert}>{error}</div>}
            {success && <div className={styles.successAlert}>{success}</div>}

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.inputGroup}>
                <label className={styles.label}>Correo Electrónico o GamerTag</label>
                <input
                  type="text"
                  className={styles.input}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ej. gamer.peru@gmail.com o ProGamer_PE"
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label}>Contraseña</label>
                <input
                  type="password"
                  className={styles.input}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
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
                🎮 Ingresar a Mi Panel Gamer ➔
              </button>

              <div className={styles.divider}>
                <span>o ingresa con</span>
              </div>

              <div className={styles.socialRow}>
                <button
                  type="button"
                  className={styles.socialBtn}
                  onClick={() => { setSuccess("Autenticando con Google..."); setTimeout(() => router.push("/gamer/dashboard"), 1000); }}
                >
                  🌐 Google
                </button>
                <button
                  type="button"
                  className={styles.socialBtn}
                  onClick={() => { setSuccess("Autenticando con Discord..."); setTimeout(() => router.push("/gamer/dashboard"), 1000); }}
                >
                  🎧 Discord
                </button>
              </div>
            </form>

            <div className={styles.footerRow}>
              <span>¿Aún no tienes cuenta?</span>
              <Link href="/auth/register" className={styles.linkAccent}>
                Crear Cuenta Gamer ✨
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
