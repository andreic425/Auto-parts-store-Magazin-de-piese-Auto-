import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import styles from "./AuthForm.module.css";

export default function LoginPage() {
  const { user, login, loginMfa } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [parola, setParola] = useState("");
  const [mfaToken, setMfaToken] = useState(null);
  const [cod, setCod] = useState("");
  const [eroare, setEroare] = useState("");
  const [trimite, setTrimite] = useState(false);

  const destinatie = location.state?.from?.pathname || "/";

  if (user) return <Navigate to={destinatie} replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim() || !parola) {
      setEroare("Completează email-ul și parola.");
      return;
    }
    setTrimite(true);
    try {
      const rezultat = await login(email, parola);
      if (rezultat?.mfaRequired) {
        setMfaToken(rezultat.mfaToken);
        setEroare("");
      } else {
        navigate(destinatie, { replace: true });
      }
    } catch (err) {
      setEroare(err.message);
    } finally {
      setTrimite(false);
    }
  }

  async function handleCod(e) {
    e.preventDefault();
    if (!/^\d{6}$/.test(cod.trim())) {
      setEroare("Codul are 6 cifre.");
      return;
    }
    setTrimite(true);
    try {
      await loginMfa(mfaToken, cod.trim());
      navigate(destinatie, { replace: true });
    } catch (err) {
      setEroare(err.message);
    } finally {
      setTrimite(false);
    }
  }

  if (mfaToken) {
    return (
      <section className={`panel ${styles.wrap}`}>
        <h2>Verificare în doi pași</h2>
        <p className={styles.alt}>
          Introdu codul de 6 cifre din aplicația de autentificare.
        </p>
        <form className={styles.form} onSubmit={handleCod} noValidate>
          <label>
            Cod de autentificare
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={cod}
              onChange={(e) => setCod(e.target.value)}
              autoComplete="one-time-code"
              autoFocus
              data-testid="login-code"
            />
          </label>
          {eroare && <p className="error" data-testid="login-error">{eroare}</p>}
          <button type="submit" className={styles.submit} disabled={trimite}>
            {trimite ? "Se verifică..." : "Confirmă"}
          </button>
        </form>
        <button
          type="button"
          className={styles.visitor}
          onClick={() => {
            setMfaToken(null);
            setCod("");
            setEroare("");
          }}
        >
          Înapoi
        </button>
      </section>
    );
  }

  return (
    <section className={`panel ${styles.wrap}`}>
      <h2>Autentificare</h2>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            data-testid="login-email"
          />
        </label>
        <label>
          Parolă
          <input
            type="password"
            value={parola}
            onChange={(e) => setParola(e.target.value)}
            autoComplete="current-password"
            data-testid="login-password"
          />
        </label>
        {eroare && <p className="error" data-testid="login-error">{eroare}</p>}
        <button
          type="submit"
          className={styles.submit}
          disabled={trimite}
          data-testid="login-submit"
        >
          {trimite ? "Se verifică..." : "Intră în cont"}
        </button>
      </form>
      <p className={styles.alt}>
        Nu ai cont? <Link to="/register">Creează unul</Link>
      </p>
    </section>
  );
}