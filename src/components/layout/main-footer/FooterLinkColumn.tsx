import { Typography } from "@heroui/react";
import clsx from "clsx";

import type { FooterLinkGroup } from "@/components/layout/main-footer/footer-data";
import { placeholderDisabledClass } from "@/lib/placeholder-ui";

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
            <span
              aria-disabled="true"
              className={clsx("text-muted text-sm", placeholderDisabledClass)}
              title="Coming soon"
            >
              {link.label}
            </span>
          </li>
        ))}
      </ul>
    </nav>
  );
}