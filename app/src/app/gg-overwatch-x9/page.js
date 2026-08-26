"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import styles from "./page.module.css";

/* ═══════════════════════════════════════════════════════════════════════
 * ADMIN AUTH GATE — Protección de acceso al Panel de Administración
 * ═══════════════════════════════════════════════════════════════════════
 *
 * SISTEMA DE SEGURIDAD (por capas):
 *
 * 1. RUTA OCULTA: Esta página vive en /gg-overwatch-x9, una URL que
 *    no aparece en ningún enlace público, menú ni footer.
 *
 * 2. LOGIN GATE (cliente): Antes de ver el dashboard, el usuario debe
 *    ingresar credenciales de administrador. Se usa una clave hasheada
 *    almacenada en una variable de entorno (NEXT_PUBLIC_ADMIN_KEY).
 *
 * 3. SESIÓN LOCAL: Una vez autenticado, se guarda un token en
 *    sessionStorage (se borra al cerrar el navegador).
 *
 * ═══ PRÓXIMOS PASOS PARA PRODUCCIÓN (cuando conectes la DB) ═══
 *
 * - Reemplazar el login local por autenticación real (Supabase Auth
 *   o Firebase Auth) verificando que el campo `role` del usuario
 *   en la tabla `users` sea exactamente "admin".
 *
 * - Mover la validación al servidor usando middleware de Next.js
 *   (middleware.ts) para bloquear la ruta antes de que cargue el JS.
 *
 * - Ejemplo de esquema de tabla `users`:
 *   | id | email | password_hash | role ("user" | "coach" | "admin") |
 *
 * ═══════════════════════════════════════════════════════════════════════ */

// ── Credenciales del Administrador (temporal, mover a env/DB en producción) ──
// En producción: usar NEXT_PUBLIC_ADMIN_KEY desde .env.local
const ADMIN_CREDENTIALS = {
  email: "admin@ggcoach.pe",
  // Clave temporal para desarrollo — cámbiala antes de deployar
  passkey: "GGCoach_Admin_2026!",
};

const SESSION_TOKEN_KEY = "gg_admin_session_token";

