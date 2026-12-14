import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PiesaList from "../components/PiesaList.jsx";
import PiesaForm from "../components/PiesaForm.jsx";
import ComandaForm from "../components/ComandaForm.jsx";
import Factura from "../components/Factura.jsx";
import { useAuth } from "../auth/AuthContext.jsx";
import {
  createFactura,
  createPiesa,
  deletePiesa,
  fetchCategorii,
  fetchPiese,
  updatePiesa,
} from "../api.js";
import styles from "./PiesePage.module.css";

export default function PiesePage() {
  const { user } = useAuth();
  const readOnly = !user;

  const [piese, setPiese] = useState([]);
  const [categorii, setCategorii] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [comanda, setComanda] = useState(null);
  const [factura, setFactura] = useState(null);
  const [ocupat, setOcupat] = useState(false);

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        const [datePiese, dateCategorii] = await Promise.all([
          fetchPiese(),
          fetchCategorii(),
        ]);
        if (!ignore) {
          setPiese(datePiese);
          setCategorii(dateCategorii);
        }
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();

    return () => {
      ignore = true;
    };
  }, []);

  async function handleAdd(piesa) {
    const creata = await createPiesa(piesa);
    setPiese((prev) => [creata, ...prev]);
  }

  async function handleToggleDisponibila(id) {
    const piesa = piese.find((p) => p.id === id);
    try {
      const actualizata = await updatePiesa(id, {
        disponibila: !piesa.disponibila,
      });
      setPiese((prev) => prev.map((p) => (p.id === id ? actualizata : p)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deletePiesa(id);
      setPiese((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  function handleBuy(piesa) {
    const stoc = piesa.stoc ?? 0;
    if (stoc <= 0 || !(Number(piesa.pret) > 0)) return;
    setComanda(piesa);
  }

  // Factura se creează pe server (tranzacție: stoc + factură + linii);
  // prețul și stocul se citesc din baza de date, nu din browser.
  async function handleConfirma(client) {
    if (ocupat || !comanda) return;

    setOcupat(true);
    try {
      const f = await createFactura([{ piesa_id: comanda.id, cantitate: 1 }]);
      const linie = f.linii[0];
      setPiese(await fetchPiese());
      setFactura({
        numar: f.numar_factura,
        data: new Date(f.data_emiterii).toLocaleString("ro-RO"),
        denumire: linie.denumire_produs,
        cantitate: linie.cantitate,
        pret: linie.pret_unitar,
        client,
      });
      setComanda(null);
    } finally {
      setOcupat(false);
    }
  }

  const disponibile = piese.filter((p) => p.disponibila).length;

  return (
    <>
      <div className={styles.grid}>
        {readOnly ? (
          <section className="panel">
            <h2>Mod vizitator</h2>
            <p className="info">
              Poți doar să vezi piesele. Pentru a adăuga, edita sau cumpăra,
              autentifică-te.
            </p>
            <p>
              <Link to="/login">Autentificare</Link> ·{" "}
              <Link to="/register">Cont nou</Link>
            </p>
          </section>
        ) : (
          <section className="panel">
            <h2>Adaugă piesă</h2>
            <PiesaForm categorii={categorii} onSubmit={handleAdd} />
          </section>
        )}

        <section className="panel">
          <h2>Piesele noastre</h2>
          <p className={styles.summary}>
            {piese.length} piese în total, dintre care {disponibile} disponibile
          </p>

          {loading && (
            <p className="info" data-testid="loading">
              Se încarcă piesele...
            </p>
          )}

          {error && (
            <p className="error" data-testid="error">
              Nu am putut încărca datele: {error}
            </p>
          )}

          {!loading && (
            <PiesaList
              piese={piese}
              readOnly={readOnly}
              onToggle={handleToggleDisponibila}
              onDelete={handleDelete}
              onBuy={handleBuy}
            />
          )}
        </section>
      </div>

      {comanda && (
        <ComandaForm
          piesa={comanda}
          onConfirm={handleConfirma}
          onCancel={() => setComanda(null)}
        />
      )}

      {factura && (
        <Factura factura={factura} onClose={() => setFactura(null)} />
      )}
    </>
  );
}