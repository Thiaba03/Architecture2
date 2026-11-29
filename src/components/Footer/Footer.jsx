import { Link, useLocation } from "react-router-dom";
import { Instagram } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
  const { pathname } = useLocation();

  return (
    <footer className={styles.footer}>
      {pathname !== "/contact" && pathname !== "/" && (
        <div className={styles.top}>
          <h2>Un lieu à <em>imaginer ?</em></h2>
          <Link to="/contact" className={styles.contactLink}>Démarrer un projet</Link>
        </div>
      )}
      <div className={styles.bottom}>
        <Link to="/" className={styles.brand}><img src={`${import.meta.env.BASE_URL}images/ada-architecture.png`} width={432} height={412} alt="ADA Architecture — Accueil" loading="lazy" /></Link>
        <nav className={styles.footerLinks} aria-label="Pied de page">
          <Link to="/projets">Projets</Link><Link to="/studio">Studio</Link>
          <Link to="/services">Services</Link><Link to="/contact">Contact</Link>
        </nav>
        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram" className={styles.social}>
          <Instagram size={18} />
        </a>
        <p className={styles.copyright}>© {new Date().getFullYear()} ADA Architecture</p>
      </div>
    </footer>
  );
}
