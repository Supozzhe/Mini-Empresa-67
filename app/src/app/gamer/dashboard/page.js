"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { containsOffensiveWords } from "@/utils/profanityFilter";
import styles from "./page.module.css";

/* ── Mock Data ── */
const GAMER_PROFILE = {
  name: "ProGamer_PE",
  tag: "#1234",
  email: "gamer.peru@gmail.com",
  avatar: "🎮",
  interestedGames: ["Valorant", "League of Legends", "Dota 2"],
  linkedAccounts: [
    { platform: "Riot ID (Valorant)", handle: "ProGamer#PE1", icon: "🔴" },
    { platform: "League of Legends", handle: "ProGamer#LAN", icon: "⚔️" },
    { platform: "Steam ID (Dota / CS2)", handle: "ProGamer_PE_Steam", icon: "🎮" },
    { platform: "Discord", handle: "@progamer_pe", icon: "🎧" },
  ],
};

const SESSIONS_DATA = [
  {
    id: "s1",
    coachName: "DarkPhoenix",
    coachAvatar: "🧑‍💻",
    coachCountry: "🇵🇪",
    game: "Valorant",
    service: "Live Coaching 1v1",
    date: "Lunes 25 Ago, 15:00 hrs",
    price: 35,
    payMethod: "Yape",
    status: "upcoming", // upcoming | pending_confirmation | completed
    coachMarkedComplete: false,
    autoConfirmDate: null,
    reviewed: false,
  },
  {
    id: "s2",
    coachName: "DarkPhoenix",
    coachAvatar: "🧑‍💻",
    coachCountry: "🇵🇪",
    game: "Valorant",
    service: "VOD Review",
    date: "Sábado 23 Ago",
    price: 20,
    payMethod: "Plin",
    status: "pending_confirmation",
    coachMarkedComplete: true,
    autoConfirmDate: "26 Ago 2026",
    reviewed: false,
  },
  {
    id: "s3",
    coachName: "ShadowMaster",
    coachAvatar: "🥷",
    coachCountry: "🇵🇪",
    game: "League of Legends",
    service: "Live Coaching 1v1",
    date: "Viernes 15 Ago, 20:00 hrs",
    price: 35,
    payMethod: "Tarjeta",
    status: "completed",
    coachMarkedComplete: true,
    autoConfirmDate: null,
    reviewed: true,
  },
  {
    id: "s4",
    coachName: "NexusAim",
    coachAvatar: "🎯",
    coachCountry: "🇵🇪",
    game: "Valorant",
    service: "VOD Review",
    date: "Lunes 11 Ago",
    price: 20,
    payMethod: "Yape",
    status: "completed",
    coachMarkedComplete: true,
    autoConfirmDate: null,
    reviewed: false,
  },
];

const CHAT_MESSAGES_MOCK = [
  { id: 1, sender: "coach", text: "¡Hola! He recibido tu reserva. ¿Listo para la sesión?", time: "Hace 2 hrs" },
  { id: 2, sender: "gamer", text: "¡Sí! Ya tengo el juego abierto.", time: "Hace 1 hr" },
  { id: 3, sender: "coach", text: "Perfecto, te espero en la llamada a las 15:00. Nos conectamos por aquí.", time: "Hace 45 min" },
];

/* ── Helpers ── */
const STATUS_LABELS = {
  upcoming: { label: "📅 Próxima", color: "var(--accent-cyan)" },
  pending_confirmation: { label: "⏳ Pendiente de Confirmación", color: "#FBBF24" },
  completed: { label: "✅ Completada", color: "var(--accent-green)" },
};

