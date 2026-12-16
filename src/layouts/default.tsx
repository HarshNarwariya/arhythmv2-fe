import { AppHeader } from "@/components/layout/header";

export default function DefaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-background text-foreground relative flex min-h-screen flex-col">
      <AppHeader />
      <main className="mx-auto w-full max-w-7xl flex-grow px-4 py-8 md:px-6">
        {children}
      </main>
      <footer className="text-muted w-full flex items-center justify-center py-3 text-sm">
        © {new Date().getFullYear()} ARHYTHM
      </footer>
    </div>
  );
}
