import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import otplib from "otplib";
import QRCode from "qrcode";
import { pool } from "../db.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

const { authenticator } = otplib;
authenticator.options = { window: 1 };

const APP_NAME = "Magazin Piese Auto";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PAROLA_MIN = 8;
const BCRYPT_COST = 10;

function creeazaToken(user) {
  return jwt.sign(
    { sub: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "2h" }
  );
}

// Token intermediar, valabil 5 minute, semnat cu altă cheie decât token-ul de sesiune:
// requireAuth îl respinge, deci nu poate fi folosit ca să intri în cont.
function creeazaTokenMfa(user) {
  return jwt.sign({ sub: user.id }, `${process.env.JWT_SECRET}:mfa`, {
    expiresIn: "5m",
  });
}

function userPublic(user) {
  return {
    id: user.id,
    nume: user.nume,
    email: user.email,
    mfa: Boolean(user.totp_enabled),
  };
}

function codValid(cod, secret) {
  try {
    return authenticator.check(String(cod ?? "").replace(/\s/g, ""), secret);
  } catch {
    return false;
  }
}

router.post("/register", async (req, res) => {
  const nume = String(req.body?.nume ?? "").trim();
  const email = String(req.body?.email ?? "").trim().toLowerCase();
  const parola = String(req.body?.parola ?? "");

  if (!nume) return res.status(400).json({ error: "Numele este obligatoriu" });
  if (!EMAIL_RE.test(email)) return res.status(400).json({ error: "Email invalid" });
  if (parola.length < PAROLA_MIN) {
    return res
      .status(400)
      .json({ error: `Parola trebuie să aibă minimum ${PAROLA_MIN} caractere` });
  }

  const parolaHash = await bcrypt.hash(parola, BCRYPT_COST);

  try {
    const [result] = await pool.query(
      "INSERT INTO users (nume, email, parola_hash) VALUES (?, ?, ?)",
      [nume, email, parolaHash]
    );
    const user = { id: result.insertId, nume, email };
    res.status(201).json({ token: creeazaToken(user), user: userPublic(user) });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ error: "Există deja un cont cu acest email" });
    }
    throw err;
  }
});

router.post("/login", async (req, res) => {
  const email = String(req.body?.email ?? "").trim().toLowerCase();
  const parola = String(req.body?.parola ?? "");

  const [rows] = await pool.query(
    "SELECT id, nume, email, parola_hash, totp_enabled FROM users WHERE email = ?",
    [email]
  );
  const user = rows[0];

  const ok = user ? await bcrypt.compare(parola, user.parola_hash) : false;
  if (!ok) {
    return res.status(401).json({ error: "Email sau parolă greșită" });
  }

  // Parola e corectă, dar contul cere și codul din aplicație
  if (user.totp_enabled) {
    return res.json({ mfaRequired: true, mfaToken: creeazaTokenMfa(user) });
  }

  res.json({ token: creeazaToken(user), user: userPublic(user) });
});

// Pasul 2 al autentificării: cod din aplicația de autentificare
router.post("/2fa/login", async (req, res) => {
  let payload;
  try {
    payload = jwt.verify(
      String(req.body?.mfaToken ?? ""),
      `${process.env.JWT_SECRET}:mfa`
    );
  } catch {
    return res
      .status(401)
      .json({ error: "Sesiune expirată, autentifică-te din nou" });
  }

  const [rows] = await pool.query(
    "SELECT id, nume, email, totp_secret, totp_enabled FROM users WHERE id = ?",
    [payload.sub]
  );
  const user = rows[0];

  if (!user || !user.totp_enabled || !codValid(req.body?.cod, user.totp_secret)) {
    return res.status(401).json({ error: "Cod invalid" });
  }

  res.json({ token: creeazaToken(user), user: userPublic(user) });
});

router.get("/me", requireAuth, async (req, res) => {
  const [rows] = await pool.query(
    "SELECT id, nume, email, totp_enabled FROM users WHERE id = ?",
    [req.user.id]
  );
  if (rows.length === 0) {
    return res.status(401).json({ error: "Utilizatorul nu mai există" });
  }
  res.json(userPublic(rows[0]));
});

// Generează secretul și codul QR; 2FA devine activ abia după confirmare
router.post("/2fa/setup", requireAuth, async (req, res) => {
  const [rows] = await pool.query(
    "SELECT email, totp_enabled FROM users WHERE id = ?",
    [req.user.id]
  );
  const user = rows[0];
  if (!user) return res.status(401).json({ error: "Utilizatorul nu mai există" });
  if (user.totp_enabled) {
    return res.status(409).json({ error: "Autentificarea în doi pași este deja activă" });
  }

  const secret = authenticator.generateSecret();
  await pool.query("UPDATE users SET totp_secret = ? WHERE id = ?", [
    secret,
    req.user.id,
  ]);

  const otpauth = authenticator.keyuri(user.email, APP_NAME, secret);
  const qr = await QRCode.toDataURL(otpauth);
  res.json({ qr, secret });
});

router.post("/2fa/enable", requireAuth, async (req, res) => {
  const [rows] = await pool.query(
    "SELECT totp_secret, totp_enabled FROM users WHERE id = ?",
    [req.user.id]
  );
  const user = rows[0];
  if (!user || !user.totp_secret || user.totp_enabled) {
    return res.status(400).json({ error: "Pornește mai întâi configurarea" });
  }
  if (!codValid(req.body?.cod, user.totp_secret)) {
    return res.status(400).json({ error: "Cod invalid" });
  }

  await pool.query("UPDATE users SET totp_enabled = TRUE WHERE id = ?", [req.user.id]);
  res.json({ mfa: true });
});

router.post("/2fa/disable", requireAuth, async (req, res) => {
  const parola = String(req.body?.parola ?? "");
  const [rows] = await pool.query(
    "SELECT parola_hash, totp_secret, totp_enabled FROM users WHERE id = ?",
    [req.user.id]
  );
  const user = rows[0];
  if (!user || !user.totp_enabled) {
    return res.status(400).json({ error: "Autentificarea în doi pași nu este activă" });
  }

  const parolaOk = await bcrypt.compare(parola, user.parola_hash);
  if (!parolaOk || !codValid(req.body?.cod, user.totp_secret)) {
    return res.status(400).json({ error: "Parolă sau cod invalid" });
  }

  await pool.query(
    "UPDATE users SET totp_enabled = FALSE, totp_secret = NULL WHERE id = ?",
    [req.user.id]
  );
  res.json({ mfa: false });
});

export default router;