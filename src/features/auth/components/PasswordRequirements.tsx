import { FiCheck } from "react-icons/fi";
import { Typography } from "@heroui/react";
import clsx from "clsx";

import { getPasswordChecks } from "@/features/auth/register/password-rules";

type PasswordRequirementsProps = {
  password: string;
};

const RULES = [
  { key: "minLength" as const, label: "10 characters" },
  { key: "hasLetter" as const, label: "1 letter" },
  {
    key: "hasNumberOrSpecial" as const,
    label: "1 number or special character (example: # ? ! &)",
  },
];

export function PasswordRequirements({ password }: PasswordRequirementsProps) {
  const checks = getPasswordChecks(password);

  return (
    <div className="flex flex-col gap-2">
      <Typography type="body-sm">Your password must contain at least</Typography>
      <ul className="flex flex-col gap-1.5">
        {RULES.map((rule) => {
          const met = checks[rule.key];
          return (
            <li key={rule.key} className="flex items-start gap-2">
              <span
                className={clsx(
                  "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border",
                  met
                    ? "border-success bg-success text-background"
                    : "border-separator bg-transparent",
                )}
              >
                {met ? <FiCheck aria-hidden className="size-2.5" /> : null}
              </span>
              <Typography className={met ? "text-foreground" : "text-muted"} type="body-sm">
                {rule.label}
              </Typography>
            </li>
          );
        })}
      </ul>
    </div>
  );
}