export default function GamerDashboard() {
  const [activeTab, setActiveTab] = useState("sessions");
  const [sessions, setSessions] = useState(SESSIONS_DATA);

  // Chat state
  const [activeChatSession, setActiveChatSession] = useState(null);
  const [chatMessages, setChatMessages] = useState(CHAT_MESSAGES_MOCK);
  const [chatInput, setChatInput] = useState("");
  const [chatError, setChatError] = useState("");

  // Review state
  const [reviewingSession, setReviewingSession] = useState(null);
  const [reviewRating, setReviewRating] = useState("5");
  const [reviewComment, setReviewComment] = useState("");
  const [reviewError, setReviewError] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState(false);

  // Dispute state
  const [disputeSession, setDisputeSession] = useState(null);
  const [disputeReason, setDisputeReason] = useState("");
  const [disputeSubmitted, setDisputeSubmitted] = useState(false);

  /* ── Tab counts ── */
  const upcomingCount = sessions.filter((s) => s.status === "upcoming").length;
  const pendingCount = sessions.filter((s) => s.status === "pending_confirmation").length;
  const completedCount = sessions.filter((s) => s.status === "completed").length;

  /* ── Handlers ── */
  const handleConfirmSession = (sessionId) => {
    setSessions((prev) =>
      prev.map((s) => (s.id === sessionId ? { ...s, status: "completed" } : s))
    );
    const session = sessions.find((s) => s.id === sessionId);
    setReviewingSession({ ...session, status: "completed" });
  };

  const handleOpenDispute = (session) => {
    setDisputeSession(session);
    setDisputeReason("");
    setDisputeSubmitted(false);
  };

  const handleSubmitDispute = (e) => {
    e.preventDefault();
    if (!disputeReason.trim()) return;
    if (containsOffensiveWords(disputeReason)) {
      alert("⚠️ Tu mensaje contiene lenguaje inapropiado. Por favor reformúlalo.");
      return;
    }
    setDisputeSubmitted(true);
    // In production: send to admin dispute center
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    setReviewError("");

    if (!reviewComment.trim()) {
      setReviewError("⚠️ Por favor escribe un comentario para tu reseña.");
      return;
    }

    if (containsOffensiveWords(reviewComment)) {
      setReviewError("⚠️ Tu comentario contiene lenguaje inapropiado u ofensivo. Por favor respeta las normas de la comunidad.");
      return;
    }

    // Mark session as reviewed
    setSessions((prev) =>
      prev.map((s) => (s.id === reviewingSession.id ? { ...s, reviewed: true } : s))
    );
    setReviewSuccess(true);

    // Reset after 3s
    setTimeout(() => {
      setReviewingSession(null);
      setReviewSuccess(false);
      setReviewComment("");
      setReviewRating("5");
    }, 3000);
  };

  const handleSendChatMsg = (e) => {
    e.preventDefault();
    setChatError("");
    if (!chatInput.trim()) return;

    if (containsOffensiveWords(chatInput)) {
      setChatError("⚠️ Tu mensaje contiene lenguaje inapropiado u ofensivo y fue bloqueado.");
      return;
    }

    setChatMessages((prev) => [
      ...prev,
      { id: Date.now(), sender: "gamer", text: chatInput.trim(), time: "Ahora mismo" },
    ]);
    setChatInput("");

    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, sender: "coach", text: "¡Recibido! Te respondo en un momento.", time: "Justo ahora" },
      ]);
    }, 1200);
  };

  /* ── Filtered sessions by sub-tab ── */
  const [sessionFilter, setSessionFilter] = useState("all");
  const filteredSessions = sessions.filter((s) => {
    if (sessionFilter === "all") return true;
    return s.status === sessionFilter;
  });

  return (
    <>
      <Navbar />
      <div className={styles.dashboardPage}>
        <div className={`container ${styles.dashboardContainer}`}>

          {/* ── Header ── */}
          <div className={styles.dashHeader}>
            <div className={styles.gamerProfileInfo}>
              <span className={styles.gamerAvatar}>{GAMER_PROFILE.avatar}</span>
              <div>
                <div className={styles.gamerName}>
                  {GAMER_PROFILE.name}<span className={styles.gamerTag}>{GAMER_PROFILE.tag}</span>
                </div>
                <div className={styles.gamerSub}>Panel de Estudiante · GGCoach Perú</div>
                
                {/* Juegos de Interés */}
                <div className={styles.interestedGamesRow}>
                  <span className={styles.interestedGamesLabel}>🎮 Juegos de Interés:</span>
                  {GAMER_PROFILE.interestedGames.map((game) => (
                    <span key={game} className="badge badge-game">
                      {game}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className={styles.headerRightCol}>
              <div className={styles.statBox}>
                <span className={styles.statNum}>{sessions.length}</span>
                <span className={styles.statLabel}>Sesiones</span>
              </div>
              <a href="/gamer/1" className="btn btn-secondary btn-sm" style={{ marginTop: "4px" }}>
                👁️ Perfil Público
              </a>
            </div>
          </div>

          {/* ── Main Tabs ── */}
          <div className={styles.dashTabs}>
            <button
              className={`${styles.dashTab} ${activeTab === "sessions" ? styles.activeTab : ""}`}
              onClick={() => setActiveTab("sessions")}
            >
              🎮 Mis Sesiones
              {pendingCount > 0 && <span className={styles.badgeNotif}>{pendingCount}</span>}
            </button>
            <button
              className={`${styles.dashTab} ${activeTab === "gamertags" ? styles.activeTab : ""}`}
              onClick={() => setActiveTab("gamertags")}
            >
              🆔 Mis GamerTags
            </button>
            <button
              className={`${styles.dashTab} ${activeTab === "payments" ? styles.activeTab : ""}`}
              onClick={() => setActiveTab("payments")}
            >
              💰 Comprobantes
            </button>
          </div>

          {/* ══════════════════════════════════════════ */}
          {/* ═══ TAB: MIS SESIONES ═══ */}
          {/* ══════════════════════════════════════════ */}
          {activeTab === "sessions" && (
            <div className={`glass-card ${styles.dashCard}`}>
              <div className={styles.cardHeaderRow}>
                <div>
                  <h2 className={styles.cardTitle}>Mis Sesiones de Coaching</h2>
                  <p className={styles.cardSub}>Gestiona tus sesiones, confirma completadas y deja reseñas.</p>
                </div>
              </div>

              {/* Session sub-filters */}
              <div className={styles.sessionFilters}>
                <button className={`${styles.filterBtn} ${sessionFilter === "all" ? styles.activeFilter : ""}`} onClick={() => setSessionFilter("all")}>
                  Todas ({sessions.length})
                </button>
                <button className={`${styles.filterBtn} ${sessionFilter === "upcoming" ? styles.activeFilter : ""}`} onClick={() => setSessionFilter("upcoming")}>
                  📅 Próximas ({upcomingCount})
                </button>
                <button className={`${styles.filterBtn} ${sessionFilter === "pending_confirmation" ? styles.activeFilter : ""}`} onClick={() => setSessionFilter("pending_confirmation")}>
                  ⏳ Pendientes ({pendingCount})
                </button>
                <button className={`${styles.filterBtn} ${sessionFilter === "completed" ? styles.activeFilter : ""}`} onClick={() => setSessionFilter("completed")}>
                  ✅ Completadas ({completedCount})
                </button>
              </div>

              {/* Sessions List */}
              <div className={styles.sessionsList}>
                {filteredSessions.length === 0 && (
                  <p style={{ textAlign: "center", color: "var(--text-muted)", padding: "2rem" }}>No hay sesiones en esta categoría.</p>
                )}

                {filteredSessions.map((session) => {
                  const statusInfo = STATUS_LABELS[session.status];
                  return (
                    <div key={session.id} className={styles.sessionCard}>
                      <div className={styles.sessionTop}>
                        <div className={styles.sessionCoachInfo}>
                          <span className={styles.sessionCoachAvatar}>{session.coachAvatar}</span>
                          <div>
                            <div className={styles.sessionCoachName}>{session.coachName} {session.coachCountry}</div>
                            <div className={styles.sessionMeta}>
                              <span className="badge badge-game">{session.game}</span>
                              <span className={styles.serviceBadge}>{session.service}</span>
                            </div>
                          </div>
                        </div>
                        <div className={styles.sessionStatusCol}>
                          <span className={styles.statusBadge} style={{ color: statusInfo.color, borderColor: statusInfo.color }}>
                            {statusInfo.label}
                          </span>
                          <span className={styles.sessionDate}>{session.date}</span>
                        </div>
                      </div>

                      {/* Action buttons depending on status */}
                      <div className={styles.sessionActions}>
                        {/* UPCOMING: Show chat button */}
                        {session.status === "upcoming" && (
                          <button className="btn btn-secondary btn-sm" onClick={() => { setActiveChatSession(session); setActiveTab("sessions"); }}>
                            💬 Abrir Chat con Coach
                          </button>
                        )}

                        {/* PENDING CONFIRMATION: Confirm or Dispute */}
                        {session.status === "pending_confirmation" && (
                          <>
                            <div className={styles.pendingNotice}>
                              <p>El coach ha marcado esta sesión como completada{session.autoConfirmDate && <span>. Se auto-confirmará el <strong>{session.autoConfirmDate}</strong> si no respondes.</span>}</p>
                            </div>
                            <div className={styles.confirmBtnRow}>
                              <button className="btn btn-primary btn-sm" onClick={() => handleConfirmSession(session.id)}>
                                ✅ Confirmar & Dejar Reseña
                              </button>
                              <button className="btn btn-secondary btn-sm" style={{ borderColor: "#EF4444", color: "#FCA5A5" }} onClick={() => handleOpenDispute(session)}>
                                ❌ Reportar Problema
                              </button>
                            </div>
                          </>
                        )}

                        {/* COMPLETED: Review or show reviewed */}
                        {session.status === "completed" && !session.reviewed && (
                          <button className="btn btn-primary btn-sm" onClick={() => { setReviewingSession(session); setReviewSuccess(false); setReviewError(""); setReviewComment(""); }}>
                            ⭐ Dejar Reseña
                          </button>
                        )}
                        {session.status === "completed" && session.reviewed && (
                          <span className={styles.reviewedBadge}>✅ Reseña publicada</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ══════════════════════════════════════════ */}
          {/* ═══ TAB: MIS GAMERTAGS VINCULADOS ═══ */}
          {/* ══════════════════════════════════════════ */}
          {activeTab === "gamertags" && (
            <div className={`glass-card ${styles.dashCard}`}>
              <div className={styles.cardHeaderRow}>
                <div>
                  <h2 className={styles.cardTitle}>🆔 Cuentas de Juego Vinculadas</h2>
                  <p className={styles.cardSub}>Configura tus Riot IDs, Steam IDs y Discord para usarlos automáticamente en las reservas y mostrarlos en tu perfil público.</p>
                </div>
              </div>

              <div className={styles.gamerTagsGrid}>
                {GAMER_PROFILE.linkedAccounts.map((acc) => (
                  <div key={acc.platform} className={styles.gamerTagBox}>
                    <div className={styles.tagIconCol}>
                      <span className={styles.tagIcon}>{acc.icon}</span>
                      <div>
                        <strong className={styles.tagPlatform}>{acc.platform}</strong>
                        <div className={styles.tagHandle}>{acc.handle}</div>
                      </div>
                    </div>
                    <span className={styles.verifiedTagBadge}>✓ Vinculado</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ══════════════════════════════════════════ */}
          {/* ═══ TAB: COMPROBANTES ═══ */}
          {/* ══════════════════════════════════════════ */}
          {activeTab === "payments" && (
            <div className={`glass-card ${styles.dashCard}`}>
              <div className={styles.cardHeaderRow}>
                <div>
                  <h2 className={styles.cardTitle}>Historial de Comprobantes de Pago</h2>
                  <p className={styles.cardSub}>Registro de todas tus transacciones en GGCoach.</p>
                </div>
              </div>

              <div className={styles.paymentsTable}>
                <div className={styles.tableHeader}>
                  <span>Coach</span>
                  <span>Servicio</span>
                  <span>Fecha</span>
                  <span>Método</span>
                  <span>Monto</span>
                  <span>Estado</span>
                </div>
                {sessions.map((s) => (
                  <div key={s.id} className={styles.tableRow}>
                    <span className={styles.cellCoach}>{s.coachAvatar} {s.coachName}</span>
                    <span>{s.service}</span>
                    <span>{s.date}</span>
                    <span>{s.payMethod}</span>
                    <span className={styles.cellAmount}>S/. {s.price}.00</span>
                    <span className={styles.cellStatus} style={{ color: STATUS_LABELS[s.status].color }}>
                      {s.status === "completed" ? "Pagado ✓" : s.status === "upcoming" ? "Pagado" : "Procesando"}
                    </span>
                  </div>
                ))}
              </div>

              <div className={styles.paymentTotalRow}>
                <span>Total invertido en coaching:</span>
                <strong>S/. {sessions.reduce((a, s) => a + s.price, 0)}.00 PEN</strong>
              </div>
            </div>
          )}

          {/* ══════════════════════════════════════════ */}
          {/* ═══ MODAL: CHAT CON COACH ═══ */}
          {/* ══════════════════════════════════════════ */}
          {activeChatSession && (
            <div className={styles.modalOverlay} onClick={() => setActiveChatSession(null)}>
              <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
                <div className={styles.chatHeader}>
                  <div className={styles.chatCoachInfo}>
                    <span>{activeChatSession.coachAvatar}</span>
                    <div>
                      <strong>{activeChatSession.coachName} {activeChatSession.coachCountry}</strong>
                      <div className={styles.chatOnline}>● En línea</div>
                    </div>
                  </div>
                  <button className={styles.closeBtn} onClick={() => setActiveChatSession(null)}>✕</button>
                </div>

                <div className={styles.chatMessages}>
                  {chatMessages.map((m) => (
                    <div key={m.id} className={`${styles.chatBubble} ${m.sender === "gamer" ? styles.gamerBubble : styles.coachBubble}`}>
                      <div>{m.text}</div>
                      <div className={styles.bubbleTime}>{m.time}</div>
                    </div>
                  ))}
                </div>

                {chatError && (
                  <div className={styles.chatErrorBanner}>{chatError}</div>
                )}

                <form onSubmit={handleSendChatMsg} className={styles.chatInputRow}>
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => { setChatInput(e.target.value); setChatError(""); }}
                    placeholder="Escribe un mensaje..."
                    className={styles.chatInput}
                  />
                  <button type="submit" className="btn btn-primary btn-sm">Enviar ➔</button>
                </form>
              </div>
            </div>
          )}

          {/* ══════════════════════════════════════════ */}
          {/* ═══ MODAL: DEJAR RESEÑA ═══ */}
          {/* ══════════════════════════════════════════ */}
          {reviewingSession && (
            <div className={styles.modalOverlay} onClick={() => { setReviewingSession(null); setReviewSuccess(false); }}>
              <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
                <div className={styles.modalHeader}>
                  <h3>⭐ Reseñar a {reviewingSession.coachName}</h3>
                  <button className={styles.closeBtn} onClick={() => { setReviewingSession(null); setReviewSuccess(false); }}>✕</button>
                </div>

                {reviewSuccess ? (
                  <div className={styles.reviewSuccessBox}>
                    <span className={styles.successEmoji}>🎉</span>
                    <h3>¡Gracias por tu reseña!</h3>
                    <p>Tu calificación ha sido publicada en el perfil de {reviewingSession.coachName}.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitReview} className={styles.reviewFormModal}>
                    <div className={styles.reviewSessionSummary}>
                      <span>{reviewingSession.coachAvatar} {reviewingSession.coachName} {reviewingSession.coachCountry}</span>
                      <span>{reviewingSession.service} · {reviewingSession.date}</span>
                    </div>

                    {reviewError && <div className={styles.errorAlert}>{reviewError}</div>}

                    <div className={styles.formGroup}>
                      <label className={styles.label}>Calificación</label>
                      <select
                        value={reviewRating}
                        onChange={(e) => setReviewRating(e.target.value)}
                        className={styles.selectInput}
                      >
                        <option value="5">⭐⭐⭐⭐⭐ (5/5)</option>
                        <option value="4">⭐⭐⭐⭐ (4/5)</option>
                        <option value="3">⭐⭐⭐ (3/5)</option>
                        <option value="2">⭐⭐ (2/5)</option>
                        <option value="1">⭐ (1/5)</option>
                      </select>
                    </div>

                    <div className={styles.formGroup}>
                      <label className={styles.label}>Tu Comentario *</label>
                      <textarea
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        placeholder="Cuéntanos tu experiencia con este coach..."
                        className={styles.textareaInput}
                        rows="4"
                      />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
                      Publicar Reseña ✓
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}

          {/* ══════════════════════════════════════════ */}
          {/* ═══ MODAL: REPORTAR PROBLEMA ═══ */}
          {/* ══════════════════════════════════════════ */}
          {disputeSession && (
            <div className={styles.modalOverlay} onClick={() => setDisputeSession(null)}>
              <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
                <div className={styles.modalHeader}>
                  <h3>❌ Reportar Problema</h3>
                  <button className={styles.closeBtn} onClick={() => setDisputeSession(null)}>✕</button>
                </div>

                {disputeSubmitted ? (
                  <div className={styles.reviewSuccessBox}>
                    <span className={styles.successEmoji}>📩</span>
                    <h3>Reporte Enviado</h3>
                    <p>Tu reporte ha sido enviado al equipo de Soporte de GGCoach. Te contactaremos por correo en un plazo máximo de 48 horas hábiles.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitDispute} className={styles.reviewFormModal}>
                    <div className={styles.reviewSessionSummary}>
                      <span>{disputeSession.coachAvatar} {disputeSession.coachName} · {disputeSession.service}</span>
                      <span>{disputeSession.date} · S/. {disputeSession.price}.00</span>
                    </div>

                    <div className={styles.disputeWarning}>
                      ⚠️ Describe con detalle qué sucedió. Nuestro equipo revisará tu caso y tomará las acciones correspondientes. Si corresponde, se te hará un reembolso total o parcial.
                    </div>

                    <div className={styles.formGroup}>
                      <label className={styles.label}>¿Qué sucedió? *</label>
                      <textarea
                        value={disputeReason}
                        onChange={(e) => setDisputeReason(e.target.value)}
                        placeholder="Ej: El coach no se presentó a la sesión, el VOD review no fue entregado, etc."
                        className={styles.textareaInput}
                        rows="4"
                      />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: "100%", background: "#EF4444", borderColor: "#EF4444" }}>
                      Enviar Reporte al Equipo de Soporte
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}

        </div>
      </div>
      <Footer />
    </>
  );
}
