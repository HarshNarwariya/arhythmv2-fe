export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "ARHYTHM",
  description: "Music catalog for albums, artists, and songs.",
  navItems: [
    { label: "Home", href: "/" },
    { label: "Sign in", href: "/auth/login" },
    { label: "Register", href: "/auth/register" },
  ],
};