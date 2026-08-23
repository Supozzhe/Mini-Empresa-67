"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import styles from "./page.module.css";

/* ── Mock Data for Public Gamer Profile ── */
const MOCK_GAMER_PUBLIC = {
  id: "1",
  name: "ProGamer_PE",
  tag: "#1234",
  avatar: "🎮",
  country: "🇵🇪",
  joinedDate: "Enero 2026",
  bio: "Gamer peruano enfocado en mejorar en juegos tácticos y competitivos. Siempre buscando aprender de coaches de alto rango.",
  interestedGames: [
    { name: "Valorant", icon: "🎯", level: "Principal (Rango: Diamond II)" },
    { name: "League of Legends", icon: "⚔️", level: "Secundario (Rango: Gold I)" },
    { name: "Dota 2", icon: "🛡️", level: "Ocasional (Rango: Archon)" },
  ],
  linkedAccounts: [
    { platform: "Riot ID (Valorant)", handle: "ProGamer#PE1", icon: "🔴" },
    { platform: "League of Legends", handle: "ProGamer#LAN", icon: "⚔️" },
    { platform: "Steam ID (Dota / CS2)", handle: "ProGamer_PE_Steam", icon: "🎮" },
    { platform: "Discord", handle: "@progamer_pe", icon: "🎧" },
  ],
  coachesConsulted: [
    { id: "darkphoenix", name: "DarkPhoenix", avatar: "🧑‍💻", game: "Valorant", sessionsCount: 2 },
    { id: "shadowmaster", name: "ShadowMaster", avatar: "🥷", game: "League of Legends", sessionsCount: 1 },
    { id: "nexusaim", name: "NexusAim", avatar: "🎯", game: "Valorant", sessionsCount: 1 },
  ],
  publicReviewsLeft: [
    {
      id: "r1",
      coachId: "shadowmaster",
      coachName: "ShadowMaster",
      coachAvatar: "🥷",
      game: "League of Legends",
      rating: 5,
      date: "15 de Agosto, 2026",
      comment: "¡Excelente coach! Me ayudó muchísimo a entender el micro-game y las decisiones en mid game. Super recomendado para subir de elo.",
    },
    {
      id: "r2",
      coachId: "darkphoenix",
      coachName: "DarkPhoenix",
      coachAvatar: "🧑‍💻",
      game: "Valorant",
      rating: 4,
      date: "23 de Agosto, 2026",
      comment: "Muy buen VOD review. Me marcó errores claros en las rotaciones de Ascent que ni yo me daba cuenta.",
    },
  ],
};

