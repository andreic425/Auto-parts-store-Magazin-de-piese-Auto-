import { Router } from "express";
import { pool } from "../db.js";
import { parseId, valideazaPiesa } from "../validation.js";

const router = Router();
const DEMO_USER_ID = 1;

const SELECT_PIESA = `
  SELECT p.id, p.denumire, p.disponibila, p.stoc, p.pret, p.stare,
         p.descriere, p.imagine, p.categorie_id,
         c.nume AS categorie_nume, p.created_at
  FROM piese p
  LEFT JOIN categorii c ON c.id = p.categorie_id
`;

function mapPiesa(row) {
  return {
    ...row,
    disponibila: Boolean(row.disponibila),
    pret: Number(row.pret),
  };
}

async function getPiesa(id, userId) {
  const [rows] = await pool.query(
    `${SELECT_PIESA} WHERE p.id = ? AND p.user_id = ?`,
    [id, userId]
  );
  return rows.length ? mapPiesa(rows[0]) : null;
}

async function loadPiesa(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return null;
  }
  const piesa = await getPiesa(id, DEMO_USER_ID);
  if (!piesa) {
    res.status(404).json({ error: "Piesa nu există" });
    return null;
  }
  return piesa;
}

router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    `${SELECT_PIESA} WHERE p.user_id = ? ORDER BY p.created_at DESC, p.id DESC`,
    [DEMO_USER_ID]
  );
  res.json(rows.map(mapPiesa));
});

router.get("/:id", async (req, res) => {
  const piesa = await loadPiesa(req, res);
  if (piesa) res.json(piesa);
});

router.post("/", async (req, res) => {
  const { erori, date } = valideazaPiesa(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  const [result] = await pool.query(
    `INSERT INTO piese
      (user_id, categorie_id, denumire, disponibila, stoc, pret, stare, descriere, imagine)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      DEMO_USER_ID,
      date.categorie_id,
      date.denumire,
      date.disponibila,
      date.stoc,
      date.pret,
      date.stare,
      date.descriere ?? null,
      date.imagine ?? null,
    ]
  );

  res.status(201).json(await getPiesa(result.insertId, DEMO_USER_ID));
});

router.patch("/:id", async (req, res) => {
  const piesa = await loadPiesa(req, res);
  if (!piesa) return;

  const { erori, date } = valideazaPiesa(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  const coloane = Object.keys(date);
  if (coloane.length === 0) {
    return res.status(400).json({ error: "Nimic de actualizat" });
  }

  const set = coloane.map((col) => `${col} = ?`).join(", ");
  await pool.query(
    `UPDATE piese SET ${set} WHERE id = ? AND user_id = ?`,
    [...coloane.map((col) => date[col]), piesa.id, DEMO_USER_ID]
  );

  res.json(await getPiesa(piesa.id, DEMO_USER_ID));
});

router.delete("/:id", async (req, res) => {
  const piesa = await loadPiesa(req, res);
  if (!piesa) return;

  await pool.query("DELETE FROM piese WHERE id = ? AND user_id = ?", [
    piesa.id,
    DEMO_USER_ID,
  ]);
  res.status(204).end();
});

export default router;