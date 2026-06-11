import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div className="fixed inset-0 -z-10 grid-bg opacity-40 pointer-events-none" />
      <div className="fixed inset-x-0 top-0 h-[60vh] -z-10 bg-radial-glow pointer-events-none" />
      <Navbar />
      <main className="pt-20">{children}</main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
