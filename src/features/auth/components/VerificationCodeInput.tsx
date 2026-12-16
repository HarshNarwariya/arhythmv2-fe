import { InputOTP, Label, REGEXP_ONLY_DIGITS } from "@heroui/react";

export const VERIFICATION_CODE_LENGTH = 6;

type VerificationCodeInputProps = {
  value: string;
  onChange: (value: string) => void;
  onComplete?: (value: string) => void;
  label?: string;
  isDisabled?: boolean;
};

export function VerificationCodeInput({
  value,
  onChange,
  onComplete,
  label = "Verification code",
  isDisabled,
}: VerificationCodeInputProps) {
  return (
    <div className="flex w-full flex-col gap-2">
      <Label>{label}</Label>
      <InputOTP
        className="w-full justify-center"
        inputMode="numeric"
        isDisabled={isDisabled}
        maxLength={VERIFICATION_CODE_LENGTH}
        pattern={REGEXP_ONLY_DIGITS}
        value={value}
        onChange={onChange}
        onComplete={onComplete}
      >
        <InputOTP.Group className="w-full justify-between gap-2">
          {Array.from({ length: VERIFICATION_CODE_LENGTH }, (_, index) => (
            <InputOTP.Slot key={index} className="min-w-0 flex-1" index={index} />
          ))}
        </InputOTP.Group>
      </InputOTP>
    </div>
  );
}