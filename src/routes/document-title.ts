import {
  BROWSE_PAGE_TITLES,
  resolveBrowseSectionId,
} from "@/features/browse/browse-paths";
import {
  HYAKUTAKE_ALL_ALBUMS_PATH,
  HYAKUTAKE_HISTORY_PATH,
  HYAKUTAKE_HOME_PATH,
} from "@/features/hyakutake/hyakutake-paths";

export const APP_TITLE = "ARhythm";

const ROUTE_PAGE_TITLES: Record<string, string> = {
  "/": "Home",
  "/auth/login": "Log in",
  "/auth/register": "Sign up",
  "/auth/verify-registration": "Verify email",
  "/auth/forgot-password": "Forgot password",
  "/library/playlists": "Your playlists",
  [HYAKUTAKE_HOME_PATH]: "Hyakutake",
  [HYAKUTAKE_ALL_ALBUMS_PATH]: "All albums",
  [HYAKUTAKE_HISTORY_PATH]: "Your history",
};

export function formatDocumentTitle(pageTitle: string) {
  if (pageTitle === APP_TITLE) {
    return APP_TITLE;
  }
  return `${pageTitle} · ${APP_TITLE}`;
}

export function resolvePageTitle(pathname: string): string {
  const exact = ROUTE_PAGE_TITLES[pathname];
  if (exact) {
    return exact;
  }

  const browsePrefix = "/browse/";
  if (pathname.startsWith(browsePrefix)) {
    const sectionId = resolveBrowseSectionId(pathname.slice(browsePrefix.length));
    if (sectionId) {
      return BROWSE_PAGE_TITLES[sectionId];
    }
  }

  return "Page not found";
}

export function resolveDocumentTitle(pathname: string): string {
  const pageTitle = resolvePageTitle(pathname);
  if (pathname === "/" && pageTitle === "Home") {
    return APP_TITLE;
  }
  return formatDocumentTitle(pageTitle);
}