import type { IconType } from "react-icons";
import { Button } from "@heroui/react";

type SocialAuthButtonProps = {
  icon: IconType;
  children: string;
  isDisabled?: boolean;
  onPress?: () => void;
};

export function SocialAuthButton({
  icon: Icon,
  children,
  isDisabled = false,
  onPress,
}: SocialAuthButtonProps) {
  return (
    <Button
      fullWidth
      isDisabled={isDisabled}
      size="lg"
      type="button"
      variant="outline"
      onPress={onPress}
    >
      <Icon aria-hidden className="size-5" />
      {children}
    </Button>
  );
}