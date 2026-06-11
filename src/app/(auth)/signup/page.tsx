import Link from "next/link";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata = { title: "Create Account" };

export default function SignupPage() {
  return (
    <div className="w-full max-w-md">
      <div className="text-center mb-8">
        <h1 className="font-display text-3xl font-bold tracking-tight">
          Start sourcing smarter
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Create your free CBT account. No credit card required.
        </p>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-2xl p-8">
        <AuthForm mode="signup" />
      </div>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already registered?{" "}
        <Link href="/login" className="text-primary font-medium hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
