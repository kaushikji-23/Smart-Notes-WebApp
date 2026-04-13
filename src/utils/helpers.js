import {
  DEMO_USER,
  DEMO_USER_STORAGE_KEY,
  STORAGE_KEY,
  USERS_STORAGE_KEY,
} from "./constants";

export function genId() {
  return "n" + Math.random().toString(36).slice(2, 9);
}

export function timeAgo(ts) {
  const diff = Date.now() - ts;
  if (diff < 60000) return "just now";
  if (diff < 3600000) return Math.floor(diff / 60000) + "m ago";
  if (diff < 86400000) return Math.floor(diff / 3600000) + "h ago";
  return Math.floor(diff / 86400000) + "d ago";
}

export function initials(name) {
  return name
    ? name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "?";
}

export function persist(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore storage failures
  }
}

export function restore() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export function getStoredUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveStoredUsers(users) {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

export function getDemoUser() {
  try {
    const saved = localStorage.getItem(DEMO_USER_STORAGE_KEY);
    return saved ? JSON.parse(saved) : DEMO_USER;
  } catch {
    return DEMO_USER;
  }
}

export function saveDemoUser(user) {
  localStorage.setItem(DEMO_USER_STORAGE_KEY, JSON.stringify(user));
}
