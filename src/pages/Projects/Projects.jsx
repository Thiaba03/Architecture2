import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import ProjectCards from "../../components/ProjectCards/ProjectCards";
import projects from "../../data/projects";
import styles from "./Projects.module.css";

const categories = ["Tous", ...new Set(projects.map(project => project.category))];
const feature = projects.find(project => project.slug === "villa-contemporaine");

export default function Projects() {
  const galleryRef = useRef(null);
  const [filter, setFilter] = useState("Tous");
  const visible = filter === "Tous" ? projects : projects.filter(project => project.category === filter);

  function showGallery() {
    const gallery = galleryRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gallery.focus({ preventScroll: true });
    gallery.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }

  return (
    <div className={`page-shell ${styles.page}`}>
      <header className={styles.hero}>
        <div className={styles.introduction}>
          <h1 className="page-title">Les projets <em>de l’atelier.</em></h1>
          <p>Des maisons, des espaces de travail et des lieux à transformer. Découvrez comment chaque projet prend forme.</p>
          <button className={styles.galleryButton} type="button" onClick={showGallery}>Découvrir la galerie</button>
        </div>
        {feature && (
          <Link to={`/projet/${feature.slug}`} className={styles.feature} aria-label={`Voir la fiche de ${feature.title}`}>
            <img src={feature.cover} alt="" fetchpriority="high" />
            <div className={styles.featureText}>
              <span>{feature.location || feature.category}</span>
              <strong>{feature.title}</strong>
            </div>
          </Link>
        )}
      </header>

      <section ref={galleryRef} tabIndex={-1} className={styles.gallery} aria-labelledby="projects-gallery-title">
        <div className={styles.heading}>
          <h2 id="projects-gallery-title" className="editorial-title">Explorer les projets</h2>
          <div className={styles.filters} aria-label="Filtrer les projets" role="group">
            {categories.map(category => (
              <button key={category} type="button" onClick={() => setFilter(category)} aria-pressed={filter === category}>
                {category}
              </button>
            ))}
          </div>
        </div>
        <ProjectCards key={filter} projects={visible} />
      </section>
    </div>
  );
}
