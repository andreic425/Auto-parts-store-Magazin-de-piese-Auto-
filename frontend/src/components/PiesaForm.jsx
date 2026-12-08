import { useState } from "react";
import {
  IMAGINE_IMPLICITA,
  IMAGINI_CATEGORIE,
  STARI,
  getImagineCategorie,
} from "../constants.js";
import styles from "./PiesaForm.module.css";

const DENUMIRE_MAX = 100;
const DESCRIERE_MAX = 500;
const PRET_IMPLICIT = "100";
const STOC_IMPLICIT = "10";

const GOL = {
  denumire: "",
  stare: "noua",
  descriere: "",
  imagine: IMAGINE_IMPLICITA,
  pret: Number(PRET_IMPLICIT),
  stoc: Number(STOC_IMPLICIT),
  categorie_id: null,
  disponibila: true,
};

const IMAGINI_DEFAULT = new Set([
  IMAGINE_IMPLICITA,
  ...Object.values(IMAGINI_CATEGORIE),
]);

export default function PiesaForm({
  categorii = [],
  initial = GOL,
  onSubmit,
  submitLabel = "Adaugă piesa",
  resetDupaSalvare = true,
  arataStatus = false,
}) {
  const [denumire, setDenumire] = useState(initial.denumire ?? "");
  const [stare, setStare] = useState(initial.stare ?? "noua");
  const [descriere, setDescriere] = useState(initial.descriere ?? "");
  const [pret, setPret] = useState(String(initial.pret ?? PRET_IMPLICIT));
  const [stoc, setStoc] = useState(String(initial.stoc ?? STOC_IMPLICIT));
  const [categorieId, setCategorieId] = useState(initial.categorie_id ?? null);
  const [disponibila, setDisponibila] = useState(
    initial.disponibila !== undefined ? Boolean(initial.disponibila) : true
  );
  const [eroare, setEroare] = useState("");
  const [trimite, setTrimite] = useState(false);

  function valideaza() {
    const d = denumire.trim();
    if (d === "") return "Denumirea este obligatorie.";
    if (d.length > DENUMIRE_MAX) {
      return `Denumirea are maximum ${DENUMIRE_MAX} de caractere.`;
    }
    if (descriere.trim().length > DESCRIERE_MAX) {
      return `Descrierea are maximum ${DESCRIERE_MAX} de caractere.`;
    }
    const p = Number(pret);
    if (pret.trim() === "" || Number.isNaN(p) || p < 0) {
      return "Prețul trebuie să fie un număr mai mare sau egal cu 0.";
    }
    const s = Number(stoc);
    if (stoc.trim() === "" || !Number.isInteger(s) || s < 0) {
      return "Stocul trebuie să fie un număr întreg, cel puțin 0.";
    }
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const mesaj = valideaza();
    if (mesaj) {
      setEroare(mesaj);
      return;
    }

    setEroare("");
    setTrimite(true);
    try {
      const stocNum = Number(stoc);
      const categorieSelectata = categorii.find((c) => c.id === categorieId);
      const imagineNoua =
        !initial.imagine || IMAGINI_DEFAULT.has(initial.imagine)
          ? getImagineCategorie(categorieSelectata?.nume)
          : initial.imagine;

      await onSubmit({
        denumire: denumire.trim(),
        stare,
        descriere: descriere.trim(),
        imagine: imagineNoua,
        pret: Number(pret),
        stoc: stocNum,
        categorie_id: categorieId,
        disponibila: arataStatus ? disponibila : stocNum > 0,
      });
      if (resetDupaSalvare) {
        setDenumire(GOL.denumire);
        setStare(GOL.stare);
        setDescriere(GOL.descriere);
        setPret(PRET_IMPLICIT);
        setStoc(STOC_IMPLICIT);
        setCategorieId(GOL.categorie_id);
        setDisponibila(GOL.disponibila);
      }
    } catch (err) {
      setEroare(err.message);
    } finally {
      setTrimite(false);
    }
  }

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
      noValidate
      data-testid="form"
    >
      <label>
        Denumire
        <input
          type="text"
          value={denumire}
          onChange={(e) => setDenumire(e.target.value)}
          placeholder="Ex: Disc de frână Brembo"
          maxLength={DENUMIRE_MAX}
          aria-invalid={Boolean(eroare)}
          data-testid="form-title"
        />
      </label>

      <label>
        Stare
        <select
          value={stare}
          onChange={(e) => setStare(e.target.value)}
          data-testid="form-stare"
        >
          {STARI.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </label>

      <label>
        Categorie
        <select
          value={categorieId ?? ""}
          onChange={(e) =>
            setCategorieId(e.target.value === "" ? null : Number(e.target.value))
          }
          data-testid="form-categorie_id"
        >
          <option value="">Fără categorie</option>
          {categorii.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nume}
            </option>
          ))}
        </select>
      </label>

      <label>
        Preț (RON)
        <input
          type="number"
          min="0"
          step="0.01"
          value={pret}
          onChange={(e) => setPret(e.target.value)}
          data-testid="form-pret"
        />
      </label>

      <label>
        Stoc (bucăți)
        <input
          type="number"
          min="0"
          step="1"
          value={stoc}
          onChange={(e) => setStoc(e.target.value)}
          data-testid="form-stoc"
        />
      </label>

      <label>
        Descriere
        <textarea
          rows={4}
          value={descriere}
          onChange={(e) => setDescriere(e.target.value)}
          placeholder="Compatibilitate, detalii, stare..."
          data-testid="form-descriere"
        />
      </label>

      {arataStatus && (
        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={disponibila}
            onChange={(e) => setDisponibila(e.target.checked)}
            data-testid="form-gata"
          />
          Disponibilă
        </label>
      )}

      {eroare && (
        <p className="error" data-testid="form-error">
          {eroare}
        </p>
      )}

      <button
        type="submit"
        className={styles.submit}
        disabled={trimite}
        data-testid="form-submit"
      >
        {trimite ? "Se salvează..." : submitLabel}
      </button>
    </form>
  );
}