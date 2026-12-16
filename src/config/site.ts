export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "ARHYTHM",
  description: "Music catalog for albums, artists, and songs.",
  marketingNav: [
    { label: "Premium", href: "#premium" },
    { label: "Support", href: "#support" },
    { label: "Download", href: "#download" },
  ],
  headerSearch: {
    placeholder: "What do you want to play?",
  },
};