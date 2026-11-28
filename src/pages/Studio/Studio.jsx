import { useState } from "react";
import { DraftingCompass, House, Layers3 } from "lucide-react";
import { Link } from "react-router-dom";
import projects from "../../data/projects";
import styles from "./Studio.module.css";

const imageBase = `${import.meta.env.BASE_URL}images/`;
const residential = projects.filter(project => project.category === "Résidentiel").slice(0, 3);
const workspaces = projects.filter(project => project.category === "Commercial");
const expertise = [
  [House, "Architecture résidentielle"],
  [Layers3, "Aménagement intérieur"],
  [DraftingCompass, "Rénovation"],
];
const principles = [
  ["Le lieu", "Observer l’orientation, le relief et le voisinage avant de tracer les premières lignes."],
  ["La lumière", "Placer les ouvertures pour que les espaces changent avec les heures."],
  ["La matière", "Choisir des matériaux pour leur texture et la façon dont ils vieillissent."],
  ["Les usages", "Partir des gestes du quotidien pour dessiner des lieux qui peuvent évoluer."],
];

function ProjectSelection({ entries, label, mirrored = false }) {
  const [selected, setSelected] = useState(entries[0]);
  if (!selected) return null;

  return (
    <div className={`${styles.showcase} ${mirrored ? styles.mirrored : ""}`}>
      <div className={styles.thumbnails} role="group" aria-label={label}>
        {entries.map(project => (
          <button
            key={project.id}
            type="button"
            aria-label={`Afficher ${project.title}`}
            aria-pressed={project.id === selected.id}
            onClick={() => setSelected(project)}
          >
            <img src={project.cover} alt="" loading="lazy" />
          </button>
        ))}
      </div>
      <Link className={styles.project} to={`/projet/${selected.slug}`}>
        <img src={selected.cover} alt="" loading="lazy" />
        <div className={styles.projectCaption}>
          <h3>{selected.title}</h3>
          <p>{selected.illustrative ? "Concept" : selected.location}</p>
        </div>
      </Link>
    </div>
  );
}

export default function Studio() {
  return (
    <article className={styles.studio}>
      <header className={styles.heading}>
        <div className={styles.hero}>
          <img src={imageBase + "atelier-facade.webp"} alt="Façade contemporaine aux lames de béton blanc et aux reflets bleus" fetchpriority="high" />
          <div className={styles.heroText}>
            <p>À propos d’ATELIER</p>
            <h1>Un studio à l’échelle de la vie.</h1>
          </div>
        </div>
        <div className={styles.contact}>
          <p>Un lieu à imaginer ?</p>
          <Link to="/contact">Parlons de votre projet</Link>
        </div>
      </header>

      <div className={styles.content}>
        <section className={styles.intro} aria-labelledby="studio-intro">
          <div className={styles.introText}>
            <h2 id="studio-intro">Concevoir à partir du lieu.</h2>
            <p>Nous concevons des espaces où la lumière, les matières et les usages se répondent. Pour chaque projet, nous commençons par observer le site et écouter celles et ceux qui vont l’habiter.</p>
          </div>
          <div className={styles.expertise}>
            <h3>Nos spécialités</h3>
            <ul>
              {expertise.map(([Icon, title]) => (
                <li key={title}><Icon size={21} strokeWidth={1.55} aria-hidden="true" /><span>{title}</span></li>
              ))}
            </ul>
            <Link to="/services" className={styles.textLink}>Nos services</Link>
          </div>
          <ProjectSelection entries={residential} label="Choisir un projet résidentiel" />
        </section>

        <section className={styles.principles} aria-labelledby="studio-principles">
          <h2 id="studio-principles">Ce qui guide nos choix.</h2>
          <div className={styles.principlesGrid}>
            {principles.map(([title, text]) => (
              <div key={title} className={styles.principle}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.feature} aria-labelledby="studio-workspaces">
          <ProjectSelection entries={workspaces} label="Choisir un espace de travail" mirrored />
          <div>
            <h2 id="studio-workspaces">Des espaces qui s’adaptent aux usages.</h2>
            <p>Dans les lieux de travail, nous dessinons à partir des activités, des circulations et de la manière dont les gens se retrouvent.</p>
            <Link to="/projets" className={styles.textLink}>Voir les réalisations</Link>
          </div>
        </section>

        <section className={`${styles.feature} ${styles.method}`} aria-labelledby="studio-method">
          <div>
            <h2 id="studio-method">Du premier croquis à la matière.</h2>
            <p>Le dessin, les maquettes et les échantillons nous aident à rendre chaque choix d’espace ou de matériau concret.</p>
          </div>
          <img src={imageBase + "atelier-maquette.webp"} alt="Maquette d’architecture sur une table de travail dans un atelier en pierre" loading="lazy" />
        </section>
      </div>
    </article>
  );
}
