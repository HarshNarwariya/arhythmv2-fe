import { FOOTER_LINK_GROUPS } from "@/components/layout/main-footer/footer-data";
import { FooterLegalRow } from "@/components/layout/main-footer/FooterLegalRow";
import { FooterLinkColumn } from "@/components/layout/main-footer/FooterLinkColumn";
import { FooterSocialLinks } from "@/components/layout/main-footer/FooterSocialLinks";

export function MainContentFooter() {
  return (
    <footer className="mt-4 pt-6">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
        <div className="grid min-w-0 flex-1 grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          {FOOTER_LINK_GROUPS.map((group) => (
            <FooterLinkColumn key={group.title} group={group} />
          ))}
        </div>
        <FooterSocialLinks />
      </div>
      <FooterLegalRow />
    </footer>
  );
}