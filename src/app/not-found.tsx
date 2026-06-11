import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/brand/logo";

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex items-center justify-center px-4">
      <div className="fixed inset-0 -z-10 grid-bg opacity-30 pointer-events-none" />
      <div className="fixed inset-x-0 top-0 h-[60vh] -z-10 bg-radial-glow pointer-events-none" />
      <div className="text-center max-w-md">
        <Logo size="lg" />
        <h1 className="mt-12 font-display text-7xl font-bold gradient-text">404</h1>
        <p className="mt-4 text-lg font-display font-semibold">Container not found.</p>
        <p className="mt-2 text-muted-foreground">
          The page you're looking for isn't on this trade route.
        </p>
        <div className="mt-8 flex gap-3 justify-center">
          <Button asChild>
            <Link href="/">Back to home</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/consultation">Talk to us</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
