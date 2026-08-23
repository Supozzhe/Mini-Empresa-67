"use client";
import { useState } from "react";
import AuthModal from "@/components/AuthModal";
import CoachAuthModal from "@/components/CoachAuthModal";
import styles from "./Navbar.module.css";

const GAMES = [
  { name: "Valorant", icon: "🎯" },
  { name: "League of Legends", icon: "⚔️" },
  { name: "Dota 2", icon: "🛡️" },
  { name: "CS2", icon: "💥" },
  { name: "Fortnite", icon: "🏗️" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Gamer Auth modal states
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState("login");

  // Coach Auth modal states
  const [coachModalOpen, setCoachModalOpen] = useState(false);
  const [coachModalTab, setCoachModalTab] = useState("login");

  const openAuthModal = (tab) => {
    setAuthModalTab(tab);
    setAuthModalOpen(true);
  };

  const openCoachModal = (tab = "login") => {
    setCoachModalTab(tab);
    setCoachModalOpen(true);
  };

  return (
    <>
      <nav className={styles.navbar} id="navbar">
        <div className={`container ${styles.navInner}`}>
          {/* Logo */}
          <a href="/" className={styles.logo} id="logo">
            <span className={styles.logoIcon}>🎮</span>
            <span className={styles.logoText}>
              GG<span className={styles.logoAccent}>Coach</span>
            </span>
            <span className={styles.logoBadge}>PERÚ</span>
          </a>

          {/* Search & Games Dropdown Area */}
          <div className={styles.searchSection}>
            {/* Games Hover Dropdown Button */}
            <div className={styles.gamesDropdownContainer}>
              <button className={styles.gamesDropdownBtn} type="button">
                <span>🎮</span>
                <span className={styles.dropdownTitle}>Juegos</span>
                <span className={styles.chevron}>▾</span>
              </button>

              <div className={styles.gamesDropdownMenu}>
                <div className={styles.dropdownHeader}>Explora por Juego</div>
                {GAMES.map((g) => (
                  <button
                    key={g.name}
                    className={styles.dropdownItem}
                    type="button"
                    onClick={() => setSearchQuery(g.name)}
                  >
                    <span className={styles.dropdownIcon}>{g.icon}</span>
                    <span className={styles.dropdownName}>{g.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Expanded Search Bar */}
            <div className={styles.searchBox}>
              <span className={styles.searchIcon}>🔍</span>
              <input
                type="text"
                placeholder="Buscar coach, juego, agente o rango..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={styles.searchInput}
                id="search-input"
              />
            </div>
          </div>

          {/* Right side: Gamer vs Coach differentiated buttons */}
          <div className={styles.navActions}>
            {/* Coach Portal Access - Opens Formal Coach Auth */}
            <button
              className={styles.coachBtn}
              id="btn-coach-portal"
              title="Portal de Verificación y Login para Coaches"
              onClick={() => openCoachModal("login")}
            >
              🏆 Portal Coach
            </button>

            {/* Gamer Auth Actions */}
            <button
              className="btn btn-secondary btn-sm"
              id="btn-login-gamer"
              onClick={() => openAuthModal("login")}
            >
              Iniciar Sesión
            </button>
            <button
              className="btn btn-primary btn-sm"
              id="btn-register-gamer"
              onClick={() => openAuthModal("register")}
            >
              Crear Cuenta
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            className={styles.menuToggle}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menú"
            id="menu-toggle"
          >
            <span className={`${styles.hamburger} ${menuOpen ? styles.open : ""}`} />
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className={styles.mobileMenu}>
            <div className={styles.mobileGames}>
              {GAMES.map((g) => (
                <button key={g.name} className={styles.gamePill}>
                  {g.icon} {g.name}
                </button>
              ))}
            </div>
            <div className={styles.mobileActions}>
              <button
                className="btn btn-primary"
                style={{ width: "100%" }}
                onClick={() => { setMenuOpen(false); openAuthModal("register"); }}
              >
                ✨ Crear Cuenta Gamer
              </button>
              <button
                className="btn btn-secondary"
                style={{ width: "100%" }}
                onClick={() => { setMenuOpen(false); openAuthModal("login"); }}
              >
                🔑 Iniciar Sesión Gamer
              </button>
              <button
                className={styles.coachBtn}
                style={{ width: "100%", textAlign: "center", justifyContent: "center" }}
                onClick={() => { setMenuOpen(false); openCoachModal("register"); }}
              >
                🏆 Acceso Coaches / Postular como Coach
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Auth Modal for Gamers */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialTab={authModalTab}
        onOpenCoachAuth={() => { setAuthModalOpen(false); openCoachModal("register"); }}
      />

      {/* Auth Modal for Coaches (Formal Verification) */}
      <CoachAuthModal
        isOpen={coachModalOpen}
        onClose={() => setCoachModalOpen(false)}
        initialTab={coachModalTab}
      />
    </>
  );
}
