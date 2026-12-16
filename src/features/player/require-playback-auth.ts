import { getPlayerNavigation } from "@/features/player/player-navigation";
import { notifyError } from "@/lib/notify";
import { tokenStorage } from "@/lib/storage";

export function requirePlaybackAuth(options?: {
  returnTo?: string;
  message?: string;
}): boolean {
  if (tokenStorage.getAccess()) {
    return true;
  }
  notifyError(options?.message ?? "Log in to play music.");
  const returnTo = options?.returnTo ?? window.location.pathname;
  const navigate = getPlayerNavigation();
  if (navigate) {
    navigate("/auth/login", { state: { from: returnTo } });
  } else {
    window.location.assign(`/auth/login?from=${encodeURIComponent(returnTo)}`);
  }
  return false;
}