import { createContext, useCallback, useContext, useEffect, useState } from "react";
import * as api from "../api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [verificare, setVerificare] = useState(Boolean(api.getToken()));

  const logout = useCallback(() => {
    api.setToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    api.setUnauthorizedHandler(logout);
    if (!api.getToken()) return;
    api
      .fetchMe()
      .then(setUser)
      .catch(logout)
      .finally(() => setVerificare(false));
  }, [logout]);

  // Întoarce { mfaRequired, mfaToken } dacă mai trebuie codul din aplicație
  async function login(email, parola) {
    const data = await api.login(email, parola);
    if (data.mfaRequired) return data;
    api.setToken(data.token);
    setUser(data.user);
    return null;
  }

  async function loginMfa(mfaToken, cod) {
    const { token, user } = await api.loginMfa(mfaToken, cod);
    api.setToken(token);
    setUser(user);
  }

  async function register(nume, email, parola) {
    const { token, user } = await api.register(nume, email, parola);
    api.setToken(token);
    setUser(user);
  }

  async function refreshUser() {
    setUser(await api.fetchMe());
  }

  return (
    <AuthContext.Provider
      value={{ user, verificare, login, loginMfa, register, refreshUser, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth trebuie folosit în interiorul <AuthProvider>");
  return ctx;
}