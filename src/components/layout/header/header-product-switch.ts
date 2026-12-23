import {
  HYAKUTAKE_HISTORY_PATH,
  HYAKUTAKE_HOME_PATH,
} from "@/features/hyakutake/hyakutake-paths";

export const ARhythm_HOME_PATH = "/";

export type HeaderProductArea = "arhythm" | "hyakutake";

export type HeaderNavItem = {
  label: string;
  to: string;
};

export function headerNavItems(area: HeaderProductArea): HeaderNavItem[] {
  if (area === "hyakutake") {
    return [
      { label: "ARhythm", to: ARhythm_HOME_PATH },
      { label: "History", to: HYAKUTAKE_HISTORY_PATH },
    ];
  }
  return [{ label: "Hyakutake", to: HYAKUTAKE_HOME_PATH }];
}

/** @deprecated Use {@link headerNavItems} */
export function resolveHeaderProductSwitch(area: HeaderProductArea): HeaderNavItem {
  return headerNavItems(area)[0];
}