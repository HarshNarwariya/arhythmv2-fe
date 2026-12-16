import { useSyncExternalStore } from "react";

import { getAccessTokenSnapshot, subscribeToAuthStore } from "@/hooks/useStoredUser";

export function useIsAuthenticated(): boolean {
  const access = useSyncExternalStore(subscribeToAuthStore, getAccessTokenSnapshot, () => "");
  return Boolean(access);
}