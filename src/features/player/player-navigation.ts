import type { NavigateFunction } from "react-router-dom";

let playerNavigate: NavigateFunction | null = null;

export function bindPlayerNavigation(navigate: NavigateFunction) {
  playerNavigate = navigate;
}

export function unbindPlayerNavigation(navigate: NavigateFunction) {
  if (playerNavigate === navigate) {
    playerNavigate = null;
  }
}

export function getPlayerNavigation(): NavigateFunction | null {
  return playerNavigate;
}