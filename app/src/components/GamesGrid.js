import styles from "./GamesGrid.module.css";

const GAMES = [
  { name: "Valorant", icon: "🎯", category: "FPS Táctico", coaches: 42, color: "#FF4655" },
  { name: "League of Legends", icon: "⚔️", category: "MOBA", coaches: 38, color: "#C89B3C" },
  { name: "Dota 2", icon: "🛡️", category: "MOBA", coaches: 25, color: "#E44D2E" },
  { name: "Counter-Strike 2", icon: "💥", category: "FPS", coaches: 18, color: "#DE9B35" },
  { name: "Fortnite", icon: "🏗️", category: "Battle Royale", coaches: 12, color: "#00D4FF" },
];

export default function GamesGrid() {
  return (
    <section className={`section ${styles.gamesSection}`} id="juegos">
      <div className="container">
        <h2 className="section-title">
          Elige tu <span className="gradient-text">juego</span>
        </h2>
        <p className="section-subtitle">
          Encuentra coaches especializados en los títulos competitivos más populares de Perú y LATAM.
        </p>

        <div className={styles.grid}>
          {GAMES.map((game) => (
            <a href="#coaches" key={game.name} className={`glass-card ${styles.gameCard}`}>
              <div className={styles.gameGlow} style={{ background: game.color + "22" }} />
              <span className={styles.gameIcon}>{game.icon}</span>
              <h3 className={styles.gameName}>{game.name}</h3>
              <span className={styles.gameCategory}>{game.category}</span>
              <div className={styles.coachCount}>
                <span className={styles.countDot} style={{ background: game.color }} />
                {game.coaches} coaches activos
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
