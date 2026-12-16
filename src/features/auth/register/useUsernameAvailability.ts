import { useEffect, useState } from "react";

import { authApi } from "@/features/auth/api/auth-api";

export type UsernameAvailabilityState =
  | "idle"
  | "loading"
  | "available"
  | "taken"
  | "too_short";

export function useUsernameAvailability(username: string, enabled: boolean) {
  const [state, setState] = useState<UsernameAvailabilityState>("idle");

  useEffect(() => {
    if (!enabled) {
      setState("idle");
      return;
    }

    const trimmed = username.trim();
    if (trimmed.length < 3) {
      setState(trimmed.length === 0 ? "idle" : "too_short");
      return;
    }

    setState("loading");
    const handle = window.setTimeout(async () => {
      try {
        const { data } = await authApi.checkUsernameAvailable(trimmed);
        setState(data.available ? "available" : "taken");
      } catch {
        setState("idle");
      }
    }, 400);

    return () => window.clearTimeout(handle);
  }, [username, enabled]);

  return state;
}