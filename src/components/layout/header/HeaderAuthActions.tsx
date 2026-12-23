import clsx from "clsx";
import { Button } from "@heroui/react";
import { Link as RouterLink, useNavigate } from "react-router-dom";

import { HeaderUserMenu } from "@/components/layout/header/HeaderUserMenu";
import { useStoredUser } from "@/hooks/useStoredUser";

type HeaderAuthActionsProps = {
  className?: string;
};

export function HeaderAuthActions({ className }: HeaderAuthActionsProps) {
  const navigate = useNavigate();
  const user = useStoredUser();

  return (
    <div className={clsx("flex items-center gap-3 md:gap-4", className)}>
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