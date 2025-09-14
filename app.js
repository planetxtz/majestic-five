import { AIRTABLE_BASE_ID, NETLIFY_FUNCTIONS_URL } from "./airtable-config.js";

const tokenKey = "majestic_jwt";

export function getToken() {
  return localStorage.getItem(tokenKey);
}

export function setToken(t) {
  localStorage.setItem(tokenKey, t);
}

export function clearToken() {
  localStorage.removeItem(tokenKey);
}

export async function login(email, passwordHash) {
  const res = await fetch(`${NETLIFY_FUNCTIONS_URL}/netlify-login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, passwordHash })
  });
  if (!res.ok) throw new Error("Login failed");
  return res.json();
}

document.getElementById("logout-btn")?.addEventListener("click", () => {
  clearToken();
  location.href = "index.html";
});
