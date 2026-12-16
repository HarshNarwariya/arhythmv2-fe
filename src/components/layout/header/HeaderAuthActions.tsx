import clsx from "clsx";
import { Button, Separator } from "@heroui/react";
import { FiDownload } from "react-icons/fi";
import { Link as RouterLink, useNavigate } from "react-router-dom";

import { HeaderUserMenu } from "@/components/layout/header/HeaderUserMenu";
import { useStoredUser } from "@/hooks/useStoredUser";

type HeaderAuthActionsProps = {
  className?: string;
  showInstallLink?: boolean;
  compact?: boolean;
};

export function HeaderAuthActions({
  className,
  showInstallLink = true,
  compact = false,
}: HeaderAuthActionsProps) {
  const navigate = useNavigate();
  const user = useStoredUser();

  return (
    <div className={clsx("flex items-center gap-3 md:gap-4", className)}>
      {showInstallLink && !compact ? (
        <a
          className="text-foreground/90 hover:text-foreground hidden items-center gap-2 text-sm font-semibold transition-colors lg:flex"
          href="#download"
        >
          <FiDownload aria-hidden className="size-4" />
          Install app
        </a>
      ) : null}

      {!compact ? (
        <Separator className="bg-separator hidden h-6 lg:block" orientation="vertical" />
      ) : null}

      {user ? (
        <HeaderUserMenu />
      ) : (
        <>
          <RouterLink
            className="text-foreground/90 hover:text-foreground text-sm font-semibold transition-colors"
            to="/auth/register"
          >
            Sign up
          </RouterLink>
          <Button
            className="font-semibold"
            size="sm"
            variant="secondary"
            onPress={() => navigate("/auth/login")}
          >
            Log in
          </Button>
        </>
      )}
    </div>
  );
}