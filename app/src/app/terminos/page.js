"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import styles from "./page.module.css";

export default function TerminosPage() {
  return (
    <>
      <Navbar />
      <div className={styles.termsPage}>
        <div className={`container ${styles.termsContainer}`}>
          <div className={`glass-card ${styles.card}`}>
            <h1 className={styles.title}>📜 Términos y Condiciones de Servicio & Políticas de Privacidad</h1>
            <p className={styles.updated}>Última actualización: Agosto 2026 — GGCoach Perú</p>

            <div className={styles.content}>
              <section className={styles.section}>
                <h2>1. Requisito de Edad Mínima Legamente Exigida (+18 Años)</h2>
                <p>
                  En cumplimiento con las normativas legales de protección al menor y contratación electrónica de servicios en el Perú y Latinoamérica, el uso de la plataforma <strong>GGCoach Perú</strong> (tanto para contratar sesiones como para impartir mentorías como Coach) requiere expresamente que el usuario tenga <strong>18 años de edad cumplidos o más</strong> al momento de crear su cuenta.
                </p>
                <p>
                  Al registrarte y marcar la casilla correspondiente, declaras bajo juramento que cumples con la mayoría de edad legal.
                </p>
              </section>

              <section className={styles.section}>
                <h2>2. Naturaleza del Servicio de Mentoría Gamer</h2>
                <p>
                  GGCoach Perú es una plataforma digital que conecta a estudiantes/gamers con coaches profesionales verificados para análisis de partidas grabadas (VOD Reviews) y sesiones de Live Coaching 1v1.
                </p>
              </section>

              <section className={styles.section}>
                <h2>3. Verificación de Identidad de Coaches</h2>
                <p>
                  Los coaches declaran la veracidad de su Documento de Identidad (DNI / Pasaporte) y de sus rangos competitivos en juegos como Valorant, League of Legends, Dota 2, CS2 o Fortnite, acreditados mediante sus GamerTags e hipervínculos oficiales de Tracker.gg.
                </p>
              </section>

              <section className={styles.section}>
                <h2>4. Políticas de Pago, Cancelación y Protección de Saldos</h2>
                <p>
                  Los pagos realizados mediante medios digitales autorizados (Yape / Plin / Tarjetas) son retenidos en custodia segura y se liberan al coach una vez completada y validada la mentoría.
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
