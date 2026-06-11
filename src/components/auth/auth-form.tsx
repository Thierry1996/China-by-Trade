"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Mail, Lock, User, Loader2 } from "lucide-react";
import { Input, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type Mode = "login" | "signup";

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const [busy, setBusy] = useState<string | null>(null);

  async function handleOAuth(provider: "google" | "linkedin") {
    setBusy(provider);
    try {
      // In production:
      //   import { signIn } from "next-auth/react";
      //   await signIn(provider, { callbackUrl: "/dashboard" });
      await new Promise((r) => setTimeout(r, 600));
      toast.info(
        `${provider === "google" ? "Google" : "LinkedIn"} OAuth needs credentials. Configure NextAuth and remove this stub.`,
      );
    } finally {
      setBusy(null);
    }
  }

  async function handleEmail(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy("email");
    const data = new FormData(e.currentTarget);
    const email = data.get("email") as string;
    try {
      // In production:
      //   await signIn("email", { email, callbackUrl: "/dashboard" });
      await new Promise((r) => setTimeout(r, 600));
      toast.success(
        mode === "signup"
          ? "Account created (demo). Wire NextAuth to persist."
          : "Magic link would be sent to " + email,
      );
      router.push("/dashboard");
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-2">
        <Button
          variant="outline"
          size="lg"
          className="w-full"
          onClick={() => handleOAuth("google")}
          disabled={busy !== null}
        >
          {busy === "google" ? <Loader2 size={16} className="animate-spin" /> : <GoogleIcon />}
          Continue with Google
        </Button>
        <Button
          variant="outline"
          size="lg"
          className="w-full"
          onClick={() => handleOAuth("linkedin")}
          disabled={busy !== null}
        >
          {busy === "linkedin" ? <Loader2 size={16} className="animate-spin" /> : <LinkedInIcon />}
          Continue with LinkedIn
        </Button>
      </div>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-white/10" />
        </div>
        <div className="relative flex justify-center text-[11px] uppercase tracking-widest">
          <span className="bg-card px-3 text-muted-foreground">or with email</span>
        </div>
      </div>

      <form onSubmit={handleEmail} className="space-y-4">
        {mode === "signup" && (
          <div className="space-y-1.5">
            <Label htmlFor="name">Full name</Label>
            <div className="relative">
              <User
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <Input id="name" name="name" placeholder="Jane Doe" className="pl-9" required />
            </div>
          </div>
        )}

        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <div className="relative">
            <Mail
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="you@company.com"
              className="pl-9"
              required
            />
          </div>
        </div>

        {mode === "login" && (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              <a href="#" className="text-xs text-primary hover:underline">
                Forgot?
              </a>
            </div>
            <div className="relative">
              <Lock
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                className="pl-9"
              />
            </div>
            <p className="text-[11px] text-muted-foreground">
              Or leave blank — we'll send a magic link.
            </p>
          </div>
        )}

        <Button size="lg" className="w-full" disabled={busy !== null}>
          {busy === "email" ? (
            <Loader2 size={16} className="animate-spin" />
          ) : null}
          {mode === "login" ? "Sign in" : "Create account"}
        </Button>
      </form>

      {mode === "signup" && (
        <p className="text-[11px] text-muted-foreground text-center leading-relaxed">
          By signing up you agree to our{" "}
          <a href="/legal/terms" className="underline">
            Terms
          </a>{" "}
          and{" "}
          <a href="/legal/privacy" className="underline">
            Privacy Policy
          </a>
          .
        </p>
      )}
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09a6.6 6.6 0 0 1 0-4.18V7.07H2.18a11 11 0 0 0 0 9.86l3.66-2.84z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"
      />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="#0A66C2">
      <path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 1 1 8.3 6.5a1.78 1.78 0 0 1-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0 0 13 14.19a.66.66 0 0 0 0 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 0 1 2.7-1.4c1.55 0 3.36.86 3.36 3.66z" />
    </svg>
  );
}
