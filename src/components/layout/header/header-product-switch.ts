import { HYAKUTAKE_HOME_PATH } from "@/features/hyakutake/hyakutake-paths";

export const ARhythm_HOME_PATH = "/";

export type HeaderProductArea = "arhythm" | "hyakutake";

export function resolveHeaderProductSwitch(area: HeaderProductArea) {
  if (area === "hyakutake") {
    return { label: "ARhythm", to: ARhythm_HOME_PATH };
  }
  return { label: "Hyakutake", to: HYAKUTAKE_HOME_PATH };
}