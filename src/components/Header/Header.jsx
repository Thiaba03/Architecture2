import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import gsap from "gsap";
import styles from "./Header.module.css";

const links = [
  { name: "Accueil", path: "/" },
  { name: "Projets", path: "/projets" },
  { name: "Le studio", path: "/studio" },
  { name: "Services", path: "/services" }
];

export default function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 0);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".mobileLink", { y: 25, opacity: 0 }, {
        y: 0, opacity: 1, duration: .6, stagger: .09, ease: "power3.out"
      });
    });
    return () => ctx.revert();
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const overHero = pathname === "/" && !scrolled && !menuOpen;

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ""} ${overHero ? styles.overHero : ""}`}>
        <div className={styles.inner}>
          <Link to="/" className={styles.logo} onClick={closeMenu}>
            <span className={styles.logoName}>ATELIER.</span>
            <span className={styles.logoSub}>ARCHITECTURE & DESIGN</span>
          </Link>
          <nav className={styles.desktopNav} aria-label="Navigation principale">
            {links.map(link => (
              <NavLink key={link.path} to={link.path}
                className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ""}`}>
                {link.name}
              </NavLink>
            ))}
          </nav>
          <Link to="/contact" className={styles.contactButton}>
            Parlons de votre projet <ArrowUpRight size={16} />
          </Link>
          <button className={styles.menuButton} onClick={() => setMenuOpen(v => !v)}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={menuOpen}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.menuOpen : ""}`}
        aria-hidden={!menuOpen}>
        <nav className={styles.mobileNav} aria-label="Navigation mobile">
          {links.map(link => (
            <NavLink key={link.path} to={link.path} onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
              className={({ isActive }) => `mobileLink ${styles.mobileLink} ${isActive ? styles.active : ""}`}>
              {link.name}
            </NavLink>
          ))}
          <Link to="/contact" onClick={closeMenu} tabIndex={menuOpen ? 0 : -1}
            className={`mobileLink ${styles.mobileContact}`}>
            Parlons de votre projet <ArrowUpRight />
          </Link>
        </nav>
        <span className={styles.menuCaption}>CRÉER DES ESPACES QUI ONT DU SENS.</span>
      </div>
    </>
  );
}