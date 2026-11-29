import { useState } from "react";
import { Link } from "react-router-dom";
import projects from "../../data/projects";
import styles from "./Studio.module.css";

const imageBase = `${import.meta.env.BASE_URL}images/`;
const residential = projects.filter(project => project.category === "Résidentiel").slice(0, 3);
const workspaces = projects.filter(project => project.category === "Commercial" || project.category === "Institutionnel");

const principles = [
  ["Le lieu", "Observer l’orientation, le relief et le voisinage avant de tracer les premières lignes."],
  ["La lumière", "Placer les ouvertures pour que les espaces changent avec les heures."],
  ["La matière", "Choisir des matériaux pour leur texture et la façon dont ils vieillissent."],
  ["Les usages", "Partir des gestes du quotidien pour dessiner des lieux qui peuvent évoluer."],
];

function ProjectSelection({ entries, label, className }) {
  const [selected, setSelected] = useState(entries[0]);
  if (!selected) return null;

  return (
    <div className={`${styles.showcase} ${className}`}>
      <Link className={styles.project} to={`/projet/${selected.slug}`} aria-label={`Voir le projet ${selected.title}`}>
        <img src={selected.cover} alt="" loading="lazy" />
        <span>{selected.title}</span>
      </Link>
      <div className={styles.pagination} role="group" aria-label={label}>
        {entries.map(project => (
          <button
            key={project.id}
            type="button"
            aria-label={`Afficher ${project.title}`}
            aria-pressed={project.id === selected.id}
            onClick={() => setSelected(project)}
          />
        ))}
      </div>
    </div>
  );
}

export default function Studio() {
  return (
    <article className={styles.studio}>
      <div className={styles.sheet}>
        <header className={styles.hero}>
          <img src={imageBase + "atelier-facade.webp"} alt="Façade contemporaine aux lames de béton blanc et aux reflets bleus" fetchpriority="high" />
          <div className={styles.heroText}>
            <p>ADA Architecture</p>
            <h1>Un studio à <em>l’échelle de la vie.</em></h1>
          </div>
        </header>

        <section className={styles.intro} aria-labelledby="studio-intro">
          <div className={styles.introText}>
            <h2 id="studio-intro">Concevoir <em>à partir du lieu.</em></h2>
            <p>Nous concevons des espaces où la lumière, les matières et les usages se répondent. Pour chaque projet, nous commençons par observer le site et écouter celles et ceux qui vont l’habiter.</p>
            <Link to="/contact" className={styles.button}>Contact</Link>
          </div>
          <ProjectSelection className={styles.leftProject} entries={residential} label="Choisir un projet résidentiel" />
          <ProjectSelection className={styles.rightProject} entries={workspaces} label="Choisir un lieu collectif ou de travail" />
        </section>

        <section className={styles.interior} aria-labelledby="studio-interior">
          <img src={imageBase + "villa-contemporaine-cuisine.webp"} alt="Cuisine de la Villa contemporaine avec un îlot en pierre et des finitions en bois" loading="lazy" />
          <div className={styles.interiorText}>
            <h2 id="studio-interior">Des intérieurs <em>pensés pour durer.</em></h2>
            <p>Le dessin, les maquettes et les échantillons nous aident à rendre chaque choix d’espace ou de matériau concret.</p>
            <Link to="/services" className={`${styles.button} ${styles.lightButton}`}>Découvrir nos services</Link>
          </div>
        </section>

        <section className={styles.principles} aria-labelledby="studio-principles">
          <h2 id="studio-principles">Ce qui guide <em>nos choix.</em></h2>
          <dl>
            {principles.map(([title, text]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </article>
  );
}
