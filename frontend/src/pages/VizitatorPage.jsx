import { Link } from "react-router-dom";
import styles from "./VizitatorPage.module.css";

const PIESE = [
  { id: 1, denumire: "Plăcuțe de frână Bosch", categorie: "Frâne", stare: "Nouă", pret: 240, imagine: "/images/placute-frana.jpg" },
  { id: 2, denumire: "Alternator Valeo", categorie: "Electrice", stare: "Recondiționată", pret: 650, imagine: "/images/alternator.jpg" },
  { id: 3, denumire: "Oglindă retrovizoare stânga", categorie: "Caroserie", stare: "Second", pret: 180, imagine: "/images/oglinda.jpeg" },
  { id: 4, denumire: "Filtru de ulei Mann", categorie: "Motor", stare: "Nouă", pret: 45, imagine: "/images/filtru.jpeg" },
];

export default function VizitatorPage() {
  return (
    <section>
      <div className={`panel ${styles.banner}`}>
        <p>
          Ești în modul vizitator: poți vedea doar un preview al catalogului.
          Pentru a adăuga sau edita piese, autentifică-te.
        </p>
        <div className={styles.actions}>
          <Link to="/login" className={styles.primary}>Autentificare</Link>
          <Link to="/register" className={styles.secondary}>Cont nou</Link>
        </div>
      </div>

      <div className={styles.grid} data-testid="visitor-list">
        {PIESE.map((p) => (
          <article key={p.id} className={`panel ${styles.card}`}>
            <img src={p.imagine} alt={p.denumire} />
            <h3>{p.denumire}</h3>
            <p className={styles.meta}>{p.categorie} · {p.stare}</p>
            <p className={styles.pret}>{p.pret} lei</p>
          </article>
        ))}
      </div>
    </section>
  );
}