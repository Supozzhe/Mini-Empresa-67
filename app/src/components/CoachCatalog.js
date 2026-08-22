"use client";
import { useState } from "react";
import styles from "./CoachCatalog.module.css";

const COACHES = [
  {
    id: 1, name: "DarkPhoenix", avatar: "🧑‍💻", country: "🇵🇪",
    game: "Valorant", rank: "Radiant", verified: true,
    specialty: "Main Duelista · Jett & Reyna",
    price: 35, rating: 4.9, students: 187, modality: "Live Coaching 1v1",
    server: "LAS",
  },
  {
    id: 2, name: "NightOwl", avatar: "🦉", country: "🇵🇪",
    game: "League of Legends", rank: "Challenger", verified: true,
    specialty: "Jungla · Lee Sin & Viego",
    price: 40, rating: 4.8, students: 142, modality: "VOD Review",
    server: "LAN",
  },
  {
    id: 3, name: "SteelBlade", avatar: "⚔️", country: "🇵🇪",
    game: "Dota 2", rank: "Inmortal", verified: true,
    specialty: "Mid · Invoker & Storm Spirit",
    price: 30, rating: 4.7, students: 98, modality: "Duo Queue Educativo",
    server: "LAS",
  },
  {
    id: 4, name: "ViperaQ", avatar: "🐍", country: "🇵🇪",
    game: "Valorant", rank: "Inmortal 3", verified: true,
    specialty: "Controller · Viper & Omen",
    price: 25, rating: 4.9, students: 210, modality: "Live Coaching 1v1",
    server: "LAS",
  },
  {
    id: 5, name: "CyberMage", avatar: "🧙", country: "🇵🇪",
    game: "League of Legends", rank: "Grandmaster", verified: false,
    specialty: "Mid · Ahri & Syndra",
    price: 20, rating: 4.6, students: 65, modality: "VOD Review",
    server: "LAN",
  },
  {
    id: 6, name: "FragMaster", avatar: "💀", country: "🇵🇪",
    game: "Counter-Strike 2", rank: "Global Elite", verified: true,
    specialty: "Awper · Entry Fragger",
    price: 28, rating: 4.8, students: 113, modality: "Live Coaching 1v1",
    server: "NA",
  },
];

const FILTERS = {
  games: ["Todos", "Valorant", "League of Legends", "Dota 2", "Counter-Strike 2", "Fortnite"],
  modalities: ["Todas", "Live Coaching 1v1", "VOD Review", "Duo Queue Educativo"],
};

export default function CoachCatalog() {
  const [activeGame, setActiveGame] = useState("Todos");
  const [activeModality, setActiveModality] = useState("Todas");
  const [priceRange, setPriceRange] = useState(80);

  const filtered = COACHES.filter((c) => {
    if (activeGame !== "Todos" && c.game !== activeGame) return false;
    if (activeModality !== "Todas" && c.modality !== activeModality) return false;
    if (c.price > priceRange) return false;
    return true;
  });

  return (
    <section className={`section ${styles.catalogSection}`} id="coaches">
      <div className="container">
        {/* Coach Grid */}
        <div className={styles.grid}>
          {filtered.map((coach) => (
            <div key={coach.id} className={`glass-card ${styles.coachCard}`}>
              {/* Header */}
              <div className={styles.cardHeader}>
                <div className={styles.avatarWrap}>
                  <span className={styles.avatar}>{coach.avatar}</span>
                  {coach.verified && <span className={styles.verifiedDot}>✓</span>}
                </div>
                <div>
                  <div className={styles.coachName}>
                    {coach.name} {coach.country}
                  </div>
                  <span className="badge badge-game">{coach.game}</span>
                </div>
              </div>

              {/* Rank */}
              <div className={styles.rankRow}>
                <span className="badge badge-rank">🏆 {coach.rank}</span>
                {coach.verified && (
                  <span className="badge badge-verified">✅ Verificado</span>
                )}
              </div>

              {/* Specialty */}
              <p className={styles.specialty}>{coach.specialty}</p>
              <p className={styles.modality}>📋 {coach.modality}</p>
              <p className={styles.serverInfo}>🌐 Servidor: {coach.server}</p>

              {/* Bottom */}
              <div className={styles.cardFooter}>
                <div className={styles.priceBlock}>
                  <span className={styles.price}>S/. {coach.price}</span>
                  <span className={styles.priceUnit}>/hora</span>
                </div>
                <div className={styles.ratingBlock}>
                  <span className={styles.starRating}>⭐ {coach.rating}</span>
                  <span className={styles.studentCount}>{coach.students} alumnos</span>
                </div>
              </div>

              {/* Payment icons */}
              <div className={styles.payMethods}>
                <span className={styles.payIcon}>💜 Yape</span>
                <span className={styles.payIcon}>💚 Plin</span>
              </div>

              {/* Actions */}
              <div className={styles.cardActions}>
                <a href={`/coach/${coach.id}`} className="btn btn-secondary btn-sm" style={{ flex: 1, textAlign: "center" }}>
                  Ver Perfil
                </a>
                <a href={`/coach/${coach.id}#paquetes`} className="btn btn-primary btn-sm" style={{ flex: 1, textAlign: "center" }}>
                  Reservar Cita
                </a>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className={styles.emptyState}>
            <span style={{ fontSize: "3rem" }}>😔</span>
            <p>No se encontraron coaches con esos filtros. Intenta ajustar tus criterios.</p>
          </div>
        )}
      </div>
    </section>
  );
}
