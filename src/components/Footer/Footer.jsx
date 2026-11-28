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
        <Link to="/" className={styles.brand}>ATELIER.<span>ARCHITECTURE & DESIGN</span></Link>
        <nav className={styles.footerLinks} aria-label="Pied de page">
          <Link to="/projets">Projets</Link><Link to="/studio">Studio</Link>
          <Link to="/services">Services</Link><Link to="/contact">Contact</Link>
        </nav>
        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram" className={styles.social}>
          <Instagram size={18} />
        </a>
        <p className={styles.copyright}>© {new Date().getFullYear()} ATELIER</p>
      </div>
    </footer>
  );
}