export default function PublicGamerProfilePage() {
  const [activeTab, setActiveTab] = useState("reviews");
  const gamer = MOCK_GAMER_PUBLIC;

  return (
    <>
      <Navbar />
      <div className={styles.profilePage}>
        <div className={`container ${styles.profileContainer}`}>

          {/* ── Public Gamer Header ── */}
          <div className={styles.gamerHeaderCard}>
            <div className={styles.gamerHeaderMain}>
              <span className={styles.gamerAvatar}>{gamer.avatar}</span>
              <div className={styles.gamerInfoCol}>
                <div className={styles.nameRow}>
                  <h1 className={styles.gamerName}>{gamer.name}</h1>
                  <span className={styles.gamerTag}>{gamer.tag}</span>
                  <span className={styles.countryBadge}>{gamer.country}</span>
                  <span className={styles.verifiedBadge}>✅ Gamer Registrado</span>
                </div>
                <p className={styles.gamerBio}>{gamer.bio}</p>
                <div className={styles.metaRow}>
                  <span>📅 Miembro desde {gamer.joinedDate}</span>
                  <span>💬 {gamer.publicReviewsLeft.length} reseñas publicadas</span>
                  <span>🛡️ {gamer.coachesConsulted.length} mentores consultados</span>
                </div>
              </div>
            </div>
          </div>

          {/* ── Games of Interest Banner ── */}
          <div className={styles.gamesBannerBox}>
            <h3 className={styles.sectionSubTitle}>🎮 Juegos de Interés para Coaching</h3>
            <p className={styles.sectionDesc}>Títulos donde {gamer.name} busca sesiones de coaching o análisis de VOD:</p>
            <div className={styles.gamesGrid}>
              {gamer.interestedGames.map((game) => (
                <div key={game.name} className={styles.gameCardItem}>
                  <span className={styles.gameIcon}>{game.icon}</span>
                  <div>
                    <strong className={styles.gameTitle}>{game.name}</strong>
                    <span className={styles.gameLevel}>{game.level}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Linked Game Accounts (GamerTags) ── */}
          <div className={styles.accountsBannerBox}>
            <h3 className={styles.sectionSubTitle}>🆔 Cuentas de Juego Vinculadas (GamerTags)</h3>
            <p className={styles.sectionDesc}>IDs de juego para coordinar las sesiones de coaching:</p>
            <div className={styles.accountsGrid}>
              {gamer.linkedAccounts.map((acc) => (
                <div key={acc.platform} className={styles.accountCardItem}>
                  <span className={styles.accountIcon}>{acc.icon}</span>
                  <div>
                    <span className={styles.accountPlatform}>{acc.platform}</span>
                    <strong className={styles.accountHandle}>{acc.handle}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Content Navigation Tabs ── */}
          <div className={styles.profileTabs}>
            <button
              className={`${styles.tabBtn} ${activeTab === "reviews" ? styles.activeTabBtn : ""}`}
              onClick={() => setActiveTab("reviews")}
            >
              ⭐ Reseñas Dejadas ({gamer.publicReviewsLeft.length})
            </button>
            <button
              className={`${styles.tabBtn} ${activeTab === "coaches" ? styles.activeTabBtn : ""}`}
              onClick={() => setActiveTab("coaches")}
            >
              🛡️ Mentores Consultados ({gamer.coachesConsulted.length})
            </button>
          </div>

          {/* ══════════════════════════════════════════ */}
          {/* ═══ TAB: RESEÑAS PUBLICAS ═══ */}
          {/* ══════════════════════════════════════════ */}
          {activeTab === "reviews" && (
            <div className={styles.reviewsListSection}>
              {gamer.publicReviewsLeft.map((review) => (
                <div key={review.id} className={`glass-card ${styles.publicReviewCard}`}>
                  <div className={styles.reviewHeader}>
                    <div className={styles.coachLinkCol}>
                      <span className={styles.coachAvatar}>{review.coachAvatar}</span>
                      <div>
                        <span className={styles.reviewForLabel}>Reseña para el Coach:</span>
                        <Link href={`/coach/${review.coachId}`} className={styles.coachNameLink}>
                          {review.coachName} ➔
                        </Link>
                      </div>
                    </div>
                    <div className={styles.reviewRatingCol}>
                      <span className={styles.starRating}>
                        {"⭐".repeat(review.rating)}
                        <span className={styles.ratingNum}>({review.rating}/5)</span>
                      </span>
                      <span className={styles.reviewDate}>{review.date}</span>
                    </div>
                  </div>

                  <div className={styles.reviewMetaRow}>
                    <span className="badge badge-game">{review.game}</span>
                  </div>

                  <p className={styles.reviewComment}>"{review.comment}"</p>
                </div>
              ))}
            </div>
          )}

          {/* ══════════════════════════════════════════ */}
          {/* ═══ TAB: MENTORES CONSULTADOS ═══ */}
          {/* ══════════════════════════════════════════ */}
          {activeTab === "coaches" && (
            <div className={styles.coachesGridSection}>
              {gamer.coachesConsulted.map((coach) => (
                <div key={coach.id} className={`glass-card ${styles.coachConsultedCard}`}>
                  <span className={styles.consultedAvatar}>{coach.avatar}</span>
                  <div className={styles.consultedInfo}>
                    <h4 className={styles.consultedName}>{coach.name}</h4>
                    <span className="badge badge-game">{coach.game}</span>
                    <span className={styles.consultedSessions}>
                      {coach.sessionsCount} {coach.sessionsCount === 1 ? "sesión tomada" : "sesiones tomadas"}
                    </span>
                  </div>
                  <Link href={`/coach/${coach.id}`} className="btn btn-secondary btn-sm">
                    Ver Perfil de Coach ➔
                  </Link>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
      <Footer />
    </>
  );
}
