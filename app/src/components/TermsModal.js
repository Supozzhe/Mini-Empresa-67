"use client";
import styles from "./TermsModal.module.css";

export default function TermsModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <div className={styles.titleRow}>
            <span>📜</span>
            <h2 className={styles.title}>Términos y Condiciones de Servicio & Políticas de Privacidad</h2>
          </div>
          <button className={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        <div className={styles.body}>
          <section className={styles.section}>
            <h3>1. Requisito de Edad Mínima Legamente Exigida (+18 Años)</h3>
            <p>
              En cumplimiento con las normativas legales de protección al menor y contratación electrónica de servicios en el Perú y Latinoamérica, el uso de la plataforma <strong>GGCoach Perú</strong> (tanto para contratar sesiones como para impartir mentorías como Coach) requiere expresamente que el usuario tenga <strong>18 años de edad cumplidos o más</strong> al momento de crear su cuenta.
            </p>
          </section>

          <section className={styles.section}>
            <h3>2. Naturaleza del Servicio de Mentoria Gamer</h3>
            <p>
              GGCoach Perú conecta a gamers con coaches profesionales verificados para análisis de partidas (VOD Reviews) y coaching 1v1 en vivo. La plataforma actúa como mediador seguro para la reserva y acreditación de sesiones.
            </p>
          </section>

          <section className={styles.section}>
            <h3>3. Verificación de Identidad de Coaches</h3>
            <p>
              Los coaches declaran bajo juramento la veracidad de su Documento de Identidad (DNI/Pasaporte) y de sus rangos competitivos acreditados mediante enlaces oficiales de Tracker (Tracker.gg / Riot / Steam). Cualquier falsificación conlleva el cierre inmediato de la cuenta y congelamiento de saldo.
            </p>
          </section>

          <section className={styles.section}>
            <h3>4. Política de Pagos y Reembolsos</h3>
            <p>
              Los pagos procesados a través de medios digitales autorizados (Yape / Plin / Tarjetas) se mantienen en custodia segura hasta que la sesión sea prestada y confirmada.
            </p>
          </section>
        </div>

        <div className={styles.footer}>
          <button className="btn btn-primary" onClick={onClose} style={{ width: "100%" }}>
            Entendido y Entendido ➔
          </button>
        </div>
      </div>
    </div>
  );
}
