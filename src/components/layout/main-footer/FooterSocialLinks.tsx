import clsx from "clsx";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

import { placeholderDisabledClass } from "@/lib/placeholder-ui";

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "#instagram",
    Icon: FaInstagram,
  },
  {
    label: "X",
    href: "#x",
    Icon: FaXTwitter,
  },
  {
    label: "Facebook",
    href: "#facebook",
    Icon: FaFacebookF,
  },
] as const;

const socialLinkClass = clsx(
  "bg-default/50 text-foreground hover:bg-default/70",
  "inline-flex size-10 items-center justify-center rounded-full transition-colors",
);

export function FooterSocialLinks() {
  return (
    <div className="flex shrink-0 items-start gap-2 lg:pt-1">
      {SOCIAL_LINKS.map(({ label, Icon }) => (
        <span
          key={label}
          aria-disabled="true"
          aria-label={label}
          className={clsx(socialLinkClass, placeholderDisabledClass)}
          title="Coming soon"
        >
          <Icon aria-hidden className="size-4" />
        </span>
      ))}
    </div>
  );
}