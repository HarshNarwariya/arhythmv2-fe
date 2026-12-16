import type { IconType } from "react-icons";
import { Button } from "@heroui/react";

type SocialAuthButtonProps = {
  icon: IconType;
  children: string;
  onPress?: () => void;
};

export function SocialAuthButton({ icon: Icon, children, onPress }: SocialAuthButtonProps) {
  return (
    <Button fullWidth size="lg" type="button" variant="outline" onPress={onPress}>
      <Icon aria-hidden className="size-5" />
      {children}
    </Button>
  );
}