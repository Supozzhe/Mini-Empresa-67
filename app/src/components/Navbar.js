"use client";
import { useState } from "react";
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

  return (
    <nav className={styles.navbar} id="navbar">
      <div className={`container ${styles.navInner}`}>
        {/* Logo */}
        <a href="#" className={styles.logo} id="logo">
          <span className={styles.logoIcon}>🎮</span>
          <span className={styles.logoText}>
            GG<span className={styles.logoAccent}>Coach</span>
          </span>
          <span className={styles.logoBadge}>PERÚ</span>
        </a>

        {/* Game Selector Pills */}
        <div className={styles.gamePills}>
          {GAMES.map((g) => (
            <button key={g.name} className={styles.gamePill} title={g.name}>
              <span>{g.icon}</span>
              <span className={styles.gamePillLabel}>{g.name}</span>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className={styles.searchBox}>
          <span className={styles.searchIcon}>🔍</span>
          <input
            type="text"
            placeholder="Buscar coach, agente o rango..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
            id="search-input"
          />
        </div>

        {/* Right side */}
        <div className={styles.navActions}>
          <div className={styles.payBadge}>
            <span>💜</span> Yape / Plin
          </div>
          <a href="#coaches" className={`btn btn-secondary btn-sm`} id="btn-postular">
            Ser Coach
          </a>
          <button className={`btn btn-primary btn-sm`} id="btn-login">
            Iniciar Sesión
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
            <a href="#coaches" className="btn btn-secondary" style={{ width: "100%" }}>
              Ser Coach
            </a>
            <button className="btn btn-primary" style={{ width: "100%" }}>
              Iniciar Sesión
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
