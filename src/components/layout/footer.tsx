import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { SocialLinks } from "./social-links";

const COLUMNS = [
  {
    title: "Services",
    links: [
      { label: "Product Sourcing", href: "/services/sourcing" },
      { label: "Quality Assurance", href: "/services/quality" },
      { label: "Supply Chain Rep", href: "/services/supply-chain" },
      { label: "Logistics", href: "/services/logistics" },
      { label: "Retainer Plans", href: "/services/retainer" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Testimonials", href: "/testimonials" },
      { label: "Consultation", href: "/consultation" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/legal/privacy" },
      { label: "Terms of Service", href: "/legal/terms" },
      { label: "Cookie Policy", href: "/legal/cookies" },
      { label: "GDPR", href: "/legal/gdpr" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-white/10 bg-background/60">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="container relative pt-20 pb-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-6">
            <Logo size="lg" />
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              Foreign-owned B2B sourcing company connecting buyers across Africa, Europe
              and South America with trusted Chinese manufacturers since day one.
            </p>
            <SocialLinks />
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-sm font-semibold mb-5 tracking-wide uppercase text-foreground/90">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 grid md:grid-cols-3 gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-3">
            <MapPin size={16} className="text-primary" />
            Guangzhou, China — Global HQ
          </div>
          <div className="flex items-center gap-3">
            <Phone size={16} className="text-primary" />
            <a href="tel:+8618534269871" className="hover:text-foreground">
              +86 185 3426 9871
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Mail size={16} className="text-primary" />
            <a href="mailto:hello@chinabytrade.com" className="hover:text-foreground">
              hello@chinabytrade.com
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} China By Trade. All rights reserved.</span>
          <span>Sourcing without borders.</span>
        </div>
      </div>
    </footer>
  );
}
