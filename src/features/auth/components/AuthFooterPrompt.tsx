import type { ReactNode } from "react";
import { Typography } from "@heroui/react";

type AuthFooterPromptProps = {
  children: ReactNode;
};

export function AuthFooterPrompt({ children }: AuthFooterPromptProps) {
  return (
    <Typography className="text-muted text-center" type="body-sm">
      {children}
    </Typography>
  );
}