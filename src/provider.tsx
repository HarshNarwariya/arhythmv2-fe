import { Toast } from "@heroui/react";

import { ThemeProvider } from "@/theme";

export function Provider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <Toast.Provider placement="bottom" />
      {children}
    </ThemeProvider>
  );
}