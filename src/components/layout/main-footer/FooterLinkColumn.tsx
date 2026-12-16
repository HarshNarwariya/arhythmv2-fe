import { Link, Typography } from "@heroui/react";

import type { FooterLinkGroup } from "@/components/layout/main-footer/footer-data";

type FooterLinkColumnProps = {
  group: FooterLinkGroup;
};

export function FooterLinkColumn({ group }: FooterLinkColumnProps) {
  return (
    <nav aria-label={group.title} className="flex min-w-0 flex-col gap-3">
      <Typography className="text-foreground text-sm font-bold" type="body-sm">
        {group.title}
      </Typography>
      <ul className="flex flex-col gap-2.5">
        {group.links.map((link) => (
          <li key={link.label}>
            <Link
              className="text-muted hover:text-foreground text-sm no-underline transition-colors"
              href={link.href}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}