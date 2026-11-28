import { useId, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import styles from "./ProjectCards.module.css";

export default function ProjectCards({ projects, heading: Heading = "h3" }) {
  const galleryId = useId();
  const touchStart = useRef(null);
  const [active, setActive] = useState(0);
  const total = projects.length;
  const visible = [...projects.slice(active), ...projects.slice(0, active)].slice(0, 3);

  function move(direction) {
    setActive(index => (index + direction + total) % total);
  }

  function startSwipe(event) {
    const { clientX, clientY } = event.touches[0];
    touchStart.current = { clientX, clientY };
  }

  function finishSwipe(event) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || total < 2) return;

    const { clientX, clientY } = event.changedTouches[0];
    const horizontal = clientX - start.clientX;
    const vertical = clientY - start.clientY;
    if (Math.abs(horizontal) >= 45 && Math.abs(horizontal) > Math.abs(vertical)) {
      move(horizontal < 0 ? 1 : -1);
    }
  }

  return (
    <div className={styles.carousel} aria-label="Galerie de projets" role="region">
      <div className={styles.frame} onTouchStart={startSwipe} onTouchEnd={finishSwipe}>
        <div id={galleryId} className={styles.grid}>
          {visible.map(project => (
            <Link
              key={project.id}
              to={`/projet/${project.slug}`}
              className={styles.card}
              aria-label={`Voir le projet ${project.title}`}
            >
              <img src={project.cover} alt="" />
              <div className={styles.caption}>
                <p className={styles.meta}>
                  {project.illustrative ? "Concept" : project.category} <span aria-hidden="true">·</span> {project.location}
                </p>
                <Heading>{project.title}</Heading>
                <p>{project.description}</p>
              </div>
            </Link>
          ))}
        </div>
        {total > 1 && (
          <>
            <button className={`${styles.arrow} ${styles.previous}`} type="button" aria-label="Projet précédent" aria-controls={galleryId} onClick={() => move(-1)}>
              <ChevronLeft size={21} aria-hidden="true" />
            </button>
            <button className={`${styles.arrow} ${styles.next}`} type="button" aria-label="Projet suivant" aria-controls={galleryId} onClick={() => move(1)}>
              <ChevronRight size={21} aria-hidden="true" />
            </button>
          </>
        )}
      </div>
      {total > 1 && (
        <>
          <div className={styles.pagination} role="group" aria-label="Choisir un projet dans la galerie">
            {projects.map((project, index) => (
              <button
                key={project.id}
                type="button"
                aria-label={`Afficher ${project.title}`}
                aria-controls={galleryId}
                aria-current={index === active ? "true" : undefined}
                onClick={() => setActive(index)}
              >
                <span />
              </button>
            ))}
          </div>
          <p className={styles.status} role="status">{active + 1} sur {total} · {projects[active].title}</p>
        </>
      )}
    </div>
  );
}
