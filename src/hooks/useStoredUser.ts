import { useSyncExternalStore } from "react";

import { tokenStorage, type StoredUser } from "@/lib/storage";

const AUTH_CHANGE_EVENT = "arhythm-auth-change";

export function notifyAuthChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
  }
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener(AUTH_CHANGE_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(AUTH_CHANGE_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function getUserSnapshot(): string {
  const user = tokenStorage.getUser();
  return user ? JSON.stringify(user) : "";
}

function parseUser(raw: string): StoredUser | null {
  if (!raw) {
    return null;
  }
  try {
    return JSON.parse(raw) as StoredUser;
  } catch {
    return null;
  }
}

export function useStoredUser(): StoredUser | null {
  const raw = useSyncExternalStore(subscribe, getUserSnapshot, () => "");
  return parseUser(raw);
}

export function logout() {
  tokenStorage.clear();
  notifyAuthChange();
}