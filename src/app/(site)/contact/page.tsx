import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { SocialLinks } from "@/components/layout/social-links";

export const metadata = { title: "Contact" };

const CHANNELS = [
  {
    icon: MapPin,
    title: "Guangzhou HQ",
    body: "Tianhe District, Guangzhou, Guangdong 510000, China",
  },
  {
    icon: Phone,
    title: "Phone",
    body: "+86 185 3426 9871",
    href: "tel:+8618534269871",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    body: "Chat with a sourcing agent — 9am to 9pm CST",
    href: "https://wa.me/8618534269871",
  },
  {
    icon: Mail,
    title: "Email",
    body: "hello@chinabytrade.com",
    href: "mailto:hello@chinabytrade.com",
  },
];

export default function ContactPage() {
  return (
    <div className="pb-24">
      <section className="py-20">
        <div className="container max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-4">
            Contact
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight">
            Talk to a real agent in <span className="gradient-text">Guangzhou</span>.
          </h1>

          <div className="mt-16 grid lg:grid-cols-2 gap-12">
            <div className="space-y-4">
              {CHANNELS.map(({ icon: Icon, title, body, href }) => {
                const Wrap = ({ children }: { children: React.ReactNode }) =>
                  href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="block group"
                    >
                      {children}
                    </a>
                  ) : (
                    <div>{children}</div>
                  );

                return (
                  <Wrap key={title}>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 flex gap-5 group-hover:border-primary/40 transition-colors">
                      <div className="size-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                        <Icon size={20} className="text-primary" />
                      </div>
                      <div>
                        <h3 className="font-display font-semibold">{title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{body}</p>
                      </div>
                    </div>
                  </Wrap>
                );
              })}

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <h3 className="font-display font-semibold mb-3">Follow us</h3>
                <SocialLinks />
              </div>

              <div className="rounded-2xl border border-white/10 overflow-hidden h-64 bg-white/[0.03]">
                <iframe
                  title="CBT Guangzhou HQ"
                  src="https://www.google.com/maps?q=Tianhe+District+Guangzhou&output=embed"
                  className="w-full h-full grayscale contrast-125"
                  loading="lazy"
                />
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
