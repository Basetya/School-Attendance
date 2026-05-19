import { getItem, setItem, removeItem } from "./storage.js";

const DEMO_USER = {
  id: 1,
  name: "Rina Prameswari",
  nip: "198701122014032001",
  role: "Principal",
  email: "principal@school.test"
};

export function currentUser() {
  return getItem("session", null);
}

export function isAuthenticated() {
  return Boolean(currentUser());
}

export function login(identifier, password, remember = false) {
  const cleanIdentifier = String(identifier || "").trim();
  const cleanPassword = String(password || "").trim();

  if (!cleanIdentifier || !cleanPassword) {
    throw new Error("Email/NIP dan password wajib diisi.");
  }

  const session = {
    ...DEMO_USER,
    loginAt: new Date().toISOString(),
    remember
  };
  setItem("session", session);
  return session;
}

export function logout() {
  removeItem("session");
}
