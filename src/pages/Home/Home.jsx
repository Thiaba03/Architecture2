import { Link } from "react-router-dom";
import Process from "../../components/Process/Process";
import projects from "../../data/projects";
import styles from "./Home.module.css";

const imageBase = `${import.meta.env.BASE_URL}images/`;
const studioCard = {
  title: "Le studio",
  category: "Savoir-faire",
  description: "De la maquette aux matériaux, découvrez comment nous travaillons.",
  href: "/studio",
  cover: imageBase + "atelier-maquette.webp",
};
const projectCards = projects.filter(project => !project.illustrative).map(project => ({
  ...project,
  href: `/projet/${project.slug}`,
}));
const portfolioCards = [...projectCards.slice(0, 1), studioCard, ...projectCards.slice(1)];
const highlightedProject = projects.find(project => project.slug === "villa-horizon");

export default function Home() {
  return (
    <div className={styles.home}>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.heroImageWrapper}>
          <img
            className={styles.heroImage}
            src={`${import.meta.env.BASE_URL}images/atelier-aube.webp`}
            alt="Villa en pierre et verre sur un coteau dans la brume du matin"
            fetchpriority="high"
          />
        </div>
        <div className={styles.heroLayout}>
          <div className={styles.heroContent}>
            <p className={styles.heroLabel}>Studio d’architecture & design</p>
            <h1 id="home-title" className={styles.heroTitle}>L’espace devient émotion.</h1>
            <p className={styles.heroDescription}>Nous imaginons des espaces singuliers, façonnés par la lumière et la matière.</p>
            <div className={styles.heroActions}>
              <Link to="/projets" className={styles.heroButton}>Découvrir nos projets</Link>
              <Link to="/studio" className={styles.heroSecondary}>Le studio</Link>
            </div>
          </div>
          {highlightedProject && (
            <Link to={`/projet/${highlightedProject.slug}`} className={styles.highlight}>
              <img src={highlightedProject.cover} alt="" />
              <div className={styles.highlightText}>
                <p>{highlightedProject.location}</p>
                <h2>{highlightedProject.title}</h2>
                <span>Voir le projet</span>
              </div>
            </Link>
          )}
        </div>
      </section>

      <div className={styles.content}>
        <section className={styles.editorial} aria-labelledby="site-visit-title">
          <h2 id="site-visit-title">Tout commence par le lieu.</h2>
          <p>Nous observons comment la lumière traverse le lieu, comment on y circule et ce qui mérite d’être conservé. Ces premières observations guident le dessin.</p>
        </section>

        <section className={styles.landscape} aria-labelledby="vision-title">
          <img src={imageBase + "atelier-soir.webp"} alt="" loading="lazy" />
          <div className={styles.vision}>
            <h2 id="vision-title">Chaque lieu a sa lumière.</h2>
            <p>Une maison, un lieu de travail, un bâtiment à réinventer. Nous partons du site et de ses usages pour trouver le bon équilibre entre lumière, matière et espace.</p>
            <div className={styles.visionLinks}>
              <Link to="/studio">Notre démarche</Link>
              <Link to="/services">Nos services</Link>
            </div>
          </div>
        </section>

        <section className={styles.portfolio} aria-labelledby="work-title">
          <div className={styles.sectionHeading}>
            <h2 id="work-title">Des projets qui prennent forme.</h2>
            <p>Découvrez nos réalisations et l’atelier qui les dessine.</p>
          </div>
          <div className={styles.portfolioGrid}>
            {portfolioCards.map(card => (
              <Link key={card.href} to={card.href} className={styles.portfolioCard}>
                <img src={card.cover} alt="" loading="lazy" />
                <div className={styles.portfolioCaption}>
                  <p className={styles.category}>{card.category}</p>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className={styles.workAction}><Link to="/projets" className="action-link">Tous les projets</Link></div>
        </section>

        <div className={styles.method}>
          <section className={styles.editorial} aria-labelledby="design-choices-title">
            <h2 id="design-choices-title">Se projeter, étape par étape.</h2>
            <p>Des premiers croquis aux choix de matériaux, nous avançons avec vous. Les plans et les maquettes permettent de comparer les options avant les travaux.</p>
          </section>
          <Process />
        </div>

        <section className={`${styles.landscape} ${styles.contact}`} aria-labelledby="contact-title">
          <img src={imageBase + "atelier-paysage.webp"} alt="" loading="lazy" />
          <div className={styles.contactContent}>
            <h2 id="contact-title">Votre projet commence par une conversation.</h2>
            <p>Racontez-nous le lieu et ce que vous aimeriez en faire.</p>
            <Link to="/contact" className={styles.heroButton}>Parlons de votre projet</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
