import type { ReactNode } from "react";
import { Button, Typography } from "@heroui/react";
import { FiChevronLeft } from "react-icons/fi";

import { ArhythmLogo } from "@/components/ArhythmLogo";
import { REGISTER_STEP_COUNT } from "@/features/auth/register/constants";
import { ThemeToggle } from "@/theme";

type RegisterWizardLayoutProps = {
  step: number;
  totalSteps?: number;
  title: string;
  children: ReactNode;
  onBack?: () => void;
};

export function RegisterWizardLayout({
  step,
  totalSteps = REGISTER_STEP_COUNT,
  title,
  children,
  onBack,
}: RegisterWizardLayoutProps) {
  return (
    <div className="bg-background text-foreground relative flex min-h-screen flex-col px-6 py-8">
      <div className="fixed right-4 top-4 z-10">
        <ThemeToggle />
      </div>

      <div className="mx-auto flex w-full max-w-[26rem] flex-1 flex-col gap-8">
        <div className="flex flex-col items-center gap-6">
          <ArhythmLogo className="text-foreground" size={48} />
          <div className="flex w-full gap-1">
            {Array.from({ length: totalSteps }, (_, index) => (
              <span
                key={index}
                className={
                  index < step
                    ? "bg-accent h-1 flex-1 rounded-full"
                    : "bg-separator h-1 flex-1 rounded-full"
                }
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {onBack ? (
            <Button
              className="-ml-2 w-fit"
              size="sm"
              type="button"
              variant="ghost"
              onPress={onBack}
            >
              <FiChevronLeft aria-hidden className="size-5" />
              Back
            </Button>
          ) : (
            <span className="h-8" />
          )}

          <div className="flex flex-col gap-1">
            <Typography className="text-muted" type="body-sm">
              Step {step} of {totalSteps}
            </Typography>
            <Typography className="font-display tracking-tight" type="h2">
              {title}
            </Typography>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}