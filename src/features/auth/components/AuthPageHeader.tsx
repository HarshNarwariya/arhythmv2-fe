import { Typography } from "@heroui/react";

import { ArhythmLogo } from "@/components/ArhythmLogo";

type AuthPageHeaderProps = {
  title: string;
  subtitle?: string;
};

export function AuthPageHeader({ title, subtitle }: AuthPageHeaderProps) {
  return (
    <header className="flex flex-col items-center gap-6 text-center">
      <ArhythmLogo className="text-foreground" size={52} />
      <div className="flex flex-col gap-2">
        <Typography className="font-display tracking-tight" type="h1">
          {title}
        </Typography>
        {subtitle ? (
          <Typography className="text-muted" type="body-sm">
            {subtitle}
          </Typography>
        ) : null}
      </div>
    </header>
  );
}