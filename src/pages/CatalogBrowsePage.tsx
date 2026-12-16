import { Navigate, useParams } from "react-router-dom";

import { resolveBrowseSectionId } from "@/features/browse/browse-paths";
import { CatalogBrowseContent } from "@/features/browse/components/CatalogBrowseContent";
import DefaultLayout from "@/layouts/default";

export default function CatalogBrowsePage() {
  const { section } = useParams<{ section: string }>();
  const sectionId = resolveBrowseSectionId(section);

  if (!sectionId) {
    return <Navigate replace to="/" />;
  }

  return (
    <DefaultLayout>
      <CatalogBrowseContent sectionId={sectionId} />
    </DefaultLayout>
  );
}