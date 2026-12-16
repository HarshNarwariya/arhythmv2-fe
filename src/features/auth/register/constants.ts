import type { RegisterGender } from "@/features/auth/types";

/** Full signup flow: email → password → profile → username. */
export const REGISTER_STEP_COUNT = 4;

export const GENDER_OPTIONS: { value: RegisterGender; label: string }[] = [
  { value: "man", label: "Man" },
  { value: "woman", label: "Woman" },
  { value: "non_binary", label: "Non-binary" },
  { value: "something_else", label: "Something else" },
  { value: "prefer_not_to_say", label: "Prefer not to say" },
];
