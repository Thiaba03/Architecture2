import { useState } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import styles from "./Contact.module.css";

const projectTypes = ["Maison individuelle", "Rénovation", "Aménagement intérieur", "Projet commercial", "Autre"];
const questions = [
  ["Que préparer pour un premier échange ?", "Indiquez le lieu, le type de projet, un délai ou un budget indicatif si vous en avez, et ce qui compte le plus pour vous."],
  ["Peut-on vous solliciter pour une rénovation ?", "Oui. Le studio travaille sur les bâtiments existants, les aménagements intérieurs et les nouvelles constructions."],
  ["Où voir des exemples de projets ?", <>La <Link to="/projets">galerie des projets</Link> présente des maisons, des lieux de travail et des concepts d’architecture.</>],
];

function ProjectForm() {
  const [submitted, setSubmitted] = useState("");

  function submit(event) {
    event.preventDefault();
    const name = new FormData(event.currentTarget).get("name").trim();
    setSubmitted(name || "Visiteur");
  }

  if (submitted) {
    return (
      <div className={styles.formPanel}>
        <p role="status">Merci {submitted}. Votre saisie a été validée dans l’aperçu. Aucun message n’a été envoyé.</p>
        <button className={styles.secondaryButton} type="button" onClick={() => setSubmitted("")}>Nouvelle demande</button>
      </div>
    );
  }

  return (
    <form className={styles.formPanel} onSubmit={submit}>
      <h2>Votre demande</h2>
      <div className={styles.fields}>
        <label>Nom et prénom<input name="name" autoComplete="name" placeholder="Votre nom" maxLength={100} required /></label>
        <label>E-mail<input type="email" name="email" autoComplete="email" placeholder="vous@exemple.fr" required /></label>
        <label>Téléphone (facultatif)<input type="tel" name="phone" autoComplete="tel" placeholder="Votre numéro" /></label>
        <label>Type de projet<select name="type" defaultValue="" required>
          <option value="" disabled>Sélectionner</option>
          {projectTypes.map(type => <option key={type}>{type}</option>)}
        </select></label>
        <label className={styles.full}>Budget indicatif (facultatif)<input name="budget" placeholder="Ex. 100 000 €" /></label>
        <label className={styles.full}>Votre message<textarea name="message" rows={5} placeholder="Expliquez-nous ce que vous imaginez…" maxLength={4000} required /></label>
      </div>
      <button className={styles.primaryButton} type="submit">Valider ma demande</button>
      <p className={styles.note}>Formulaire de démonstration. Les messages ne sont pas envoyés.</p>
    </form>
  );
}

const reviewKey = "atelier-local-review";

function readReview() {
  if (typeof window === "undefined") return null;
  try {
    const stored = JSON.parse(window.localStorage.getItem(reviewKey));
    if (stored && typeof stored.name === "string" && typeof stored.comment === "string" && Number.isInteger(stored.score) && stored.score >= 1 && stored.score <= 5) {
      return stored;
    }
  } catch {
    // The preview also works when local storage is unavailable.
  }
  return null;
}

function ReviewSection() {
  const [review, setReview] = useState(readReview);

  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const comment = data.get("comment").trim();
    if (!comment) {
      form.elements.comment.setCustomValidity("Écrivez quelques mots sur votre expérience.");
      form.elements.comment.reportValidity();
      return;
    }

    const next = { name: data.get("name").trim(), score: Number(data.get("score")), comment };
    try {
      window.localStorage.setItem(reviewKey, JSON.stringify(next));
    } catch {
      // The review can still be previewed until the page is refreshed.
    }
    setReview(next);
  }

  function clear() {
    try {
      window.localStorage.removeItem(reviewKey);
    } catch {
      // Clear the preview even when local storage is unavailable.
    }
    setReview(null);
  }

  return (
    <section className={styles.reviews} aria-labelledby="avis-title">
      <div className={styles.reviewIntro}>
        <h2 id="avis-title">Avis clients</h2>
        <p>Vous avez travaillé avec ATELIER ? Partagez votre expérience du projet.</p>
        <div className={styles.reviewCard} aria-live="polite">
          {review ? (
            <>
              <p className={styles.reviewLabel}>Votre aperçu privé</p>
              <p><strong>{review.name || "Anonyme"}</strong> <span className={styles.rating}>{review.score} / 5</span></p>
              <p className={styles.reviewComment}>{review.comment}</p>
            </>
          ) : <p>Aucun avis publié pour le moment.</p>}
        </div>
        {review && <button className={styles.secondaryButton} type="button" onClick={clear}>Effacer mon aperçu</button>}
      </div>
      <form key={review ? "saved" : "empty"} className={styles.formPanel} onSubmit={submit}>
        <h3>Donner mon avis</h3>
        <div className={styles.fields}>
          <label>Nom ou initiales (facultatif)<input name="name" maxLength={50} defaultValue={review?.name ?? ""} /></label>
          <label>Note<select name="score" defaultValue={review?.score ?? ""} required>
            <option value="" disabled>Choisir</option>
            {[5, 4, 3, 2, 1].map(score => <option key={score} value={score}>{score} sur 5</option>)}
          </select></label>
          <label className={styles.full}>Votre avis<textarea name="comment" rows={4} maxLength={800} required defaultValue={review?.comment ?? ""} onChange={event => event.currentTarget.setCustomValidity("")} /></label>
        </div>
        <button className={styles.primaryButton} type="submit">Prévisualiser mon avis</button>
        <p className={styles.note}>L’aperçu reste dans ce navigateur. Il n’est ni envoyé ni publié.</p>
      </form>
    </section>
  );
}

export default function Contact() {
  return (
    <div className={`page-shell ${styles.contact}`}>
      <div className={styles.inner}>
        <section className={styles.layout} aria-labelledby="contact-title">
          <header className={styles.heading}>
            <div>
              <span className={styles.tag}><MessageCircle size={16} aria-hidden="true" /> Contact</span>
              <h1 id="contact-title" className="page-title">Parlons de votre projet.</h1>
              <p>Racontez-nous ce que vous imaginez et où en est votre projet.</p>
            </div>
            <div className={styles.details}>
              <span className={styles.icon}><Mail size={20} aria-hidden="true" /></span>
              <div><strong>E-mail de démonstration</strong><p>bonjour@atelier.example</p></div>
            </div>
          </header>
          <ProjectForm />
        </section>

        <img className={styles.panorama} src={`${import.meta.env.BASE_URL}images/atelier-contact.webp`} alt="Villa contemporaine en pierre claire avec un bassin devant la terrasse" loading="lazy" />

        <section className={styles.faq} aria-labelledby="faq-title">
          <div><h2 id="faq-title">Questions fréquentes</h2><p>Avant de prendre contact avec le studio.</p></div>
          <div className={styles.questions}>
            {questions.map(([question, answer]) => (
              <details key={question}><summary>{question}</summary><p>{answer}</p></details>
            ))}
          </div>
        </section>

        <ReviewSection />
      </div>
    </div>
  );
}
