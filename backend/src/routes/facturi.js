import { randomBytes } from "node:crypto";
import { Router } from "express";
import { pool } from "../db.js";
import { parseId } from "../validation.js";

const router = Router();

// Regula de proprietate: factura aparține utilizatorului din token, iar piesele
// vândute trebuie să fie ale lui. Prețul și stocul se citesc din baza de date,
// niciodată din cererea clientului.

const MAX_LINII = 50;
const MAX_CANTITATE = 100;

class EroareComanda extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// Coșul vine ca { items: [{ piesa_id, cantitate }] }; duplicatele se însumează
function normalizeazaCos(body) {
  const brut = body?.items;
  if (!Array.isArray(brut) || brut.length === 0) {
    throw new EroareComanda(400, "Coșul este gol");
  }
  if (brut.length > MAX_LINII) {
    throw new EroareComanda(400, `Maximum ${MAX_LINII} produse pe comandă`);
  }
  const peId = new Map();
  for (const linie of brut) {
    const piesaId = parseId(String(linie?.piesa_id ?? ""));
    const cantitate = Number(linie?.cantitate);
    if (
      !piesaId ||
      !Number.isInteger(cantitate) ||
      cantitate < 1 ||
      cantitate > MAX_CANTITATE
    ) {
      throw new EroareComanda(400, "Produs sau cantitate invalidă");
    }
    peId.set(piesaId, (peId.get(piesaId) ?? 0) + cantitate);
  }
  // Ordine fixă după id: două comenzi simultane nu se blochează reciproc
  return [...peId.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([piesa_id, cantitate]) => ({ piesa_id, cantitate }));
}

function mapFactura(row) {
  return { ...row, total: Number(row.total) };
}

function mapLinie(row) {
  return {
    ...row,
    pret_unitar: Number(row.pret_unitar),
    subtotal: Number(row.subtotal),
  };
}

async function getFactura(id, userId) {
  const [rows] = await pool.query(
    `SELECT id, numar_factura, data_emiterii, status, total
     FROM facturi WHERE id = ? AND user_id = ?`,
    [id, userId]
  );
  if (rows.length === 0) return null;
  const [linii] = await pool.query(
    `SELECT id, piesa_id, denumire_produs, cantitate, pret_unitar, subtotal
     FROM detalii_factura WHERE factura_id = ? ORDER BY id`,
    [id]
  );
  return { ...mapFactura(rows[0]), linii: linii.map(mapLinie) };
}

// POST /facturi: finalizează comanda într-o tranzacție (stoc + factură + linii)
router.post("/", async (req, res) => {
  let linii;
  try {
    linii = normalizeazaCos(req.body);
  } catch (err) {
    return res.status(err.status).json({ error: err.message });
  }

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const detalii = [];
    let totalBani = 0;

    for (const { piesa_id, cantitate } of linii) {
      // Doar piesele utilizatorului curent; FOR UPDATE blochează rândul
      const [rows] = await conn.query(
        `SELECT id, denumire, pret, stoc, disponibila
         FROM piese WHERE id = ? AND user_id = ? FOR UPDATE`,
        [piesa_id, req.user.id]
      );
      const piesa = rows[0];
      if (!piesa) {
        throw new EroareComanda(404, "Piesa nu există");
      }
      if (!piesa.disponibila || piesa.stoc < cantitate) {
        throw new EroareComanda(
          409,
          `Stoc insuficient pentru "${piesa.denumire}"`
        );
      }

      const stocNou = piesa.stoc - cantitate;
      await conn.query(
        "UPDATE piese SET stoc = ?, disponibila = ? WHERE id = ? AND user_id = ?",
        [stocNou, stocNou > 0, piesa.id, req.user.id]
      );

      // Calcul în bani (întregi), ca să nu apară erori de rotunjire
      const pretBani = Math.round(Number(piesa.pret) * 100);
      totalBani += pretBani * cantitate;
      detalii.push({
        piesa_id: piesa.id,
        denumire: piesa.denumire,
        cantitate,
        pret: pretBani / 100,
        subtotal: (pretBani * cantitate) / 100,
      });
    }

    const numar = `FAC-${Date.now()}-${randomBytes(3).toString("hex").toUpperCase()}`;
    const [factura] = await conn.query(
      "INSERT INTO facturi (user_id, numar_factura, total) VALUES (?, ?, ?)",
      [req.user.id, numar, totalBani / 100]
    );
    for (const d of detalii) {
      await conn.query(
        `INSERT INTO detalii_factura
           (factura_id, piesa_id, denumire_produs, cantitate, pret_unitar, subtotal)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [factura.insertId, d.piesa_id, d.denumire, d.cantitate, d.pret, d.subtotal]
      );
    }

    await conn.commit();
    res.status(201).json(await getFactura(factura.insertId, req.user.id));
  } catch (err) {
    await conn.rollback();
    if (err instanceof EroareComanda) {
      return res.status(err.status).json({ error: err.message });
    }
    throw err;
  } finally {
    conn.release();
  }
});

// GET /facturi: facturile utilizatorului curent
router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    `SELECT id, numar_factura, data_emiterii, status, total
     FROM facturi WHERE user_id = ? ORDER BY created_at DESC, id DESC`,
    [req.user.id]
  );
  res.json(rows.map(mapFactura));
});

// GET /facturi/:id: 404 și pentru factura altcuiva
router.get("/:id", async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: "Id invalid" });

  const factura = await getFactura(id, req.user.id);
  if (!factura) return res.status(404).json({ error: "Factura nu există" });
  res.json(factura);
});

export default router;