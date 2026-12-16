import { LibrarySidebarCollapsed } from "@/features/library/components/LibrarySidebarCollapsed";
import { LibrarySidebarExpanded } from "@/features/library/components/LibrarySidebarExpanded";
import { useLibrarySidebar } from "@/features/library/context/LibrarySidebarContext";

export function LibrarySidebar() {
  const { collapsed } = useLibrarySidebar();

  return collapsed ? <LibrarySidebarCollapsed /> : <LibrarySidebarExpanded />;
}