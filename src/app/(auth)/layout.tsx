import Link from "next/link";
import { Logo } from "@/components/brand/logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen flex flex-col bg-background">
      <div className="fixed inset-0 -z-10 grid-bg opacity-30 pointer-events-none" />
      <div className="fixed inset-x-0 top-0 h-[60vh] -z-10 bg-radial-glow pointer-events-none" />

      <header className="container py-6 flex items-center justify-between">
        <Logo size="md" showSubtext={false} />
        <Link
          href="/"
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          ← Back to site
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        {children}
      </main>

      <footer className="container py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} China By Trade. Guangzhou.
      </footer>
    </div>
  );
}
