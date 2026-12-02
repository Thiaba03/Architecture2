import { useEffect, useRef, useState } from "react";
import styles from "./Opening.module.css";

export default function Opening() {
  const dialogRef = useRef(null);
  const [playing, setPlaying] = useState(() =>
    typeof window !== "undefined" &&
    typeof window.HTMLDialogElement?.prototype.showModal === "function" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    if (!playing) return;
    const dialog = dialogRef.current;
    dialog.showModal();
    const timer = window.setTimeout(() => setPlaying(false), 3000);

    return () => {
      window.clearTimeout(timer);
      dialog.close();
    };
  }, [playing]);

  if (!playing) return null;

  return (
    <dialog
      ref={dialogRef}
      className={styles.screen}
      aria-label="Ouverture d’ADA Architecture"
      data-lenis-prevent
      onCancel={event => {
        event.preventDefault();
        setPlaying(false);
      }}
      onAnimationEnd={event => {
        if (event.target === event.currentTarget) setPlaying(false);
      }}
    >
      <div className={styles.light} aria-hidden="true" />
      <img
        className={styles.logo}
        src={`${import.meta.env.BASE_URL}images/ada-architecture.png`}
        alt="ADA Architecture"
      />
      <button className={styles.skip} type="button" onClick={() => setPlaying(false)}>
        Passer l’intro
      </button>
    </dialog>
  );
}
