import { Compass, Layers3, PencilRuler } from "lucide-react";
import styles from "./Process.module.css";

const steps = [
  { icon: Compass, title: "Écouter", text: "Comprendre les usages, les envies et les particularités du lieu." },
  { icon: PencilRuler, title: "Concevoir", text: "Explorer les volumes, la lumière et les matières pour donner forme au projet." },
  { icon: Layers3, title: "Coordonner", text: "Préciser les choix et accompagner le projet jusqu’à sa réalisation." },
];

export default function Process() {
  return (
    <section className={styles.section} aria-labelledby="approche-title">
      <h2 id="approche-title" className="editorial-title">Du premier croquis au lieu de vie.</h2>
      <ol className={styles.list}>
        {steps.map(({ icon: Icon, title, text }) => (
          <li key={title}>
            <span className={styles.icon}><Icon size={30} strokeWidth={1.5} aria-hidden="true" /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
