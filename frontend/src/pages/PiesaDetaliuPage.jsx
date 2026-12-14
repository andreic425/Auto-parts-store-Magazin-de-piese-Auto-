import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import PiesaForm from "../components/PiesaForm.jsx";
import { useAuth } from "../auth/AuthContext.jsx";
import { deletePiesa, fetchCategorii, fetchPiesa, updatePiesa } from "../api.js";
import { ETICHETE_STARE, getImagineCategorie } from "../constants.js";
import { formatPret } from "../format.js";
import styles from "./PiesaDetaliuPage.module.css";

export default function PiesaDetaliuPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [piesa, setPiesa] = useState(null);
  const [categorii, setCategorii] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editare, setEditare] = useState(false);

  useEffect(() => {
    let ignore = false;

    Promise.all([fetchPiesa(id), fetchCategorii()])
      .then(([datePiesa, dateCategorii]) => {
        if (!ignore) {
          setPiesa(datePiesa);
          setCategorii(dateCategorii);
          setError(null);
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  async function handleSave(modificari) {
    const actualizata = await updatePiesa(piesa.id, modificari);
    setPiesa(actualizata);
    setEditare(false);
  }

  async function handleDelete() {
    if (!window.confirm(`Ștergi "${piesa.denumire}"?`)) return;
    try {
      await deletePiesa(piesa.id);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return (
      <p className="info" data-testid="loading">
        Se încarcă...
      </p>
    );
  }

  if (error && !piesa) {
    return (
      <section className="panel">
        <p className="error" data-testid="error">
          Piesa nu a putut fi încărcată: {error}
        </p>
        <Link to="/">Înapoi la listă</Link>
      </section>
    );
  }

  if (!piesa) {
    return (
      <section className="panel">
        <p className="info">Piesa nu a fost găsită.</p>
        <Link to="/">Înapoi la listă</Link>
      </section>
    );
  }

  const imagineSrc = piesa.imagine || getImagineCategorie(piesa.categorie_nume);

  return (
    <section className={`panel ${styles.detail}`} data-testid="detail">
      <Link to="/" className={styles.back}>
        Înapoi la listă
      </Link>

      {editare && user ? (
        <>
          <h2>Editează piesă</h2>
          <PiesaForm
            categorii={categorii}
            initial={piesa}
            onSubmit={handleSave}
            submitLabel="Salvează"
            resetDupaSalvare={false}
            arataStatus
          />
          <button
            type="button"
            className={styles.cancel}
            onClick={() => setEditare(false)}
          >
            Renunță
          </button>
        </>
      ) : (
        <>
          {imagineSrc && (
            <img
              className={styles.img}
              src={imagineSrc}
              alt={piesa.denumire}
            />
          )}

          <h2
            className={piesa.disponibila ? undefined : styles.done}
            data-testid="detail-title"
          >
            {piesa.denumire}
          </h2>

          <dl className={styles.fields}>
            <dt>Stare</dt>
            <dd>
              <span className={`badge badge-${piesa.stare}`}>
                {ETICHETE_STARE[piesa.stare]}
              </span>
            </dd>
            <dt>Categorie</dt>
            <dd>{piesa.categorie_nume ?? "Fără categorie"}</dd>
            <dt>Preț</dt>
            <dd>{formatPret(piesa.pret)}</dd>
            <dt>Stoc</dt>
            <dd>{piesa.stoc ?? 0}</dd>
            <dt>Status</dt>
            <dd>{piesa.disponibila ? "Disponibilă" : "Indisponibilă"}</dd>
            <dt>Descriere</dt>
            <dd>{piesa.descriere}</dd>
            <dt>ID</dt>
            <dd>{piesa.id}</dd>
          </dl>

          {error && (
            <p className="error" data-testid="error">
              {error}
            </p>
          )}

          {user && (
            <div className={styles.actions}>
              <button
                type="button"
                className="btn"
                onClick={() => setEditare(true)}
                data-testid="detail-edit"
              >
                Editează
              </button>
              <button
                type="button"
                className="btn-danger"
                onClick={handleDelete}
                data-testid="detail-delete"
              >
                Șterge
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}