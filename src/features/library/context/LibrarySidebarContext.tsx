import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { LIBRARY_SIDEBAR_COLLAPSED_STORAGE_KEY } from "@/features/library/constants";

type LibrarySidebarContextValue = {
  collapsed: boolean;
  setCollapsed: (value: boolean) => void;
  toggleCollapsed: () => void;
};

const LibrarySidebarContext = createContext<LibrarySidebarContextValue | null>(null);

function readInitialCollapsed(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  return localStorage.getItem(LIBRARY_SIDEBAR_COLLAPSED_STORAGE_KEY) === "1";
}

export function LibrarySidebarProvider({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsedState] = useState(readInitialCollapsed);

  const setCollapsed = useCallback((value: boolean) => {
    setCollapsedState(value);
    localStorage.setItem(LIBRARY_SIDEBAR_COLLAPSED_STORAGE_KEY, value ? "1" : "0");
  }, []);

  const toggleCollapsed = useCallback(() => {
    setCollapsedState((current) => {
      const next = !current;
      localStorage.setItem(LIBRARY_SIDEBAR_COLLAPSED_STORAGE_KEY, next ? "1" : "0");
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ collapsed, setCollapsed, toggleCollapsed }),
    [collapsed, setCollapsed, toggleCollapsed],
  );

  return (
    <LibrarySidebarContext.Provider value={value}>{children}</LibrarySidebarContext.Provider>
  );
}

export function useLibrarySidebar() {
  const context = useContext(LibrarySidebarContext);
  if (!context) {
    throw new Error("useLibrarySidebar must be used within LibrarySidebarProvider");
  }
  return context;
}