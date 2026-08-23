"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import styles from "./page.module.css";

export default function CoachDashboardPage() {
  const [activeTab, setActiveTab] = useState("notificaciones");

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "booking",
      title: "🎉 ¡Nueva Reserva de Live Coaching 1v1!",
      detail: "Gamer: ProGamer_PE (Riot ID)",
      email: "gamer.peru@gmail.com",
      time: "Hoy — 15:00 hrs (Hora de Lima)",
      amount: "S/. 35.00 PEN (Pagado vía Yape)",
      unread: true,
      timestamp: "Hace 2 minutos",
    },
    {
      id: 2,
      type: "message",
      title: "💬 Nuevo mensaje de ProGamer_PE",
      detail: '"Hola coach, ya estoy listo para la sesión de hoy sobre Jett."',
      unread: true,
      timestamp: "Hace 1 minuto",
    },
    {
      id: 3,
      type: "payout",
      title: "💰 Retiro Procesado a Yape",
      detail: "Se transfirió S/. 180.00 PEN a tu cuenta Yape (987 654 ***).",
      unread: false,
      timestamp: "Ayer a las 18:30 hrs",
    },
    {
      id: 4,
      type: "review",
      title: "⭐ Nueva Reseña de 5 estrellas",
      detail: 'Carlos M. dejó una reseña: "Excelente coach, subí de Plata a Diamante en 2 semanas."',
      unread: false,
      timestamp: "Hace 3 días",
    },
  ]);

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <>
      <Navbar />
      <div className={styles.dashboardPage}>
        <div className={`container ${styles.dashboardContainer}`}>

          {/* Coach Header */}
          <div className={styles.dashHeader}>
            <div className={styles.coachProfileInfo}>
              <span className={styles.coachAvatar}>🧑‍💻</span>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                  <h1 className={styles.coachName}>Panel del Coach — DarkPhoenix 🇵🇪</h1>
                  <span style={{
                    padding: "3px 10px",
                    borderRadius: "12px",
                    background: "rgba(16, 185, 129, 0.15)",
                    border: "1px solid rgba(16, 185, 129, 0.35)",
                    color: "var(--accent-green)",
                    fontSize: "0.75rem",
                    fontWeight: "700"
                  }}>
                    ✓ Identity & Rank Verified (DNI 72849***)
                  </span>
                </div>
                <p className={styles.coachSub}>Especialidad: Valorant (Radiant) • Gestión de citas, billetera y notificaciones en tiempo real</p>
              </div>
            </div>
            <div className={styles.walletBadge}>
              <span>💰 Balance Disponible:</span>
              <strong>S/. 345.00 PEN</strong>
            </div>
          </div>

          {/* Dashboard Navigation Tabs */}
          <div className={styles.dashTabs}>
            <button
              className={`${styles.dashTab} ${activeTab === "notificaciones" ? styles.activeTab : ""}`}
              onClick={() => setActiveTab("notificaciones")}
            >
              🔔 Notificaciones {unreadCount > 0 && <span className={styles.badgeNotif}>{unreadCount}</span>}
            </button>
            <button
              className={`${styles.dashTab} ${activeTab === "citas" ? styles.activeTab : ""}`}
              onClick={() => setActiveTab("citas")}
            >
              📅 Mis Citas
            </button>
            <button
              className={`${styles.dashTab} ${activeTab === "billetera" ? styles.activeTab : ""}`}
              onClick={() => setActiveTab("billetera")}
            >
              💼 Billetera & Retiros
            </button>
          </div>

          {/* ═══ TAB: NOTIFICACIONES ═══ */}
          {activeTab === "notificaciones" && (
            <div className={`glass-card ${styles.dashCard}`}>
              <div className={styles.cardHeaderRow}>
                <div>
                  <h2 className={styles.cardTitle}>Centro de Notificaciones</h2>
                  <p className={styles.cardSub}>
                    Aquí recibirás los avisos de nuevas reservas, pagos recibidos y mensajes directos.
                  </p>
                </div>
                {unreadCount > 0 && (
                  <button className="btn btn-secondary btn-sm" onClick={markAllAsRead}>
                    Marcar todas como leídas ✓
                  </button>
                )}
              </div>

              <div className={styles.notificationsList}>
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className={`${styles.notifCard} ${notif.unread ? styles.unreadNotif : ""}`}
                  >
                    <div className={styles.notifMain}>
                      <div className={styles.notifTitleRow}>
                        <h3 className={styles.notifTitle}>{notif.title}</h3>
                        <span className={styles.notifTime}>{notif.timestamp}</span>
                      </div>
                      <p className={styles.notifDetail}>{notif.detail}</p>
                      {notif.amount && (
                        <div className={styles.notifMeta}>
                          <span>💵 {notif.amount}</span> · <span>🕒 {notif.time}</span> · <span>📧 {notif.email}</span>
                        </div>
                      )}
                    </div>
                    {notif.unread && <span className={styles.unreadDot} />}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ═══ TAB: MIS CITAS ═══ */}
          {activeTab === "citas" && (
            <div className={`glass-card ${styles.dashCard}`}>
              <h2 className={styles.cardTitle}>Próximas Sesiones Programadas</h2>
              <div className={styles.appointmentsList}>
                <div className={styles.appointmentCard}>
                  <div className={styles.appointHeader}>
                    <div>
                      <strong>ProGamer_PE</strong> (Live Coaching 1v1)
                      <div className={styles.appointTime}>📅 Hoy — 15:00 hrs · Duración: 1 hora</div>
                    </div>
                    <span className="badge badge-verified">✅ Pago Confirmado (Yape)</span>
                  </div>
                  <div className={styles.appointActions}>
                    <a href="/checkout" className="btn btn-primary btn-sm">
                      💬 Abrir Chat Web con Gamer
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ═══ TAB: BILLETERA ═══ */}
          {activeTab === "billetera" && (
            <div className={`glass-card ${styles.dashCard}`}>
              <h2 className={styles.cardTitle}>Mi Billetera (Soles PEN)</h2>
              <p className={styles.cardSub}>Retira tus ganancias directamente a Yape, Plin o tu cuenta bancaria peruana.</p>
              <div className={styles.payoutForm}>
                <div className={styles.payoutBalance}>
                  <span>Balance acumulado:</span>
                  <span className={styles.payoutAmount}>S/. 345.00 PEN</span>
                </div>
                <button className="btn btn-primary">
                  💸 Solicitar Retiro a Yape / Plin / BCP
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
      <Footer />
    </>
  );
}
