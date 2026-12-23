export type FooterLink = {
  label: string;
  href: string;
};

export type FooterLinkGroup = {
  title: string;
  links: FooterLink[];
};

export const FOOTER_LINK_GROUPS: FooterLinkGroup[] = [
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Jobs", href: "#jobs" },
      { label: "For the Record", href: "#for-the-record" },
    ],
  },
  {
    title: "Communities",
    links: [
      { label: "For Artists", href: "#for-artists" },
      { label: "For Creators", href: "#for-creators" },
      { label: "For Authors", href: "#for-authors" },
      { label: "Developers", href: "#developers" },
      { label: "Advertising", href: "#advertising" },
      { label: "Investors", href: "#investors" },
      { label: "Vendors", href: "#vendors" },
    ],
  },
  {
    title: "Useful links",
    links: [
      { label: "Support", href: "#support" },
      { label: "Free mobile app", href: "#mobile-app" },
      { label: "Popular by country", href: "#popular-by-country" },
      { label: "Top song lyrics", href: "#lyrics" },
      { label: "Import your music", href: "#import" },
    ],
  },
  {
    title: "ARhythm plans",
    links: [
      { label: "Premium", href: "#premium" },
      { label: "Premium Student", href: "#premium-student" },
      { label: "ARhythm Free", href: "#free" },
    ],
  },
];

export const FOOTER_LEGAL_LINKS: FooterLink[] = [
  { label: "Legal", href: "#legal" },
  { label: "Safety & Privacy Center", href: "#safety-privacy" },
  { label: "Privacy Policy", href: "#privacy" },
  { label: "Cookies", href: "#cookies" },
  { label: "About Ads", href: "#about-ads" },
  { label: "Accessibility", href: "#accessibility" },
];