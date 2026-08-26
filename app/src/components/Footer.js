import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer} id="footer">
      <div className={`container ${styles.footerInner}`}>
        {/* Brand column */}
        <div className={styles.brand}>
          <div className={styles.logo}>
            <span>🎮</span>
            <span className={styles.logoText}>
              GG<span className={styles.logoAccent}>Coach</span>
            </span>
            <span className={styles.logoBadge}>PERÚ</span>
          </div>
          <p className={styles.brandDesc}>
            La primera plataforma peruana que conecta a gamers con coaches de alto rango. Sube de nivel de forma ética y segura.
          </p>
          <div className={styles.socials}>
            <a href="#" className={styles.socialLink} aria-label="Discord">💬 Discord</a>
            <a href="#" className={styles.socialLink} aria-label="TikTok">🎵 TikTok</a>
            <a href="#" className={styles.socialLink} aria-label="Instagram">📸 Instagram</a>
            <a href="#" className={styles.socialLink} aria-label="Twitter">🐦 X / Twitter</a>
          </div>
        </div>

        {/* Links columns */}
        <div className={styles.linksCol}>
          <h4 className={styles.colTitle}>Plataforma</h4>
          <a href="#coaches" className={styles.footerLink}>Buscar Coaches</a>
          <a href="#juegos" className={styles.footerLink}>Juegos</a>
          <a href="#como-funciona" className={styles.footerLink}>¿Cómo Funciona?</a>
          <a href="#" className={styles.footerLink}>Postular como Coach</a>
        </div>

        <div className={styles.linksCol}>
          <h4 className={styles.colTitle}>Legal & Admin</h4>
          <a href="/terminos" className={styles.footerLink}>Términos de Servicio</a>
          <a href="/terminos" className={styles.footerLink}>Política de Privacidad</a>
          <a href="#" className={styles.footerLink}>Libro de Reclamaciones</a>
          <a href="/admin" className={styles.footerLink} style={{ color: "var(--accent-pink)", fontWeight: "700" }}>🔒 Admin Platform</a>
        </div>

        <div className={styles.linksCol}>
          <h4 className={styles.colTitle}>Pagos Aceptados</h4>
          <div className={styles.payGrid}>
            <span className={styles.payBadge}>💜 Yape</span>
            <span className={styles.payBadge}>💚 Plin</span>
            <span className={styles.payBadge}>💳 Visa / MC</span>
            <span className={styles.payBadge}>🏦 BCP · BBVA</span>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className={styles.bottomBar}>
        <div className="container">
          <p className={styles.copyright}>
            © {new Date().getFullYear()} GGCoach Perú. Todos los derechos reservados. Hecho con 💜 en Lima, Perú.
          </p>
        </div>
      </div>
    </footer>
  );
}
