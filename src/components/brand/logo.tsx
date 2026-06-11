import { cn } from "@/lib/utils";
import Link from "next/link";

interface LogoProps {
  className?: string;
  showSubtext?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
}

const sizes = {
  sm: { main: "text-xl", sub: "text-[8px]" },
  md: { main: "text-2xl", sub: "text-[10px]" },
  lg: { main: "text-4xl", sub: "text-xs" },
  xl: { main: "text-6xl", sub: "text-sm" },
};

export function Logo({ className, showSubtext = true, size = "md" }: LogoProps) {
  const s = sizes[size];
  return (
    <Link href="/" className={cn("inline-flex flex-col leading-none group", className)}>
      <span
        className={cn(
          "font-serif font-black tracking-[0.18em] gradient-text",
          "transition-all group-hover:tracking-[0.22em]",
          s.main,
        )}
      >
        CBT
      </span>
      {showSubtext && (
        <span
          className={cn(
            "font-serif font-bold tracking-[0.3em] uppercase text-foreground/70 mt-1",
            s.sub,
          )}
        >
          China By Trade
        </span>
      )}
    </Link>
  );
}
