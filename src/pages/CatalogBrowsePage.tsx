import { Navigate, useLocation, useParams } from "react-router-dom";

import { resolveBrowseSectionId } from "@/features/browse/browse-paths";
import { CatalogBrowseContent } from "@/features/browse/components/CatalogBrowseContent";
import { useIsAuthenticated } from "@/hooks/useIsAuthenticated";

export default function CatalogBrowsePage() {
  const { section } = useParams<{ section: string }>();
  const location = useLocation();
  const isAuthenticated = useIsAuthenticated();
  const sectionId = resolveBrowseSectionId(section);

  if (!sectionId) {
    return <Navigate replace to="/" />;
  }

  if (sectionId === "recommendedForToday" && !isAuthenticated) {
    return (
      <Navigate replace state={{ from: location.pathname }} to="/auth/login" />
    );
  }

  return <CatalogBrowseContent sectionId={sectionId} />;
}