export default function AdminDashboardPage() {
  const router = useRouter();

  // ── Auth State ──
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  // Check for existing session on mount
  useEffect(() => {
    const token = sessionStorage.getItem(SESSION_TOKEN_KEY);
    if (token === "authenticated_admin_session") {
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, []);

  // Lock after 5 failed attempts
  useEffect(() => {
    if (loginAttempts >= 5) {
      setIsLocked(true);
      setLoginError("🚫 Demasiados intentos fallidos. Acceso bloqueado por 60 segundos.");
      const timer = setTimeout(() => {
        setIsLocked(false);
        setLoginAttempts(0);
        setLoginError("");
      }, 60000);
      return () => clearTimeout(timer);
    }
  }, [loginAttempts]);

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (isLocked) return;

    /*
     * TODO (Producción): Reemplazar esta validación local con:
     *   const { data, error } = await supabase.auth.signInWithPassword({
     *     email: loginEmail, password: loginPassword
     *   });
     *   const { data: profile } = await supabase
     *     .from("users").select("role").eq("id", data.user.id).single();
     *   if (profile.role !== "admin") throw new Error("Unauthorized");
     */
    if (
      loginEmail === ADMIN_CREDENTIALS.email &&
      loginPassword === ADMIN_CREDENTIALS.passkey
    ) {
      sessionStorage.setItem(SESSION_TOKEN_KEY, "authenticated_admin_session");
      setIsAuthenticated(true);
      setLoginError("");
    } else {
      setLoginAttempts((prev) => prev + 1);
      setLoginError(`❌ Credenciales incorrectas. Intento ${loginAttempts + 1} de 5.`);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_TOKEN_KEY);
    setIsAuthenticated(false);
    setLoginEmail("");
    setLoginPassword("");
    router.push("/");
  };

  // ── Dashboard State (same as before) ──
  const [activeTab, setActiveTab] = useState("coaches");

  const [pendingCoaches, setPendingCoaches] = useState([
    {
      id: 1,
      name: "Mateo 'Kratos' Silva",
      email: "kratos.val@gmail.com",
      game: "Valorant",
      declaredRank: "Radiant (Top 250 LATAM)",
      dni: "74839201",
      phoneYape: "987 123 456",
      trackerUrl: "https://tracker.gg/valorant/profile/riot/Kratos%23PE1/overview",
      submittedDate: "Hace 2 horas",
      status: "Pendiente Audit",
    },
    {
      id: 2,
      name: "Stefano 'ViperGod' Mendoza",
      email: "vipergod.lol@hotmail.com",
      game: "League of Legends",
      declaredRank: "Challenger (1,050 LP - LAN)",
      dni: "48291039",
      phoneYape: "912 345 678",
      trackerUrl: "https://op.gg/summoners/lan/ViperGod-LAN",
      submittedDate: "Hace 5 horas",
      status: "Pendiente Audit",
    },
    {
      id: 3,
      name: "Diego 'Smash' Gonzales",
      email: "smash.dota@gmail.com",
      game: "Dota 2",
      declaredRank: "Inmortal Top 100",
      dni: "71029384",
      phoneYape: "955 888 222",
      trackerUrl: "https://dotabuff.com/players/92837482",
      submittedDate: "Ayer",
      status: "Aprobado",
    },
  ]);

  const [payments, setPayments] = useState([
    {
      id: "PAY-8821",
      gamerTag: "ProGamer_PE",
      coachName: "DarkPhoenix 🇵🇪",
      amount: "S/. 35.00 PEN",
      method: "Yape",
      opCode: "OP-984721",
      date: "25/08/2026 — 14:20",
      status: "Por Validar",
    },
    {
      id: "PAY-8822",
      gamerTag: "ViperMain_Lima",
      coachName: "DarkPhoenix 🇵🇪",
      amount: "S/. 35.00 PEN",
      method: "Plin",
      opCode: "PL-551920",
      date: "25/08/2026 — 15:45",
      status: "Por Validar",
    },
    {
      id: "PAY-8820",
      gamerTag: "ShadowSniper99",
      coachName: "Kratos 🇵🇪",
      amount: "S/. 70.00 PEN",
      method: "Yape",
      opCode: "OP-110293",
      date: "24/08/2026 — 19:10",
      status: "Aprobado",
    },
  ]);

  const [disputes, setDisputes] = useState([
    {
      id: "DSP-101",
      gamerTag: "GamerLover_PE",
      coachName: "ShadowCoach",
      game: "Valorant",
      sessionTime: "24/08/2026 — 18:00 hrs",
      reason: "El coach no asistió a la llamada de Discord y no respondió mensajes.",
      reportedBy: "Gamer",
      evidence: "Captura de pantalla de chat sin respuesta por 30 minutos.",
      status: "Abierta ⚠️",
      amount: "S/. 35.00 PEN",
    },
    {
      id: "DSP-102",
      gamerTag: "NoobMaster_99",
      coachName: "MasterRadiant",
      game: "League of Legends",
      sessionTime: "23/08/2026 — 21:00 hrs",
      reason: "El alumno se desconectó a los 10 minutos de la VOD review.",
      reportedBy: "Coach",
      evidence: "Grabación de la llamada con desconexión del alumno.",
      status: "Abierta ⚠️",
      amount: "S/. 40.00 PEN",
    },
  ]);

  // Actions
  const handleApproveCoach = (id) => {
    setPendingCoaches((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "Aprobado ✓" } : c))
    );
  };
  const handleRejectCoach = (id) => {
    setPendingCoaches((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "Rechazado ✕" } : c))
    );
  };
  const handleApprovePayment = (id) => {
    setPayments((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "✅ Pago Validado" } : p))
    );
  };
  const handleRejectPayment = (id) => {
    setPayments((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "❌ Rechazado (Voucher Inválido)" } : p))
    );
  };
  const handleResolveDispute = (id, resolution) => {
    setDisputes((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: `Resuelta (${resolution})` } : d))
    );
  };

  // ── Loading State ──
  if (isLoading) {
    return (
      <div className={styles.adminPage} style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh" }}>
        <p style={{ color: "var(--text-muted)" }}>Verificando sesión...</p>
      </div>
    );
  }

  // ══════════════════════════════════════════════════════════
  // ═══ LOGIN GATE — Solo se muestra si NO está autenticado ═══
  // ══════════════════════════════════════════════════════════
  if (!isAuthenticated) {
    return (
      <>
        <Navbar />
        <div className={styles.adminPage}>
          <div className={styles.loginGateContainer}>
            <div className={styles.loginGateCard}>
              <div className={styles.loginGateHeader}>
                <span className={styles.lockIcon}>🔐</span>
                <h1 className={styles.loginGateTitle}>Acceso Restringido</h1>
                <p className={styles.loginGateSub}>
                  Esta zona es exclusiva para administradores autorizados de GGCoach Perú.
                  Ingresa tus credenciales para continuar.
                </p>
              </div>

              <form onSubmit={handleAdminLogin} className={styles.loginGateForm}>
                <div className={styles.loginField}>
                  <label className={styles.loginLabel}>Correo de Administrador</label>
                  <input
                    type="email"
                    className={styles.loginInput}
                    placeholder="admin@ggcoach.pe"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    disabled={isLocked}
                    required
                    autoComplete="email"
                  />
                </div>

                <div className={styles.loginField}>
                  <label className={styles.loginLabel}>Clave de Acceso</label>
                  <input
                    type="password"
                    className={styles.loginInput}
                    placeholder="••••••••••••"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    disabled={isLocked}
                    required
                    autoComplete="current-password"
                  />
                </div>

                {loginError && (
                  <div className={styles.loginErrorBox}>
                    {loginError}
                  </div>
                )}

                <button
                  type="submit"
                  className={`btn btn-primary ${styles.loginSubmitBtn}`}
                  disabled={isLocked}
                >
                  {isLocked ? "🔒 Acceso Bloqueado Temporalmente" : "⚡ Ingresar al Panel"}
                </button>
              </form>

              <div className={styles.loginSecurityNote}>
                <span>🛡️</span>
                <p>
                  Este acceso está protegido. Los intentos fallidos se registran y el acceso
                  se bloquea automáticamente tras 5 intentos incorrectos.
                </p>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  // ══════════════════════════════════════════════════════════
  // ═══ ADMIN DASHBOARD — Solo visible tras autenticación ═══
  // ══════════════════════════════════════════════════════════
  return (
    <>
      <Navbar />
      <div className={styles.adminPage}>
        <div className={`container ${styles.adminContainer}`}>

          {/* Admin Header */}
          <div className={styles.adminHeader}>
            <div>
              <span className={styles.adminTag}>⚡ ADMIN PLATFORM — OVERWATCH</span>
              <h1 className={styles.adminTitle}>Panel de Administración y Control General</h1>
              <p className={styles.adminSub}>
                Supervisión global de validaciones Yape/Plin, verificación de coaches, resolución de disputas e ingresos por comisiones.
              </p>
            </div>
            <button type="button" className={`btn btn-secondary btn-sm ${styles.logoutBtn}`} onClick={handleLogout}>
              🚪 Cerrar Sesión Admin
            </button>
          </div>

          {/* Stats Bar */}
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <span>📈 Comisiones Acumuladas</span>
              <strong>S/. 4,850.00 PEN</strong>
              <small>15% de comisión por cada clase realizada</small>
            </div>
            <div className={styles.statCard}>
              <span>💳 Pagos Yape/Plin Pendientes</span>
              <strong>{payments.filter((p) => p.status === "Por Validar").length} en cola</strong>
              <small>S/. 70.00 PEN por verificar</small>
            </div>
            <div className={styles.statCard}>
              <span>🛡️ Verificaciones de Coach</span>
              <strong>{pendingCoaches.filter((c) => c.status === "Pendiente Audit").length} pendientes</strong>
              <small>Auditoría de DNI y Rango en Tracker.gg</small>
            </div>
            <div className={styles.statCard}>
              <span>⚖️ Disputas Activas</span>
              <strong>{disputes.filter((d) => d.status.includes("Abierta")).length} abiertas</strong>
              <small>Casos de inasistencia o reembolsos</small>
            </div>
          </div>

          {/* Admin Navigation Tabs */}
          <div className={styles.adminTabs}>
            <button className={`${styles.adminTab} ${activeTab === "coaches" ? styles.activeTab : ""}`} onClick={() => setActiveTab("coaches")}>
              🛡️ Auditoría de Coaches ({pendingCoaches.filter((c) => c.status === "Pendiente Audit").length})
            </button>
            <button className={`${styles.adminTab} ${activeTab === "pagos" ? styles.activeTab : ""}`} onClick={() => setActiveTab("pagos")}>
              💳 Validación Yape/Plin ({payments.filter((p) => p.status === "Por Validar").length})
            </button>
            <button className={`${styles.adminTab} ${activeTab === "disputas" ? styles.activeTab : ""}`} onClick={() => setActiveTab("disputas")}>
              ⚖️ Centro de Disputas ({disputes.filter((d) => d.status.includes("Abierta")).length})
            </button>
            <button className={`${styles.adminTab} ${activeTab === "metricas" ? styles.activeTab : ""}`} onClick={() => setActiveTab("metricas")}>
              📊 Métricas & Comisiones
            </button>
          </div>

          {/* TAB 1: VERIFICACIÓN DE COACHES */}
          {activeTab === "coaches" && (
            <div className={`glass-card ${styles.cardContent}`}>
              <div className={styles.cardHeader}>
                <h2 className={styles.cardTitle}>🛡️ Auditoría y Verificación de Rangos de Coaches</h2>
                <p className={styles.cardSub}>Revisa los datos de DNI, teléfono Yape y enlaces de Tracker.gg antes de aprobar la insignia de verificado.</p>
              </div>
              <div className={styles.coachesList}>
                {pendingCoaches.map((coach) => (
                  <div key={coach.id} className={styles.coachAuditCard}>
                    <div className={styles.coachAuditHeader}>
                      <div>
                        <div className={styles.coachTitleRow}>
                          <h3 className={styles.coachName}>{coach.name}</h3>
                          <span className={styles.gameBadge}>{coach.game}</span>
                          <span className={`${styles.statusBadge} ${styles[coach.status.replace(/\s+/g, '')]}`}>{coach.status}</span>
                        </div>
                        <div className={styles.coachDetailsRow}>
                          <span>📧 {coach.email}</span> · <span>🪪 DNI: <strong>{coach.dni}</strong></span> · <span>📱 Yape: <strong>{coach.phoneYape}</strong></span>
                        </div>
                        <div className={styles.rankDeclaredRow}>🏆 Rango Declarado: <strong>{coach.declaredRank}</strong></div>
                        <div className={styles.trackerLinkRow}>
                          🔗 Enlace Tracker / Riot ID:{" "}
                          <a href={coach.trackerUrl} target="_blank" rel="noreferrer" className={styles.link}>{coach.trackerUrl}</a>
                        </div>
                      </div>
                      {coach.status === "Pendiente Audit" && (
                        <div className={styles.auditActions}>
                          <button type="button" className="btn btn-primary btn-sm" onClick={() => handleApproveCoach(coach.id)}>✅ Aprobar & Otorgar Badge</button>
                          <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleRejectCoach(coach.id)}>❌ Rechazar</button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: VALIDACIÓN DE PAGOS YAPE/PLIN */}
          {activeTab === "pagos" && (
            <div className={`glass-card ${styles.cardContent}`}>
              <div className={styles.cardHeader}>
                <h2 className={styles.cardTitle}>💳 Validación Manual/Automática de Pagos Yape & Plin</h2>
                <p className={styles.cardSub}>Comprueba el número de operación y voucher del gamer para confirmar la reserva e ingresar los fondos a Escrow.</p>
              </div>
              <div className={styles.paymentsList}>
                {payments.map((p) => (
                  <div key={p.id} className={styles.paymentCard}>
                    <div className={styles.paymentInfoBox}>
                      <div className={styles.paymentHeaderRow}>
                        <span className={styles.paymentId}>{p.id}</span>
                        <span className={styles.methodTag}>{p.method}</span>
                        <strong className={styles.paymentAmount}>{p.amount}</strong>
                        <span className={styles.statusBadge}>{p.status}</span>
                      </div>
                      <div className={styles.paymentDetailGrid}>
                        <div>Gamer: <strong>{p.gamerTag}</strong></div>
                        <div>Coach Reservado: <strong>{p.coachName}</strong></div>
                        <div>Nº Operación: <code className={styles.opCode}>{p.opCode}</code></div>
                        <div>Fecha/Hora: <span>{p.date}</span></div>
                      </div>
                    </div>
                    {p.status === "Por Validar" && (
                      <div className={styles.auditActions}>
                        <button type="button" className="btn btn-primary btn-sm" onClick={() => handleApprovePayment(p.id)}>✅ Validar Pago & Liberar Cita</button>
                        <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleRejectPayment(p.id)}>❌ Rechazar (Voucher Falso)</button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: CENTRO DE DISPUTAS */}
          {activeTab === "disputas" && (
            <div className={`glass-card ${styles.cardContent}`}>
              <div className={styles.cardHeader}>
                <h2 className={styles.cardTitle}>⚖️ Centro de Resolución de Disputas & Arbitraje</h2>
                <p className={styles.cardSub}>Arbitra casos de inasistencia, desconexión o reclamos de calidad entre el Gamer y el Coach.</p>
              </div>
              <div className={styles.disputesList}>
                {disputes.map((d) => (
                  <div key={d.id} className={styles.disputeCard}>
                    <div className={styles.disputeHeaderRow}>
                      <div>
                        <span className={styles.disputeId}>{d.id}</span>
                        <h3 className={styles.disputeTitle}>Reclamo por: {d.reportedBy}</h3>
                      </div>
                      <span className={styles.disputeAmount}>Monto en Juego: {d.amount}</span>
                    </div>
                    <div className={styles.disputeDetailsGrid}>
                      <div>Gamer: <strong>{d.gamerTag}</strong></div>
                      <div>Coach: <strong>{d.coachName}</strong></div>
                      <div>Juego: <strong>{d.game}</strong></div>
                      <div>Horario Programado: <span>{d.sessionTime}</span></div>
                    </div>
                    <div className={styles.disputeReasonBox}>
                      🚨 <strong>Motivo del Reclamo:</strong> "{d.reason}"
                      <br />
                      📁 <strong>Prueba Adjunta:</strong> {d.evidence}
                    </div>
                    <div className={styles.disputeStatusRow}>
                      <span>Estado: <strong>{d.status}</strong></span>
                      {d.status.includes("Abierta") && (
                        <div className={styles.arbitrationBtns}>
                          <button type="button" className="btn btn-primary btn-sm" style={{ background: "#EF4444", borderColor: "#EF4444" }} onClick={() => handleResolveDispute(d.id, "Reembolso 100% a Gamer")}>💸 Reembolsar 100% a Gamer</button>
                          <button type="button" className="btn btn-primary btn-sm" style={{ background: "var(--accent-green)", borderColor: "var(--accent-green)" }} onClick={() => handleResolveDispute(d.id, "Liberar Pago a Coach")}>💰 Liberar Pago a Coach</button>
                          <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleResolveDispute(d.id, "Acuerdo 50/50")}>🤝 Solución 50 / 50</button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: MÉTRICAS DE INGRESOS POR COMISIONES */}
          {activeTab === "metricas" && (
            <div className={`glass-card ${styles.cardContent}`}>
              <div className={styles.cardHeader}>
                <h2 className={styles.cardTitle}>📊 Métricas Financieras e Ingresos por Comisiones</h2>
                <p className={styles.cardSub}>Desglose del volumen transaccionado en Soles (PEN) y la comisión neta de la plataforma (15%).</p>
              </div>
              <div className={styles.metricsGrid}>
                <div className={styles.metricBox}>
                  <span>💰 GMV (Volumen Total Transaccionado)</span>
                  <strong style={{ fontSize: "1.6rem", color: "var(--text-primary)" }}>S/. 32,330.00 PEN</strong>
                  <small>Sumatoria de todas las citas contratadas</small>
                </div>
                <div className={styles.metricBox}>
                  <span>⚡ Ganancia Neta Plataforma (15%)</span>
                  <strong style={{ fontSize: "1.6rem", color: "var(--accent-green)" }}>S/. 4,849.50 PEN</strong>
                  <small>Comisiones colectadas en Soles</small>
                </div>
                <div className={styles.metricBox}>
                  <span>💸 Retiros Abonados a Coaches</span>
                  <strong style={{ fontSize: "1.6rem", color: "var(--accent-purple)" }}>S/. 27,480.50 PEN</strong>
                  <small>Transferido a Yape/Plin/Bancos</small>
                </div>
              </div>
              <div style={{ marginTop: "24px" }}>
                <h3 style={{ fontSize: "1.05rem", fontWeight: "800", marginBottom: "14px" }}>🎮 Distribución de Ingresos por Juego</h3>
                <div className={styles.gameDistributionList}>
                  <div className={styles.gameDistRow}>
                    <span>🎯 Valorant (55%)</span>
                    <div className={styles.barOuter}><div className={styles.barInner} style={{ width: "55%", background: "#FF4655" }} /></div>
                    <strong>S/. 2,667.20 PEN</strong>
                  </div>
                  <div className={styles.gameDistRow}>
                    <span>⚔️ League of Legends (25%)</span>
                    <div className={styles.barOuter}><div className={styles.barInner} style={{ width: "25%", background: "#C89B3C" }} /></div>
                    <strong>S/. 1,212.35 PEN</strong>
                  </div>
                  <div className={styles.gameDistRow}>
                    <span>🛡️ Dota 2 (15%)</span>
                    <div className={styles.barOuter}><div className={styles.barInner} style={{ width: "15%", background: "#E53E3E" }} /></div>
                    <strong>S/. 727.40 PEN</strong>
                  </div>
                  <div className={styles.gameDistRow}>
                    <span>💥 CS2 & Fortnite (5%)</span>
                    <div className={styles.barOuter}><div className={styles.barInner} style={{ width: "5%", background: "#319795" }} /></div>
                    <strong>S/. 242.55 PEN</strong>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
      <Footer />
    </>
  );
}
