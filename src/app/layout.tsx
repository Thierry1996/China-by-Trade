import type { Metadata } from "next";
import { Inter, Space_Grotesk, Playfair_Display } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CBT — China By Trade | B2B Sourcing From Guangzhou",
    template: "%s | CBT — China By Trade",
  },
  description:
    "Foreign-owned B2B sourcing company helping buyers across Africa, Europe and South America source leather goods, textiles, kitchen & garden appliances, agricultural machinery, renewable energy systems, and consumer electronics directly from trusted Chinese manufacturers.",
  keywords: [
    "China sourcing",
    "B2B sourcing China",
    "Guangzhou sourcing agent",
    "import from China",
    "Alibaba sourcing",
    "Africa import China",
    "Europe import China",
    "South America import China",
  ],
  openGraph: {
    title: "CBT — China By Trade",
    description: "Source directly from trusted Chinese manufacturers.",
    url: "https://chinabytrade.com",
    siteName: "China By Trade",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${playfair.variable}`}
    >
      <body className="font-sans">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
          <Toaster theme="dark" position="top-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
