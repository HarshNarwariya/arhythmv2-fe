import type { ResolvedTheme } from "@/theme/types";

const FAVICON_SELECTOR = 'link[rel="icon"][data-arhythm-favicon="true"]';

export function faviconHrefForTheme(theme: ResolvedTheme): string {
  return theme === "dark" ? "/favicon-dark.svg" : "/favicon-light.svg";
}

export function syncFavicon(theme: ResolvedTheme | undefined): void {
  if (!theme || typeof document === "undefined") return;

  const href = faviconHrefForTheme(theme);
  let link = document.querySelector<HTMLLinkElement>(FAVICON_SELECTOR);

  if (!link) {
    link = document.createElement("link");
    link.rel = "icon";
    link.type = "image/svg+xml";
    link.dataset.arhythmFavicon = "true";
    document.head.appendChild(link);
  }

  if (!link.href.endsWith(href)) {
    link.href = href;
  }
}