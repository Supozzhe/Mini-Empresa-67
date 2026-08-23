"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { isValidEmail } from "@/utils/authValidation";
import styles from "./page.module.css";

export default function CoachLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("coach.darkphoenix@ggcoach.pe");
  const [password, setPassword] = useState("Phoenix2026@#");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("⚠️ Por favor ingresa tu correo y contraseña de Coach.");
      return;
    }

    if (!isValidEmail(email)) {
      setError("⚠️ Por favor ingresa un correo de dominio válido existente.");
      return;
    }

    setSuccess("✅ Autenticación exitosa. Redirigiendo a tu Dashboard del Coach...");
    setTimeout(() => {
      router.push("/coach/dashboard");
    }, 1200);
  };

  return (
    <>
      <Navbar />
      <div className={styles.authPage}>
        <div className={`container ${styles.authContainer}`}>
          <div className={`glass-card ${styles.authCard}`}>
            <div className={styles.cardHeader}>
              <span className={styles.badgeCoach}>🏆 Portal Coach</span>
              <h1 className={styles.title}>Iniciar Sesión como Coach</h1>
              <p className={styles.subtitle}>Acceso exclusivo para coaches verificados de GGCoach Perú.</p>
            </div>

            {error && <div className={styles.errorAlert}>{error}</div>}
            {success && <div className={styles.successAlert}>{success}</div>}

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.inputGroup}>
                <label className={styles.label}>Correo Electrónico de Coach *</label>
                <input
                  type="email"
                  className={styles.input}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ej. coach.darkphoenix@ggcoach.pe"
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label}>Contraseña *</label>
                <input
                  type="password"
                  className={styles.input}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Ingresa tu contraseña"
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: "100%", marginTop: "10px" }}>
                🏆 Acceder a Mi Panel Coach ➔
              </button>
            </form>

            <div className={styles.footerRow}>
              <span>¿Aún no eres coach o deseas postular?</span>
              <Link href="/coach/register" className={styles.linkAccent}>
                Postulación & Verificación Formal 📋
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
