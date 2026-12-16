import type { Selection } from "@heroui/react";
import { Avatar, Button, Dropdown, Label, Separator } from "@heroui/react";
import { FiCheck, FiLogOut, FiMonitor, FiMoon, FiSun } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

import { logout, useStoredUser } from "@/hooks/useStoredUser";
import type { ThemeMode } from "@/theme/types";
import { useAppTheme } from "@/theme/theme-context";

function usernameInitial(username: string) {
  const trimmed = username.trim();
  if (!trimmed) {
    return "?";
  }
  return trimmed.charAt(0).toUpperCase();
}

const THEME_OPTIONS: { id: ThemeMode; label: string; icon: typeof FiSun }[] = [
  { id: "light", label: "Light", icon: FiSun },
  { id: "dark", label: "Dark", icon: FiMoon },
  { id: "system", label: "System", icon: FiMonitor },
];

export function HeaderUserMenu() {
  const navigate = useNavigate();
  const user = useStoredUser();
  const { theme, setTheme } = useAppTheme();
  const themeSelection: Selection = new Set([theme as ThemeMode]);

  if (!user) {
    return null;
  }

  const onMenuAction = (key: string | number) => {
    const id = String(key);
    if (id === "logout") {
      logout();
      navigate("/", { replace: true });
    }
  };

  const onThemeSelectionChange = (keys: Selection) => {
    const next = [...keys][0];
    if (next === "light" || next === "dark" || next === "system") {
      setTheme(next);
    }
  };

  return (
    <Dropdown>
      <Dropdown.Trigger>
        <Button
          aria-label="Account menu"
          className="size-9 min-w-9 rounded-full p-0"
          variant="ghost"
        >
          <Avatar className="size-8" size="sm">
            <Avatar.Fallback className="bg-accent text-background text-sm font-bold">
              {usernameInitial(user.username)}
            </Avatar.Fallback>
          </Avatar>
        </Button>
      </Dropdown.Trigger>
      <Dropdown.Popover placement="bottom end">
        <Dropdown.Menu aria-label="Account" onAction={onMenuAction}>
          <Dropdown.SubmenuTrigger>
            <Dropdown.Item id="theme" textValue="Theme settings">
              <FiSun aria-hidden className="text-muted size-4 shrink-0" />
              <Label>Theme settings</Label>
              <Dropdown.SubmenuIndicator />
            </Dropdown.Item>
            <Dropdown.Popover className="min-w-[11.5rem]">
              <Dropdown.Menu
                aria-label="Theme"
                selectedKeys={themeSelection}
                selectionMode="single"
                onSelectionChange={onThemeSelectionChange}
              >
                {THEME_OPTIONS.map((option) => {
                  const Icon = option.icon;
                  const isSelected = theme === option.id;
                  return (
                    <Dropdown.Item
                      key={option.id}
                      className="flex w-full items-center gap-2"
                      id={option.id}
                      textValue={option.label}
                    >
                      <Icon aria-hidden className="text-muted size-4 shrink-0" />
                      <Label className="min-w-0 flex-1">{option.label}</Label>
                      <span
                        aria-hidden
                        className="ml-auto flex size-4 shrink-0 items-center justify-end"
                      >
                        {isSelected ? (
                          <FiCheck className="text-accent size-4" />
                        ) : null}
                      </span>
                    </Dropdown.Item>
                  );
                })}
              </Dropdown.Menu>
            </Dropdown.Popover>
          </Dropdown.SubmenuTrigger>
          <Separator />
          <Dropdown.Item id="logout" textValue="Log out" variant="danger">
            <FiLogOut aria-hidden className="size-4 shrink-0" />
            <Label>Log out</Label>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
}