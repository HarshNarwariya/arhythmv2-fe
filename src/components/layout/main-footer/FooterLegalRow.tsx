import { Typography } from "@heroui/react";
import clsx from "clsx";

import { FOOTER_LEGAL_LINKS } from "@/components/layout/main-footer/footer-data";
import { siteConfig } from "@/config/site";
import { placeholderDisabledClass } from "@/lib/placeholder-ui";

const COPYRIGHT_YEAR = new Date().getFullYear();

export function FooterLegalRow() {
  return (
    <div className="border-separator mt-10 flex flex-col gap-6 border-t pt-6">
      <ul className="flex flex-wrap gap-x-4 gap-y-2">
        {FOOTER_LEGAL_LINKS.map((link) => (
          <li key={link.label}>
            <span
              aria-disabled="true"
              className={clsx("text-muted text-xs", placeholderDisabledClass)}
              title="Coming soon"
            >
              {link.label}
            </span>
          </li>
        ))}
      </ul>
      <Typography className="text-muted text-xs" type="body-sm">
        © {COPYRIGHT_YEAR} {siteConfig.name}
      </Typography>
    </div>
  );
}