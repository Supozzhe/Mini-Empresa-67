import styles from "./HowItWorks.module.css";

const STEPS = [
  {
    number: "01",
    icon: "🎮",
    title: "Selecciona tu Coach",
    description:
      "Explora el catálogo, filtra por juego, rango y precio. Revisa reseñas e ingresa tu Riot ID o Steam ID.",
  },
  {
    number: "02",
    icon: "💜",
    title: "Agenda y Paga con Yape o Plin",
    description:
      "Elige fecha y hora disponible. Paga al instante con Yape, Plin, tarjeta de débito o MercadoPago. Tu pago queda protegido.",
  },
  {
    number: "03",
    icon: "🎧",
    title: "Únete a la Sesión y Aprende",
    description:
      "Conéctate por Discord o Google Meet con tu coach. Recibe feedback en tiempo real y sube de rango.",
  },
];

export default function HowItWorks() {
  return (
    <section className={`section ${styles.howSection}`} id="como-funciona">
      <div className="container">
        <h2 className="section-title">
          ¿Cómo <span className="gradient-text">funciona</span>?
        </h2>
        <p className="section-subtitle">
          En 3 pasos simples estarás jugando junto a tu coach y mejorando tu nivel.
        </p>

        <div className={styles.stepsGrid}>
          {STEPS.map((step, i) => (
            <div key={i} className={styles.stepCard}>
              <div className={styles.stepNumber}>{step.number}</div>
              <span className={styles.stepIcon}>{step.icon}</span>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDesc}>{step.description}</p>
              {i < STEPS.length - 1 && <div className={styles.connector} />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
