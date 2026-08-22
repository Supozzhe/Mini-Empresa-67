import styles from "./Testimonials.module.css";

const TESTIMONIALS = [
  {
    name: "Carlos M.",
    avatar: "🎮",
    game: "Valorant",
    rankBefore: "Plata 3",
    rankAfter: "Diamante 1",
    coach: "DarkPhoenix",
    comment:
      "En 2 semanas pasé de Plata a Diamante. Mi coach me enseñó posicionamiento y crosshair placement que nunca había pensado. Lo mejor: pagué con Yape, super fácil.",
    rating: 5,
  },
  {
    name: "Andrea L.",
    avatar: "⚔️",
    game: "League of Legends",
    rankBefore: "Oro 4",
    rankAfter: "Platino 1",
    coach: "NightOwl",
    comment:
      "El VOD review fue increíble. Me di cuenta de todos mis errores en jungla. Ahora farmeo mucho mejor y ganko con más impacto. 100% recomendado.",
    rating: 5,
  },
  {
    name: "Diego R.",
    avatar: "🛡️",
    game: "Dota 2",
    rankBefore: "Crusader",
    rankAfter: "Legend",
    coach: "SteelBlade",
    comment:
      "Las sesiones de Duo Queue con SteelBlade cambiaron mi forma de jugar mid. Ahora entiendo los power spikes y cuándo rotar. Subí 1500 MMR en un mes.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className={`section ${styles.testimonialsSection}`} id="testimonios">
      <div className="container">
        <h2 className="section-title">
          Casos de <span className="gradient-text">éxito</span> reales
        </h2>
        <p className="section-subtitle">
          Gamers peruanos que subieron de rango con nuestros coaches. Tú podrías ser el siguiente.
        </p>

        <div className={styles.grid}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className={`glass-card ${styles.testimonialCard}`}>
              {/* Rank progression */}
              <div className={styles.rankProgression}>
                <div className={styles.rankBox}>
                  <span className={styles.rankLabel}>Antes</span>
                  <span className={styles.rankValue}>{t.rankBefore}</span>
                </div>
                <span className={styles.arrow}>→</span>
                <div className={`${styles.rankBox} ${styles.rankAfter}`}>
                  <span className={styles.rankLabel}>Después</span>
                  <span className={styles.rankValue}>{t.rankAfter}</span>
                </div>
              </div>

              {/* Comment */}
              <p className={styles.comment}>"{t.comment}"</p>

              {/* Author */}
              <div className={styles.author}>
                <span className={styles.authorAvatar}>{t.avatar}</span>
                <div>
                  <div className={styles.authorName}>{t.name}</div>
                  <div className={styles.authorMeta}>
                    {t.game} · Coach: {t.coach}
                  </div>
                </div>
                <div className={styles.ratingStars}>
                  {"⭐".repeat(t.rating)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
