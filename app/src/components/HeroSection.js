import styles from "./HeroSection.module.css";

export default function HeroSection() {
  return (
    <section className={styles.hero} id="hero">
      {/* Animated background orbs */}
      <div className={styles.orbPurple} />
      <div className={styles.orbCyan} />

      <div className={`container ${styles.heroInner}`}>
        <div className={styles.content}>
          <div className={styles.tagline}>
            <span className={styles.tagIcon}>🇵🇪</span>
            <span>La primera plataforma de coaching gamer en Perú</span>
          </div>

          <h1 className={styles.title}>
            Sube de rango con{" "}
            <span className="gradient-text">coaches de élite</span>{" "}
            peruanos y LATAM
          </h1>

          <p className={styles.subtitle}>
            Conectamos a gamers peruanos con coaches de alto rango verificados.
            Aprende estrategias, mejora tu mecánica y sube de rango en{" "}
            <strong>Valorant, LoL, Dota 2 y CS2</strong>. Paga fácil con{" "}
            <strong>Yape o Plin</strong>.
          </p>

          <div className={styles.ctas}>
            <a href="#coaches" className="btn btn-primary" id="cta-buscar">
              🎮 Buscar mi Coach
            </a>
            <a href="#como-funciona" className="btn btn-secondary" id="cta-ver">
              Ver Coaches Disponibles →
            </a>
          </div>

          {/* Trust badges */}
          <div className={styles.trustRow}>
            <div className={styles.trustItem}>
              <span className={styles.trustIcon}>🛡️</span>
              <span>Pago Seguro Garantizado</span>
            </div>
            <div className={styles.trustItem}>
              <span className={styles.trustIcon}>💜</span>
              <span>Yape & Plin</span>
            </div>
            <div className={styles.trustItem}>
              <span className={styles.trustIcon}>✅</span>
              <span>Coaches Verificados</span>
            </div>
          </div>
        </div>

        {/* Stats floating card */}
        <div className={styles.statsCard}>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>120+</span>
            <span className={styles.statLabel}>Coaches Activos</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}>
            <span className={styles.statNumber}>2,500+</span>
            <span className={styles.statLabel}>Sesiones Completadas</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}>
            <span className={styles.statNumber}>4.8⭐</span>
            <span className={styles.statLabel}>Satisfacción</span>
          </div>
        </div>
      </div>
    </section>
  );
}
