import { Typography } from "@heroui/react";

type BrowsePageHeaderProps = {
  title: string;
};

export function BrowsePageHeader({ title }: BrowsePageHeaderProps) {
  return (
    <header className="mb-8">
      <Typography className="text-2xl font-bold tracking-tight" type="body-sm">
        {title}
      </Typography>
    </header>
  );
}