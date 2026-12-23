import { Button } from "@heroui/react";
import { FiHome } from "react-icons/fi";
import { Link as RouterLink, useNavigate } from "react-router-dom";

import { ArhythmLogo } from "@/components/ArhythmLogo";

type HeaderBrandProps = {
  homeTo?: string;
};

export function HeaderBrand({ homeTo = "/" }: HeaderBrandProps) {
  const navigate = useNavigate();

  return (
    <div className="flex shrink-0 items-center gap-3">
      <RouterLink
        aria-label="ARhythm home"
        className="text-foreground transition-opacity hover:opacity-80"
        to={homeTo}
      >
        <ArhythmLogo size={32} />
      </RouterLink>
      <Button
        aria-label="Home"
        className="border-separator bg-surface hidden size-9 min-w-9 rounded-full border sm:inline-flex"
        size="sm"
        variant="ghost"
        onPress={() => navigate(homeTo)}
      >
        <FiHome aria-hidden className="size-4" />
      </Button>
    </div>
  );
}