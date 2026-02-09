import { Role } from "@/store/types";

const ROLE_KEY = "mux-role";

export function getStoredRole(): Role {
  const role = localStorage.getItem(ROLE_KEY) as Role | null;
  return role ?? "Admin";
}

export function hasStoredRole() {
  return Boolean(localStorage.getItem(ROLE_KEY));
}

export function setStoredRole(role: Role) {
  localStorage.setItem(ROLE_KEY, role);
}

export function clearStoredRole() {
  localStorage.removeItem(ROLE_KEY);
}
