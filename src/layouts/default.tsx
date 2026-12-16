import { Navbar } from "@/components/navbar";

export default function DefaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-background text-foreground relative flex h-screen flex-col">
      <Navbar />
      <main className="container mx-auto max-w-7xl px-6 flex-grow pt-16">
        {children}
      </main>
      <footer className="text-muted w-full flex items-center justify-center py-3 text-sm">
        © {new Date().getFullYear()} ARHYTHM
      </footer>
    </div>
  );
}
