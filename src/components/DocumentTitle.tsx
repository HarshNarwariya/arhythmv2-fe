import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import { resolveDocumentTitle } from "@/routes/document-title";

export function DocumentTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = resolveDocumentTitle(pathname);
  }, [pathname]);

  return null;
}