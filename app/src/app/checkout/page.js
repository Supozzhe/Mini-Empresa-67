"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { containsOffensiveWords } from "@/utils/profanityFilter";
import styles from "./page.module.css";

// Mock Coach Availability for Live Coaching
const COACH_AVAILABILITY = {
  "Lun": ["10:00", "11:00", "14:00", "15:00", "20:00", "21:00"],
  "Mar": ["10:00", "11:00", "14:00", "15:00", "20:00"],
  "Mié": ["14:00", "15:00", "16:00", "20:00", "21:00"],
  "Jue": ["10:00", "11:00", "20:00", "21:00", "22:00"],
  "Vie": ["14:00", "15:00", "16:00", "20:00", "21:00", "22:00"],
  "Sáb": ["10:00", "11:00", "12:00", "14:00", "15:00", "16:00"],
  "Dom": ["10:00", "11:00", "12:00"],
};

function CheckoutContent() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") === "vod" ? "vod" : "live";

  const [serviceType, setServiceType] = useState(initialService);
  const [step, setStep] = useState(1);
  const [payMethod, setPayMethod] = useState("yape");

  // Form states
  const [gamerTag, setGamerTag] = useState("ProGamer_PE#1234");
  const [email, setEmail] = useState("gamer.peru@gmail.com");
  const [vodLink, setVodLink] = useState("");
  const [selectedDay, setSelectedDay] = useState("Lun");
  const [selectedTime, setSelectedTime] = useState("15:00");
  const [step1Error, setStep1Error] = useState("");

  // Payment states
  const [opNumber, setOpNumber] = useState("");
  const [receiptFile, setReceiptFile] = useState(null);
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");

  // Chat state in Step 3
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "coach",
      text: "¡Hola! Gracias por tu reserva. He recibido los datos de tu pedido en la plataforma. ¿En qué agente o mapa nos enfocamos?",
      time: "Justo ahora",
    },
  ]);
  const [inputMsg, setInputMsg] = useState("");
  const [chatError, setChatError] = useState("");

  // Update initial service if query param changes
  useEffect(() => {
    const qService = searchParams.get("service");
    if (qService === "vod" || qService === "live") {
      setServiceType(qService);
    }
  }, [searchParams]);

  // Pricing & titles
  const isVod = serviceType === "vod";
  const totalPrice = isVod ? 20 : 35;
  const serviceTitle = isVod ? "VOD Review (Análisis Asíncrono)" : "Live Coaching 1v1 (1 hora en vivo)";

  // Helper to validate YouTube URL
  const isYouTubeUrl = (url) => {
    if (!url) return false;
    const trimmed = url.trim().toLowerCase();
    return (
      trimmed.includes("youtube.com/watch") ||
      trimmed.includes("youtu.be/") ||
      trimmed.includes("youtube.com/shorts/") ||
      trimmed.includes("youtube.com/live/")
    );
  };

  // Validation before going to Step 2
  const handleProceedToPayment = () => {
    setStep1Error("");

    if (!gamerTag.trim()) {
      setStep1Error("⚠️ Por favor ingresa tu Riot ID, Steam ID o GamerTag.");
      return;
    }

    if (!email.trim() || !email.includes("@")) {
      setStep1Error("⚠️ Por favor ingresa un correo electrónico válido para enviarte las notificaciones.");
      return;
    }

    // VOD specific validation (Strictly YouTube only)
    if (isVod) {
      if (!vodLink.trim()) {
        setStep1Error("⚠️ Para la modalidad VOD Review es OBLIGATORIO ingresar el enlace a tu partida grabada de YouTube.");
        return;
      }
      if (!isYouTubeUrl(vodLink)) {
        setStep1Error("⚠️ El enlace debe ser ÚNICAMENTE un video de YouTube (ej. https://www.youtube.com/watch?v=... o https://youtu.be/...). No se aceptan otras plataformas.");
        return;
      }
    }

    // Live Coaching specific validation
    if (!isVod && (!selectedDay || !selectedTime)) {
      setStep1Error("⚠️ Por favor agéndate seleccionando un día y hora disponible para tu sesión en vivo.");
      return;
    }

    setStep(2);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    setChatError("");
    if (!inputMsg.trim()) return;

    // Check for offensive words before sending
    if (containsOffensiveWords(inputMsg)) {
      setChatError("⚠️ Tu mensaje contiene lenguaje inapropiado u ofensivo y fue bloqueado.");
      return;
    }

    const newMsg = {
      id: Date.now(),
      sender: "gamer",
      text: inputMsg.trim(),
      time: "Ahora mismo",
    };
    setMessages((prev) => [...prev, newMsg]);
    setInputMsg("");

    // Simulated coach response after 1.5s
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "coach",
          text: isVod
            ? "¡Excelente! Ya reviso tu video grabado y te envío el informe con timestamps en las próximas horas."
            : "¡Excelente elección! Asegúrate de tener tu juego abierto 5 minutos antes de la hora acordada. Hablamos por aquí.",
          time: "Justo ahora",
        },
      ]);
    }, 1500);
  };

  return (
    <div className={styles.checkoutPage}>
      <div className={`container ${styles.checkoutContainer}`}>

        {/* Step Indicator */}
        <div className={styles.stepper}>
          <div className={`${styles.stepItem} ${step >= 1 ? styles.activeStep : ""}`}>
            <div className={styles.stepCircle}>1</div>
            <span>Detalles</span>
          </div>
          <div className={styles.stepLine} />
          <div className={`${styles.stepItem} ${step >= 2 ? styles.activeStep : ""}`}>
            <div className={styles.stepCircle}>2</div>
            <span>Pago (Perú)</span>
          </div>
          <div className={styles.stepLine} />
          <div className={`${styles.stepItem} ${step >= 3 ? styles.activeStep : ""}`}>
            <div className={styles.stepCircle}>3</div>
            <span>Confirmación & Chat</span>
          </div>
        </div>

        {/* ═══ PASO 1: DETALLES ═══ */}
        {step === 1 && (
          <div className={`glass-card ${styles.stepCard}`}>
            <h2 className={styles.stepTitle}>1. Detalles de tu Reserva</h2>
            <p className={styles.stepSub}>
              Selecciona el servicio y completa los datos para tu coach.
            </p>

            {/* Service Toggle */}
            <div className={styles.serviceToggleRow}>
              <button
                className={`${styles.serviceTypeBtn} ${!isVod ? styles.activeServiceBtn : ""}`}
                onClick={() => { setServiceType("live"); setStep1Error(""); }}
              >
                🎧 Live Coaching 1v1 (S/. 35)
              </button>
              <button
                className={`${styles.serviceTypeBtn} ${isVod ? styles.activeServiceBtn : ""}`}
                onClick={() => { setServiceType("vod"); setStep1Error(""); }}
              >
                🎬 VOD Review (S/. 20)
              </button>
            </div>

            {/* Order Summary Box */}
            <div className={styles.summaryBox}>
              <div className={styles.coachSummary}>
                <span className={styles.coachAvatar}>🧑‍💻</span>
                <div>
                  <h3 className={styles.summaryCoachName}>DarkPhoenix 🇵🇪</h3>
                  <span className="badge badge-game">Valorant</span>
                  <span className="badge badge-rank">🏆 Radiant</span>
                </div>
              </div>
              <div className={styles.summaryDetails}>
                <div><strong>Servicio:</strong> {serviceTitle}</div>
                {!isVod ? (
                  <div><strong>Cita Programada:</strong> {selectedDay} a las {selectedTime} hrs (Lima)</div>
                ) : (
                  <div><strong>Plazo de Entrega:</strong> ⏱️ 24 a 48 horas hábiles</div>
                )}
                <div className={styles.totalPrice}><strong>Total:</strong> S/. {totalPrice}.00 PEN</div>
              </div>
            </div>

            {/* Error Banner */}
            {step1Error && (
              <div className={styles.stepErrorAlert}>
                {step1Error}
              </div>
            )}

            {/* Form Inputs */}
            <div className={styles.formGroup}>
              <label className={styles.label}>Riot ID / Steam ID / GamerTag *</label>
              <input
                type="text"
                value={gamerTag}
                onChange={(e) => setGamerTag(e.target.value)}
                placeholder="Ej: PlayerName#TAG"
                className={styles.input}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Correo Electrónico (para Notificación) *</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu.correo@ejemplo.com"
                className={styles.input}
              />
              <span className={styles.inputHint}>
                📩 Te enviaremos el comprobante y el informe únicamente a este correo.
              </span>
            </div>

            {/* Conditional VOD Field (ONLY FOR VOD REVIEW) */}
            {isVod && (
              <div className={styles.formGroup}>
                <label className={styles.label}>
                  Enlace a VOD / Partida Grabada de YouTube <strong style={{ color: "#EF4444" }}>* (OBLIGATORIO - Solo YouTube)</strong>
                </label>
                <input
                  type="text"
                  value={vodLink}
                  onChange={(e) => setVodLink(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=... o https://youtu.be/..."
                  className={`${styles.input} ${!vodLink || !isYouTubeUrl(vodLink) ? styles.requiredHighlight : ""}`}
                />
                <span className={styles.inputHintAlert}>
                  📹 Únicamente se aceptan enlaces de videos subidos a YouTube.
                </span>
              </div>
            )}

            {/* Conditional Calendar for Live Coaching */}
            {!isVod ? (
              <div className={styles.calendarSectionBox}>
                <h3 className={styles.calendarTitle}>📅 Agenda tu Sesión en Vivo</h3>
                <p className={styles.calendarSub}>Selecciona el día y hora disponible de tu coach (Hora de Lima, GMT-5):</p>

                <div className={styles.dayTabs}>
                  {Object.keys(COACH_AVAILABILITY).map((day) => (
                    <button
                      key={day}
                      type="button"
                      className={`${styles.dayTab} ${selectedDay === day ? styles.activeDay : ""}`}
                      onClick={() => { setSelectedDay(day); setSelectedTime(null); }}
                    >
                      {day}
                    </button>
                  ))}
                </div>

                <div className={styles.timeSlots}>
                  {COACH_AVAILABILITY[selectedDay]?.map((time) => (
                    <button
                      key={time}
                      type="button"
                      className={`${styles.timeSlot} ${selectedTime === time ? styles.activeTime : ""}`}
                      onClick={() => setSelectedTime(time)}
                    >
                      {time}
                    </button>
                  ))}
                </div>

                {selectedTime ? (
                  <div className={styles.selectionPill}>
                    Cita seleccionada: <strong>{selectedDay}</strong> a las <strong>{selectedTime} hrs</strong> (Hora de Lima)
                  </div>
                ) : (
                  <div className={styles.selectionPillPending}>
                    ⚠️ Por favor haz clic en una de las horas disponibles para agendar.
                  </div>
                )}
              </div>
            ) : (
              <div className={styles.noCalendarNotice}>
                ℹ️ <strong>Atención VOD Review:</strong> No necesitas agendar un horario en vivo. El coach analizará el video que envíes y te responderá por el chat de la web e email en 24-48 hrs.
              </div>
            )}

            <button
              className="btn btn-primary"
              style={{ width: "100%", marginTop: "1rem" }}
              onClick={handleProceedToPayment}
            >
              Continuar al Pago (S/. {totalPrice}.00) →
            </button>
          </div>
        )}

        {/* ═══ PASO 2: PAGO LOCAL (PERÚ) ═══ */}
        {step === 2 && (
          <div className={`glass-card ${styles.stepCard}`}>
            <h2 className={styles.stepTitle}>2. Pago Local en Soles (PEN)</h2>
            <p className={styles.stepSub}>
              Monto a pagar: <strong>S/. {totalPrice}.00 PEN</strong> por {serviceTitle}.
            </p>

            {/* Payment Tabs */}
            <div className={styles.payTabs}>
              <button
                className={`${styles.payTab} ${payMethod === "yape" ? styles.activePayTab : ""}`}
                onClick={() => setPayMethod("yape")}
              >
                💜 Yape / 💚 Plin
              </button>
              <button
                className={`${styles.payTab} ${payMethod === "card" ? styles.activePayTab : ""}`}
                onClick={() => setPayMethod("card")}
              >
                💳 Tarjeta Débito/Crédito
              </button>
            </div>

            {/* Yape/Plin Panel */}
            {payMethod === "yape" && (
              <div className={styles.payBody}>
                <div className={styles.qrSection}>
                  <div className={styles.qrCard}>
                    <span className={styles.qrCode}>📱 [ CÓDIGO QR YAPE / PLIN ]</span>
                    <div className={styles.qrNumber}>
                      Número registrado: <strong>987 654 321</strong>
                    </div>
                    <div className={styles.qrHolder}>Titular: GGCOACH PERU S.A.C.</div>
                  </div>
                  <div className={styles.qrSteps}>
                    <h4>Pasos para pagar con Yape o Plin:</h4>
                    <ol>
                      <li>Abre tu app de <strong>Yape</strong> o <strong>Plin</strong>.</li>
                      <li>Escanea el código QR o digita el número <strong>987 654 321</strong>.</li>
                      <li>Yapea el monto exacto: <strong>S/. {totalPrice}.00 Soles</strong>.</li>
                      <li>Adjunta la captura o digita el N° de operación abajo.</li>
                    </ol>
                  </div>
                </div>

                <div className={styles.formGroup} style={{ marginTop: "1rem" }}>
                  <label className={styles.label}>N° de Operación de Yape / Plin *</label>
                  <input
                    type="text"
                    value={opNumber}
                    onChange={(e) => setOpNumber(e.target.value)}
                    placeholder="Ej: 1234567"
                    className={styles.input}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Subir Captura del Comprobante (Opcional)</label>
                  <div className={styles.fileUploader}>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setReceiptFile(e.target.files[0]?.name || "Comprobante.png")}
                      className={styles.fileInput}
                      id="file-input"
                    />
                    <label htmlFor="file-input" className={styles.fileLabel}>
                      📎 {receiptFile ? receiptFile : "Seleccionar imagen del comprobante Yape/Plin"}
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* Card Panel */}
            {payMethod === "card" && (
              <div className={styles.payBody}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Nombre en la Tarjeta</label>
                  <input
                    type="text"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    placeholder="Como figura en la tarjeta"
                    className={styles.input}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Número de Tarjeta</label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    placeholder="4557 •••• •••• ••••"
                    className={styles.input}
                  />
                </div>
                <div className={styles.rowTwo}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Vencimiento</label>
                    <input type="text" placeholder="MM/AA" className={styles.input} />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>CVV</label>
                    <input type="text" placeholder="123" className={styles.input} />
                  </div>
                </div>
              </div>
            )}

            <div className={styles.btnRow}>
              <button className="btn btn-secondary" onClick={() => setStep(1)}>
                ← Volver
              </button>
              <button
                className="btn btn-primary"
                style={{ flex: 1 }}
                onClick={() => setStep(3)}
              >
                Confirmar Pago de S/. {totalPrice}.00 PEN ✓
              </button>
            </div>
          </div>
        )}

        {/* ═══ PASO 3: CONFIRMACIÓN Y CHAT INTERNO ═══ */}
        {step === 3 && (
          <div className={`glass-card ${styles.stepCard}`}>
            <div className={styles.successHeader}>
              <div className={styles.successIcon}>🎉</div>
              <h2 className={styles.stepTitle}>¡Reserva Confirmada Exitosamente!</h2>
              <p className={styles.stepSub}>
                Tu pago de <strong>S/. {totalPrice}.00 PEN</strong> por {serviceTitle} ha sido registrado.
              </p>

              <div className={styles.emailNoticeAlert}>
                📧 <strong>Notificación Enviada:</strong> Se ha enviado una confirmación detallada con los datos de tu reserva a <strong>{email}</strong>.
              </div>
            </div>

            {/* Chat Unlocked Section */}
            <div className={styles.chatUnlockedContainer}>
              <div className={styles.chatHeader}>
                <div className={styles.coachChatProfile}>
                  <span className={styles.coachChatAvatar}>🧑‍💻</span>
                  <div>
                    <div className={styles.coachChatName}>
                      DarkPhoenix 🇵🇪 <span className={styles.onlineBadge}>● En línea</span>
                    </div>
                    <span className={styles.chatSubText}>Chat oficial de la sesión · GGCoach</span>
                  </div>
                </div>
                <span className="badge badge-verified">💬 Chat Desbloqueado</span>
              </div>

              {/* Messages Box */}
              <div className={styles.chatMessagesArea}>
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`${styles.chatBubble} ${
                      m.sender === "gamer" ? styles.gamerBubble : styles.coachBubble
                    }`}
                  >
                    <div className={styles.bubbleText}>{m.text}</div>
                    <div className={styles.bubbleTime}>{m.time}</div>
                  </div>
                ))}
              </div>

              {/* Chat Error Alert if profanity detected */}
              {chatError && (
                <div style={{ padding: "8px 16px", background: "rgba(239, 68, 68, 0.15)", borderLeft: "3px solid #EF4444", color: "#FCA5A5", fontSize: "0.82rem" }}>
                  {chatError}
                </div>
              )}

              {/* Input Box */}
              <form onSubmit={handleSendMessage} className={styles.chatInputForm}>
                <input
                  type="text"
                  value={inputMsg}
                  onChange={(e) => { setInputMsg(e.target.value); setChatError(""); }}
                  placeholder="Escribe un mensaje a tu coach en la web..."
                  className={styles.chatInput}
                />
                <button type="submit" className="btn btn-primary btn-sm">
                  Enviar ➔
                </button>
              </form>
            </div>

            <div className={styles.actionButtonsRow}>
              <a href="/coach/1" className="btn btn-secondary btn-sm">
                Ver Perfil del Coach
              </a>
              <a href="/" className="btn btn-primary btn-sm">
                Volver al Inicio
              </a>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<div style={{ padding: "120px 0", textAlign: "center", color: "#fff" }}>Cargando checkout...</div>}>
        <CheckoutContent />
      </Suspense>
      <Footer />
    </>
  );
}
