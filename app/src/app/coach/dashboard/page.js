"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import styles from "./page.module.css";

export default function CoachDashboardPage() {
  const [activeTab, setActiveTab] = useState("notificaciones");

  // Notifications state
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

  // Appointments state
  const [appointments, setAppointments] = useState([
    {
      id: 101,
      gamerTag: "ProGamer_PE",
      game: "Valorant",
      mode: "Live Coaching 1v1 + VOD Review",
      currentRank: "Plata III",
      targetRank: "Diamante I",
      date: "Hoy, 23 de Agosto",
      time: "15:00 hrs (Hora de Lima)",
      price: "S/. 35.00 PEN",
      paymentMethod: "Yape (Confirmado)",
      status: "Pendiente",
      notes: "Quiero mejorar mis rotaciones en Ascent con Jett y mi posicionamiento de mira.",
    },
    {
      id: 102,
      gamerTag: "ViperMain_Lima",
      game: "Valorant",
      mode: "Revisión de Partida Grabada (VOD)",
      currentRank: "Oro II",
      targetRank: "Inmortal",
      date: "Mañana, 24 de Agosto",
      time: "18:30 hrs (Hora de Lima)",
      price: "S/. 35.00 PEN",
      paymentMethod: "Plin (Confirmado)",
      status: "Confirmada",
      notes: "Grabación de partida jugada en servidor LAN (Bogotá).",
    },
    {
      id: 103,
      gamerTag: "ShadowSniper99",
      game: "Valorant",
      mode: "Duo Queue Pedagógico (aprender jugando)",
      currentRank: "Platino I",
      targetRank: "Ascendente",
      date: "25 de Agosto",
      time: "20:00 hrs (Hora de Lima)",
      price: "S/. 70.00 PEN (2 horas)",
      paymentMethod: "BCP (Confirmado)",
      status: "Finalizada",
      notes: "Sesión completada con éxito. Esperando confirmación y reseña del gamer.",
    },
  ]);

  // Wallet & Withdrawals state
  const [balance, setBalance] = useState(1480);
  const [escrowBalance, setEscrowBalance] = useState(320);
  const [payouts, setPayouts] = useState([
    { id: 1, method: "Yape (987 654 ***)", amount: 180, date: "22/08/2026", status: "✅ Transferido" },
    { id: 2, method: "BCP CCI (002-191-***)", amount: 450, date: "15/08/2026", status: "✅ Transferido" },
    { id: 3, method: "Plin (912 345 ***)", amount: 200, date: "08/08/2026", status: "✅ Transferido" },
  ]);

  // Payout Modal State
  const [showPayoutModal, setShowPayoutModal] = useState(false);
  const [payoutMethod, setPayoutMethod] = useState("yape");
  const [payoutDestination, setPayoutDestination] = useState("987 654 321");
  const [payoutAmount, setPayoutAmount] = useState(250);
  const [payoutSuccessMsg, setPayoutSuccessMsg] = useState("");

  // Chat Modal State
  const [activeChatGamer, setActiveChatGamer] = useState(null);
  const [chatMessages, setChatMessages] = useState([
    { sender: "gamer", text: "¡Hola Coach DarkPhoenix! Ya estoy conectado en Discord para la sesión.", time: "14:58" },
    { sender: "coach", text: "¡Perfecto ProGamer_PE! En 2 minutos abrimos la sala personalizada de Valorant.", time: "14:59" },
  ]);
  const [newMsg, setNewMsg] = useState("");

  // Availability Schedule state
  const [schedule, setSchedule] = useState({
    Lunes: { manana: true, tarde: true, noche: true },
    Martes: { manana: false, tarde: true, noche: true },
    Miercoles: { manana: true, tarde: true, noche: true },
    Jueves: { manana: true, tarde: false, noche: true },
    Viernes: { manana: true, tarde: true, noche: true },
    Sabado: { manana: true, tarde: true, noche: true },
    Domingo: { manana: false, tarde: true, noche: false },
  });

  // Profile Edit State
  const [hourlyRate, setHourlyRate] = useState(35);
  const [bio, setBio] = useState("Coach profesional de Valorant con más de 3 años de experiencia en torneos competitivos de Perú y LATAM. Especialista en Duelistas e Iniciadores.");
  const [trackerUrl, setTrackerUrl] = useState("https://tracker.gg/valorant/profile/riot/DarkPhoenix%23PE1/overview");
  const [agentsTaught, setAgentsTaught] = useState("Jett, Reyna, Sova, Fade, Raze");
  const [socialTwitch, setSocialTwitch] = useState("https://twitch.tv/darkphoenix_coaching");
  const [socialDiscord, setSocialDiscord] = useState("DarkPhoenix#0001");
  const [profileSuccessMsg, setProfileSuccessMsg] = useState("");

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const unreadCount = notifications.filter((n) => n.unread).length;

  const toggleScheduleShift = (day, shift) => {
    setSchedule((prev) => ({
      ...prev,
      [day]: { ...prev[day], [shift]: !prev[day][shift] },
    }));
  };

  const handleRequestPayout = (e) => {
    e.preventDefault();
    if (payoutAmount <= 0 || payoutAmount > balance) {
      alert("El monto de retiro debe ser mayor a 0 y menor o igual al balance disponible.");
      return;
    }
    setBalance((prev) => prev - Number(payoutAmount));
    const newPayout = {
      id: Date.now(),
      method: `${payoutMethod.toUpperCase()} (${payoutDestination})`,
      amount: Number(payoutAmount),
      date: "Hoy",
      status: "⏳ En Proceso (24h)",
    };
    setPayouts([newPayout, ...payouts]);
    setPayoutSuccessMsg(`✅ Solicitud de retiro de S/. ${payoutAmount}.00 PEN a ${payoutMethod.toUpperCase()} registrada. Se transferirá en menos de 24 horas.`);
    setTimeout(() => {
      setShowPayoutModal(false);
      setPayoutSuccessMsg("");
    }, 2000);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMsg.trim()) return;
    setChatMessages([...chatMessages, { sender: "coach", text: newMsg, time: "Ahora" }]);
    setNewMsg("");
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setProfileSuccessMsg("✅ Datos del perfil y prueba de rango actualizados exitosamente.");
    setTimeout(() => setProfileSuccessMsg(""), 3000);
  };

  const updateAppointmentStatus = (id, newStatus) => {
    setAppointments((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status: newStatus } : app))
    );
  };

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
                  <span className={styles.verifiedBadge}>
                    ✓ Identity & Rank Verified (DNI 72849***)
                  </span>
                </div>
                <p className={styles.coachSub}>
                  Especialidad: Valorant (Radiant) • Tarifa: S/. {hourlyRate}.00 PEN/hr
                </p>
              </div>
            </div>
            <div className={styles.walletHeaderBox}>
              <div className={styles.walletBadge}>
                <span>💰 Saldo Disponible:</span>
                <strong>S/. {balance}.00 PEN</strong>
              </div>
              <div className={styles.escrowBadge}>
                🔒 En Garantía (Escrow): S/. {escrowBalance}.00 PEN
              </div>
            </div>
          </div>

          {/* Dashboard Navigation Tabs */}
          <div className={styles.dashTabs}>
            <button
              className={`${styles.dashTab} ${activeTab === "notificaciones" ? styles.activeTab : ""}`}
              onClick={() => setActiveTab("notificaciones")}
            >
              🔔 Avisos {unreadCount > 0 && <span className={styles.badgeNotif}>{unreadCount}</span>}
            </button>
            <button
              className={`${styles.dashTab} ${activeTab === "horarios" ? styles.activeTab : ""}`}
              onClick={() => setActiveTab("horarios")}
            >
              🗓️ Horarios & Disponibilidad
            </button>
            <button
              className={`${styles.dashTab} ${activeTab === "citas" ? styles.activeTab : ""}`}
              onClick={() => setActiveTab("citas")}
            >
              📅 Gestión de Citas ({appointments.length})
            </button>
            <button
              className={`${styles.dashTab} ${activeTab === "billetera" ? styles.activeTab : ""}`}
              onClick={() => setActiveTab("billetera")}
            >
              💼 Billetera & Retiros
            </button>
            <button
              className={`${styles.dashTab} ${activeTab === "perfil" ? styles.activeTab : ""}`}
              onClick={() => setActiveTab("perfil")}
            >
              ⚙️ Perfil & Rango
            </button>
          </div>

          {/* ══════════════════════════════════════════ */}
          {/* ═══ TAB 1: NOTIFICACIONES ═══ */}
          {/* ══════════════════════════════════════════ */}
          {activeTab === "notificaciones" && (
            <div className={`glass-card ${styles.dashCard}`}>
              <div className={styles.cardHeaderRow}>
                <div>
                  <h2 className={styles.cardTitle}>Centro de Notificaciones en Tiempo Real</h2>
                  <p className={styles.cardSub}>
                    Mantente al día con tus reservas, abonos a tu billetera y mensajes de alumnos.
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

          {/* ══════════════════════════════════════════ */}
          {/* ═══ TAB 2: HORARIOS & DISPONIBILIDAD ═══ */}
          {/* ══════════════════════════════════════════ */}
          {activeTab === "horarios" && (
            <div className={`glass-card ${styles.dashCard}`}>
              <div>
                <h2 className={styles.cardTitle}>🗓️ Gestión de Horarios Libre y Disponibilidad</h2>
                <p className={styles.cardSub}>
                  Activa o bloquea tus turnos de entrenamiento semanales para que los alumnos reserven en tus horas disponibles.
                </p>
              </div>

              <div className={styles.scheduleGrid}>
                {Object.entries(schedule).map(([day, shifts]) => (
                  <div key={day} className={styles.scheduleDayCard}>
                    <div className={styles.dayTitle}>{day}</div>
                    <div className={styles.shiftsContainer}>
                      <button
                        type="button"
                        className={`${styles.shiftBtn} ${shifts.manana ? styles.shiftActive : styles.shiftBlocked}`}
                        onClick={() => toggleScheduleShift(day, "manana")}
                      >
                        🌅 Mañana (09:00 - 13:00) {shifts.manana ? "✓ Libre" : "🔒 Bloqueado"}
                      </button>
                      <button
                        type="button"
                        className={`${styles.shiftBtn} ${shifts.tarde ? styles.shiftActive : styles.shiftBlocked}`}
                        onClick={() => toggleScheduleShift(day, "tarde")}
                      >
                        ☀️ Tarde (14:00 - 18:00) {shifts.tarde ? "✓ Libre" : "🔒 Bloqueado"}
                      </button>
                      <button
                        type="button"
                        className={`${styles.shiftBtn} ${shifts.noche ? styles.shiftActive : styles.shiftBlocked}`}
                        onClick={() => toggleScheduleShift(day, "noche")}
                      >
                        🌙 Noche (19:00 - 23:00) {shifts.noche ? "✓ Libre" : "🔒 Bloqueado"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ══════════════════════════════════════════ */}
          {/* ═══ TAB 3: GESTIÓN DE CITAS ═══ */}
          {/* ══════════════════════════════════════════ */}
          {activeTab === "citas" && (
            <div className={`glass-card ${styles.dashCard}`}>
              <div>
                <h2 className={styles.cardTitle}>📅 Gestión de Citas & Alumnos</h2>
                <p className={styles.cardSub}>
                  Revisa las sesiones contratadas por gamers, inicia las salas de entrenamiento y abre el chat directo.
                </p>
              </div>

              <div className={styles.appointmentsList}>
                {appointments.map((app) => (
                  <div key={app.id} className={styles.appointmentCard}>
                    <div className={styles.appointHeader}>
                      <div>
                        <div className={styles.gamerTitleRow}>
                          <span className={styles.gamerIcon}>🎮</span>
                          <h3 className={styles.gamerName}>{app.gamerTag}</h3>
                          <span className={styles.gameBadge}>{app.game}</span>
                          <span className={styles.statusBadge}>{app.status}</span>
                        </div>
                        <div className={styles.appointMetaRow}>
                          <span>🎯 Modalidad: <strong>{app.mode}</strong></span>
                          <span>📊 Rango: <strong>{app.currentRank} ➔ {app.targetRank}</strong></span>
                          <span>🕒 Horario: <strong>{app.date} — {app.time}</strong></span>
                          <span>💵 Monto: <strong>{app.price} ({app.paymentMethod})</strong></span>
                        </div>
                        {app.notes && (
                          <div className={styles.appointNotes}>
                            💬 <em>Notas del Gamer: "{app.notes}"</em>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className={styles.appointActions}>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => setActiveChatGamer(app.gamerTag)}
                      >
                        💬 Abrir Chat Directo
                      </button>

                      {app.status === "Pendiente" && (
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() => updateAppointmentStatus(app.id, "En Curso 🚀")}
                        >
                          🚀 Iniciar Sala de Coaching
                        </button>
                      )}

                      {app.status === "En Curso 🚀" && (
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          style={{ background: "var(--accent-green)", borderColor: "var(--accent-green)" }}
                          onClick={() => updateAppointmentStatus(app.id, "Finalizada (En Confirmación)")}
                        >
                          ✅ Marcar como Finalizada
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ══════════════════════════════════════════ */}
          {/* ═══ TAB 4: BILLETERA & RETIROS ═══ */}
          {/* ══════════════════════════════════════════ */}
          {activeTab === "billetera" && (
            <div className={`glass-card ${styles.dashCard}`}>
              <div>
                <h2 className={styles.cardTitle}>💼 Billetera & Solicitud de Retiros (Soles PEN)</h2>
                <p className={styles.cardSub}>
                  Transfiere tus ingresos en Soles directamente a tu Yape, Plin o cuenta de banco peruano sin comisiones ocultas.
                </p>
              </div>

              <div className={styles.walletOverview}>
                <div className={styles.walletStatCard}>
                  <span>💰 Balance Acumulado Disponible</span>
                  <strong>S/. {balance}.00 PEN</strong>
                  <small>Listo para retirar inmediatamente</small>
                </div>

                <div className={styles.walletStatCard}>
                  <span>🔒 En Garantía (Escrow)</span>
                  <strong>S/. {escrowBalance}.00 PEN</strong>
                  <small>Se libera al confirmar la sesión por el alumno</small>
                </div>

                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ height: "fit-content", alignSelf: "center" }}
                  onClick={() => setShowPayoutModal(true)}
                >
                  💸 Solicitar Retiro a Yape / Plin / BCP ➔
                </button>
              </div>

              {/* History Table */}
              <div style={{ marginTop: "20px" }}>
                <h3 style={{ fontSize: "1rem", fontWeight: "700", marginBottom: "10px" }}>
                  📋 Historial de Retiros Solicitados
                </h3>
                <div className={styles.payoutsTable}>
                  {payouts.map((p) => (
                    <div key={p.id} className={styles.payoutRow}>
                      <div>
                        <strong>Monto: S/. {p.amount}.00 PEN</strong>
                        <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                          Método: {p.method} • Fecha: {p.date}
                        </div>
                      </div>
                      <span className={styles.payoutStatusBadge}>{p.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ══════════════════════════════════════════ */}
          {/* ═══ TAB 5: PERFIL & RANGO ═══ */}
          {/* ══════════════════════════════════════════ */}
          {activeTab === "perfil" && (
            <div className={`glass-card ${styles.dashCard}`}>
              <div>
                <h2 className={styles.cardTitle}>⚙️ Configuración del Perfil & Prueba de Rango</h2>
                <p className={styles.cardSub}>
                  Modifica tus precios, biografía de enseñanza y mantén tu comprobación de rango actualizada.
                </p>
              </div>

              {profileSuccessMsg && <div className={styles.successAlert}>{profileSuccessMsg}</div>}

              <form onSubmit={handleSaveProfile} className={styles.profileForm}>
                <div className={styles.formRow2}>
                  <div className={styles.inputGroup}>
                    <label className={styles.label}>Tarifa por Hora (Soles PEN) *</label>
                    <input
                      type="number"
                      className={styles.input}
                      value={hourlyRate}
                      onChange={(e) => setHourlyRate(e.target.value)}
                    />
                  </div>

                  <div className={styles.inputGroup}>
                    <label className={styles.label}>Agentes / Campeones que Enseñas *</label>
                    <input
                      type="text"
                      className={styles.input}
                      value={agentsTaught}
                      onChange={(e) => setAgentsTaught(e.target.value)}
                    />
                  </div>
                </div>

                <div className={styles.inputGroup}>
                  <label className={styles.label}>Enlace de Verificación de Rango (Tracker.gg / Riot ID) *</label>
                  <input
                    type="url"
                    className={styles.input}
                    value={trackerUrl}
                    onChange={(e) => setTrackerUrl(e.target.value)}
                  />
                  <small style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                    🔒 Nuestro equipo auditará los cambios en el enlace para mantener tu distintivo de verificación.
                  </small>
                </div>

                <div className={styles.inputGroup}>
                  <label className={styles.label}>Biografía Pedagógica del Coach *</label>
                  <textarea
                    rows={3}
                    className={styles.textarea}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                  />
                </div>

                <div className={styles.formRow2}>
                  <div className={styles.inputGroup}>
                    <label className={styles.label}>Canal de Twitch (Opcional)</label>
                    <input
                      type="text"
                      className={styles.input}
                      value={socialTwitch}
                      onChange={(e) => setSocialTwitch(e.target.value)}
                    />
                  </div>
                  <div className={styles.inputGroup}>
                    <label className={styles.label}>Discord ID (Opcional)</label>
                    <input
                      type="text"
                      className={styles.input}
                      value={socialDiscord}
                      onChange={(e) => setSocialDiscord(e.target.value)}
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn-primary" style={{ marginTop: "10px" }}>
                  💾 Guardar Cambios de Perfil ➔
                </button>
              </form>
            </div>
          )}

        </div>
      </div>

      {/* ══════════════════════════════════════════ */}
      {/* ═══ MODAL: CHAT DIRECTO CON ALUMNO ═══ */}
      {/* ══════════════════════════════════════════ */}
      {activeChatGamer && (
        <div className={styles.modalBackdrop}>
          <div className={`glass-card ${styles.chatModal}`}>
            <div className={styles.chatModalHeader}>
              <div>
                <h3 style={{ fontSize: "1.05rem", fontWeight: "800" }}>
                  💬 Chat Directo con {activeChatGamer}
                </h3>
                <span style={{ fontSize: "0.78rem", color: "var(--accent-green)" }}>● En línea</span>
              </div>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setActiveChatGamer(null)}
              >
                ✕
              </button>
            </div>

            <div className={styles.chatMessagesArea}>
              {chatMessages.map((msg, i) => (
                <div
                  key={i}
                  className={`${styles.chatBubble} ${msg.sender === "coach" ? styles.coachMsg : styles.gamerMsg}`}
                >
                  <p>{msg.text}</p>
                  <span className={styles.chatTime}>{msg.time}</span>
                </div>
              ))}
            </div>

            <form onSubmit={handleSendMessage} className={styles.chatInputRow}>
              <input
                type="text"
                className={styles.chatInput}
                value={newMsg}
                onChange={(e) => setNewMsg(e.target.value)}
                placeholder={`Escribe un mensaje a ${activeChatGamer}...`}
              />
              <button type="submit" className="btn btn-primary btn-sm">
                Enviar ➔
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════ */}
      {/* ═══ MODAL: SOLICITAR RETIRO ═══ */}
      {/* ══════════════════════════════════════════ */}
      {showPayoutModal && (
        <div className={styles.modalBackdrop}>
          <div className={`glass-card ${styles.payoutModal}`}>
            <div className={styles.chatModalHeader}>
              <h3 style={{ fontSize: "1.1rem", fontWeight: "800" }}>
                💸 Solicitud de Retiro de Fondos (PEN)
              </h3>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setShowPayoutModal(false)}
              >
                ✕
              </button>
            </div>

            {payoutSuccessMsg && <div className={styles.successAlert}>{payoutSuccessMsg}</div>}

            <form onSubmit={handleRequestPayout} className={styles.profileForm}>
              <div className={styles.inputGroup}>
                <label className={styles.label}>Selecciona el Método de Transferencia *</label>
                <select
                  className={styles.input}
                  value={payoutMethod}
                  onChange={(e) => setPayoutMethod(e.target.value)}
                >
                  <option value="yape">💜 Yape (Transferencia Inmediata)</option>
                  <option value="plin">💙 Plin (Transferencia Inmediata)</option>
                  <option value="bcp">🏦 BCP — Banco de Crédito del Perú</option>
                  <option value="bbva">🏦 BBVA Perú</option>
                  <option value="interbank">🏦 Interbank</option>
                </select>
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label}>
                  {payoutMethod === "yape" || payoutMethod === "plin"
                    ? "Número de Celular Registrado en Yape/Plin *"
                    : "Número de Cuenta o CCI Bancario *"}
                </label>
                <input
                  type="text"
                  className={styles.input}
                  value={payoutDestination}
                  onChange={(e) => setPayoutDestination(e.target.value)}
                  placeholder="ej. 987 654 321"
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label}>Monto a Retirar en Soles (PEN) *</label>
                <input
                  type="number"
                  className={styles.input}
                  value={payoutAmount}
                  max={balance}
                  onChange={(e) => setPayoutAmount(e.target.value)}
                />
                <small style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                  Disponible actual: S/. {balance}.00 PEN
                </small>
              </div>

              <button type="submit" className="btn btn-primary" style={{ marginTop: "10px" }}>
                🚀 Confirmar & Solicitar Transferencia ➔
              </button>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}

