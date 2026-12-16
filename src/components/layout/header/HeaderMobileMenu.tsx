import { useState } from "react";
import { Button } from "@heroui/react";
import { FiMenu, FiX } from "react-icons/fi";

import { HeaderAuthActions } from "@/components/layout/header/HeaderAuthActions";
import { HeaderNavLinks } from "@/components/layout/header/HeaderNavLinks";
import { HeaderSearch } from "@/components/layout/header/HeaderSearch";

type HeaderMobileMenuProps = {
  className?: string;
};

export function HeaderMobileMenu({ className }: HeaderMobileMenuProps) {
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <div className={className}>
      <Button
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        className="min-w-9"
        size="sm"
        variant="ghost"
        onPress={() => setOpen((value) => !value)}
      >
        {open ? <FiX aria-hidden className="size-5" /> : <FiMenu aria-hidden className="size-5" />}
      </Button>

      {open ? (
        <div className="border-separator bg-background absolute inset-x-0 top-full border-b px-4 py-4 shadow-lg">
          <div className="flex flex-col gap-4">
            <HeaderSearch />
            <HeaderNavLinks layout="column" onNavigate={close} />
            <HeaderAuthActions compact />
          </div>
        </div>
      ) : null}
    </div>
  );
}