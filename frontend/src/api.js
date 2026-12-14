export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

const TOKEN_KEY = "piese_auto_token";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

let onUnauthorized = () => {};
export function setUnauthorizedHandler(fn) {
  onUnauthorized = fn;
}

async function request(path, options = {}) {
  const token = getToken();
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    if (res.status === 401 && token && !path.startsWith("/auth/")) {
      onUnauthorized();
    }
    throw new Error(body.error || `Eroare server: ${res.status}`);
  }
  return res.status === 204 ? null : res.json();
}

export function login(email, parola) {
  return request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, parola }),
  });
}

export function register(nume, email, parola) {
  return request("/auth/register", {
    method: "POST",
    body: JSON.stringify({ nume, email, parola }),
  });
}

export function fetchMe() {
  return request("/auth/me");
}

export function loginMfa(mfaToken, cod) {
  return request("/auth/2fa/login", {
    method: "POST",
    body: JSON.stringify({ mfaToken, cod }),
  });
}

export function mfaSetup() {
  return request("/auth/2fa/setup", { method: "POST" });
}

export function mfaEnable(cod) {
  return request("/auth/2fa/enable", {
    method: "POST",
    body: JSON.stringify({ cod }),
  });
}

export function mfaDisable(parola, cod) {
  return request("/auth/2fa/disable", {
    method: "POST",
    body: JSON.stringify({ parola, cod }),
  });
}

export function fetchPiese() {
  return request("/piese");
}

export function createPiesa(piesa) {
  return request("/piese", { method: "POST", body: JSON.stringify(piesa) });
}

export function updatePiesa(id, changes) {
  return request(`/piese/${id}`, {
    method: "PATCH",
    body: JSON.stringify(changes),
  });
}

export function deletePiesa(id) {
  return request(`/piese/${id}`, { method: "DELETE" });
}

export function fetchPiesa(id) {
  return request(`/piese/${id}`);
}

export function fetchCategorii() {
  return request("/categorii");
}

export function createFactura(items) {
  return request("/facturi", {
    method: "POST",
    body: JSON.stringify({ items }),
  });
}

export function fetchFacturi() {
  return request("/facturi");
}