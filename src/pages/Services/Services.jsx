import { Link } from "react-router-dom";
import Process from "../../components/Process/Process";
import styles from "./Services.module.css";

const services = [
  ["Architecture résidentielle", "Conception de maisons et de lieux de vie pensés autour de leurs habitants."],
  ["Architecture commerciale", "Création d’espaces professionnels cohérents avec votre activité et votre identité."],
  ["Aménagement intérieur", "Travail des volumes, des matières, de la lumière et du mobilier."],
  ["Rénovation", "Révéler le potentiel d’un lieu existant et lui donner une nouvelle vie."],
  ["Visualisation 3D", "Donner forme aux intentions architecturales grâce à des rendus et maquettes 3D."],
];

export default function Services() {
  return (
    <section className={`page-shell ${styles.services}`}>
      <header className={styles.heading}>
        <span className="eyebrow">Services</span>
        <h1 className="page-title">Des idées aux <em>espaces vécus.</em></h1>
      </header>
      <div className={styles.list}>
        {services.map(([title, description]) => (
          <details key={title} className={styles.item}>
            <summary>{title}</summary>
            <p>{description}</p>
          </details>
        ))}
        <div className={styles.contact}>
          <h2>Un projet en tête ?</h2>
          <Link to="/contact" className="action-link">Parlons-en</Link>
        </div>
      </div>
      <div className={styles.process}><Process /></div>
    </section>
  );
}
