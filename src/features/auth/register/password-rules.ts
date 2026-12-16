export type PasswordChecks = {
  minLength: boolean;
  hasLetter: boolean;
  hasNumberOrSpecial: boolean;
};

export function getPasswordChecks(password: string): PasswordChecks {
  return {
    minLength: password.length >= 10,
    hasLetter: /[A-Za-z]/.test(password),
    hasNumberOrSpecial: /\d/.test(password) || /[^A-Za-z0-9]/.test(password),
  };
}

export function isPasswordValid(password: string): boolean {
  const checks = getPasswordChecks(password);
  return checks.minLength && checks.hasLetter && checks.hasNumberOrSpecial;
}