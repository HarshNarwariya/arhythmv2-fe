import { useState } from "react";
import clsx from "clsx";
import { Link as RouterLink, useLocation } from "react-router-dom";

import { ArhythmLogo } from "@/components/ArhythmLogo";
import { ThemeSwitch } from "@/components/theme-switch";
import { siteConfig } from "@/config/site";

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const navLinkClass = (href: string) =>
    clsx(
      "text-foreground hover:text-accent transition-colors",
      pathname === href && "text-accent font-medium",
    );

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-separator bg-background/70 backdrop-blur-lg">
      <header className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-6">
        <div className="flex items-center gap-4">
          <RouterLink
            className="text-foreground font-display flex items-center gap-2 text-lg font-semibold tracking-tight"
            to="/"
          >
            <ArhythmLogo size={26} />
            <span>{siteConfig.name}</span>
          </RouterLink>
          <ul className="hidden md:flex gap-4 ml-2">
            {siteConfig.navItems.map((item) => (
              <li key={item.href}>
                <RouterLink className={navLinkClass(item.href)} to={item.href}>
                  {item.label}
                </RouterLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-2">
          <ThemeSwitch />
          <RouterLink
            className="button button--tertiary button--sm hidden sm:inline-flex rounded-lg px-3 py-1.5 text-sm"
            to="/auth/login"
          >
            Sign in
          </RouterLink>
          <RouterLink
            className="button button--primary button--sm hidden sm:inline-flex rounded-lg px-3 py-1.5 text-sm"
            to="/auth/register"
          >
            Register
          </RouterLink>
          <button
            aria-expanded={isMenuOpen}
            aria-label="Toggle menu"
            className="p-2 md:hidden"
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path
                  d="M6 18L18 6M6 6l12 12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                />
              ) : (
                <path
                  d="M4 6h16M4 12h16M4 18h16"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                />
              )}
            </svg>
          </button>
        </div>
      </header>

      {isMenuOpen ? (
        <div className="border-t border-separator md:hidden">
          <ul className="flex flex-col gap-1 px-4 py-4">
            {siteConfig.navItems.map((item) => (
              <li key={item.href}>
                <RouterLink
                  className={clsx("block py-2", navLinkClass(item.href))}
                  to={item.href}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </RouterLink>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </nav>
  );
};