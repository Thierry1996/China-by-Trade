import { MessageCircle } from "lucide-react";

export function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/8618534269871?text=Hi%20CBT%20%E2%80%94%20I%E2%80%99d%20like%20to%20source%20from%20China"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with CBT on WhatsApp"
      className="fixed bottom-6 right-6 z-40 size-14 rounded-full bg-emerald-500 hover:bg-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.4)] flex items-center justify-center transition-all hover:scale-105 group"
    >
      <MessageCircle size={22} className="text-white" />
      <span className="absolute right-full mr-3 whitespace-nowrap text-xs font-medium bg-background/90 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
        Chat on WhatsApp
      </span>
    </a>
  );
}
