import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import { mfaDisable, mfaEnable, mfaSetup } from "../api.js";
import styles from "./AuthForm.module.css";

export default function SecurityPage() {
  const { user, verificare, refreshUser } = useAuth();
  const [setup, setSetup] = useState(null);
  const [cod, setCod] = useState("");
  const [parola, setParola] = useState("");
  const [eroare, setEroare] = useState("");
  const [mesaj, setMesaj] = useState("");
  const [trimite, setTrimite] = useState(false);

  if (verificare) return <p className="info">Se verifică sesiunea...</p>;
  if (!user) return <Navigate to="/login" replace />;

  async function ruleaza(actiune) {
    setEroare("");
    setMesaj("");
    setTrimite(true);
    try {
      await actiune();
    } catch (err) {
      setEroare(err.message);
    } finally {
      setTrimite(false);
    }
  }

  function porneste() {
    return ruleaza(async () => setSetup(await mfaSetup()));
  }

  function confirma(e) {
    e.preventDefault();
    return ruleaza(async () => {
      await mfaEnable(cod.trim());
      await refreshUser();
      setSetup(null);
      setCod("");
      setMesaj("Autentificarea în doi pași este activă.");
    });
  }

  function dezactiveaza(e) {
    e.preventDefault();
    return ruleaza(async () => {
      await mfaDisable(parola, cod.trim());
      await refreshUser();
      setParola("");
      setCod("");
      setMesaj("Autentificarea în doi pași a fost dezactivată.");
    });
  }

  return (
    <section className={`panel ${styles.wrap}`}>
      <h2>Securitate</h2>
      <p className={styles.alt}>
        Autentificare în doi pași:{" "}
        <strong>{user.mfa ? "activă" : "inactivă"}</strong>
      </p>

      {mesaj && <p className="info">{mesaj}</p>}
      {eroare && <p className="error">{eroare}</p>}

      {user.mfa && (
        <form className={styles.form} onSubmit={dezactiveaza} noValidate>
          <label>
            Parolă
            <input
              type="password"
              value={parola}
              onChange={(e) => setParola(e.target.value)}
              autoComplete="current-password"
            />
          </label>
          <label>
            Cod din aplicație
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={cod}
              onChange={(e) => setCod(e.target.value)}
              autoComplete="one-time-code"
            />
          </label>
          <button type="submit" className="btn-danger" disabled={trimite}>
            Dezactivează
          </button>
        </form>
      )}

      {!user.mfa && !setup && (
        <button
          type="button"
          className={styles.submit}
          onClick={porneste}
          disabled={trimite}
        >
          Activează autentificarea în doi pași
        </button>
      )}

      {!user.mfa && setup && (
        <form className={styles.form} onSubmit={confirma} noValidate>
          <p className={styles.alt}>
            1. Scanează codul QR cu Google Authenticator sau Microsoft
            Authenticator.
          </p>
          <img className={styles.qr} src={setup.qr} alt="Cod QR pentru 2FA" />
          <p className={styles.alt}>
            Sau introdu manual cheia: <code className={styles.key}>{setup.secret}</code>
          </p>
          <p className={styles.alt}>2. Scrie codul de 6 cifre afișat de aplicație.</p>
          <label>
            Cod
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={cod}
              onChange={(e) => setCod(e.target.value)}
              autoComplete="one-time-code"
            />
          </label>
          <button type="submit" className={styles.submit} disabled={trimite}>
            Confirmă și activează
          </button>
        </form>
      )}
    </section>
  );
}