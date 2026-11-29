import { Link, useParams } from "react-router-dom";
import projects from "../../data/projects";
import ModelViewer from "../../components/ModelViewer/ModelViewer";
import styles from "./ProjectDetails.module.css";

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = projects.find(item => item.slug === slug);

  if (!project) {
    return <section className="page-shell"><h1 className="page-title">Projet introuvable</h1><Link className="action-link" to="/projets">Retour aux projets</Link></section>;
  }

  return (
    <article className={`page-shell ${styles.detail}`}>
      <Link className={styles.back} to="/projets">Tous les projets</Link>
      <header className={styles.heading}>
        <div>
          <p className="eyebrow">{[project.illustrative ? "Concept d’architecture" : project.category, project.location].filter(Boolean).join(" · ")}</p>
          <h1 className="page-title">{project.title}</h1>
        </div>
        <p className={styles.description}>{project.description}</p>
      </header>
      <div className={styles.overview}>
        <img className={project.preserveImageRatio ? styles.coverOriginal : styles.cover} src={project.cover} alt={project.title} fetchpriority="high" />
        <dl className={styles.meta}>
          {!project.illustrative && project.year && <div><dt>Année</dt><dd>{project.year}</dd></div>}
          {project.location && <div><dt>Localisation</dt><dd>{project.location}</dd></div>}
          {project.surface && <div><dt>Surface</dt><dd>{project.surface}</dd></div>}
          <div><dt>Typologie</dt><dd>{project.category}</dd></div>
        </dl>
      </div>
      {project.images.length > 0 && (
        <section className={styles.gallery} aria-labelledby="gallery-title">
          <h2 id="gallery-title">En images</h2>
          <div className={project.preserveImageRatio ? `${styles.photos} ${styles.originalPhotos}` : styles.photos}>
            {project.images.map((image, i) => <img key={image} src={image} alt={`${project.title} — vue ${i + 1}`} loading="lazy" />)}
          </div>
        </section>
      )}
      {project.model && (
        <section className={styles.modelSection}>
          <h2>Le projet en volume</h2>
          <ModelViewer modelUrl={project.model} />
        </section>
      )}
      <Link className="action-link" to="/projets">Découvrir les autres projets</Link>
    </article>
  );
}
