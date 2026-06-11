import Link from "next/link";
import { Instagram, Facebook, Youtube, Linkedin } from "lucide-react";
import { cn } from "@/lib/utils";

export const SOCIAL = [
  { href: "https://instagram.com/chinabytrade", label: "Instagram", Icon: Instagram },
  { href: "https://facebook.com/chinabytrade", label: "Facebook", Icon: Facebook },
  { href: "https://threads.net/@chinabytrade", label: "Threads", Icon: ThreadsIcon },
  { href: "https://tiktok.com/@chinabytrade", label: "TikTok", Icon: TikTokIcon },
  { href: "https://youtube.com/@chinabytrade", label: "YouTube", Icon: Youtube },
  { href: "https://linkedin.com/company/chinabytrade", label: "LinkedIn", Icon: Linkedin },
];

export function SocialLinks({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {SOCIAL.map(({ href, label, Icon }) => (
        <Link
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="size-10 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-foreground/70 hover:text-primary hover:border-primary/40 hover:bg-primary/10 transition-all"
        >
          <Icon size={16} />
        </Link>
      ))}
    </div>
  );
}

function TikTokIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V8.31a8.16 8.16 0 0 0 4.77 1.52V6.38a4.85 4.85 0 0 1-1.84-.31z" />
    </svg>
  );
}

function ThreadsIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.34 11.18a8.7 8.7 0 0 0-.32-.14c-.19-3.49-2.1-5.49-5.3-5.51h-.05c-1.92 0-3.51.82-4.5 2.31l1.76 1.21c.74-1.12 1.9-1.36 2.74-1.36h.03c1.05.01 1.84.31 2.36.91.38.43.62 1.03.74 1.79-.91-.15-1.89-.2-2.93-.14-2.94.17-4.83 1.88-4.7 4.27.06 1.21.66 2.25 1.68 2.93.86.57 1.97.85 3.12.79 1.52-.08 2.71-.66 3.55-1.71.63-.79 1.04-1.81 1.21-3.09.7.42 1.22.98 1.51 1.65.49 1.14.52 3.01-1 4.53-1.34 1.34-2.94 1.91-5.36 1.93-2.69-.02-4.72-.88-6.04-2.56C5.6 17.46 5 15.36 4.97 12c.03-3.36.63-5.46 1.92-7.06 1.32-1.68 3.35-2.54 6.04-2.56 2.71.02 4.78.88 6.15 2.57.67.83 1.18 1.87 1.51 3.08l1.99-.53c-.41-1.49-1.04-2.78-1.91-3.85C18.94 1.51 16.37.42 13.04.4h-.01c-3.34.02-5.91 1.11-7.66 3.25C3.79 5.66 3 8.59 3 12v.01c0 3.41.79 6.34 2.37 8.34 1.74 2.13 4.32 3.22 7.66 3.25h.01c2.96-.02 5.05-.8 6.78-2.52 2.25-2.25 2.19-5.07 1.45-6.8-.53-1.24-1.55-2.25-2.92-2.92zm-5.47 5.36c-1.27.07-2.59-.5-2.65-1.74-.05-.92.65-1.95 2.73-2.07.24-.01.47-.02.7-.02.76 0 1.46.07 2.1.21-.24 2.98-1.64 3.55-2.88 3.62z" />
    </svg>
  );
}
