import type { Metadata } from "next";
import { Big_Shoulders_Display, Instrument_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { siteOrigin } from "@/lib/site";
import { DEFAULT_THEME, themeInitScript } from "@/lib/theme";
import CookieBanner from "@/components/ui/CookieBanner";
import Clarity from "@/components/Clarity";
import Analytics from "@/components/Analytics";

const display = Big_Shoulders_Display({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
  display: "swap",
});

const text = Instrument_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-text",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The head script may change data-theme before hydration.
    <html
      lang="pl"
      data-theme={DEFAULT_THEME}
      className={`${display.variable} ${text.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <Clarity />
        <Analytics />
        <a
          href="#tresc"
          className="btn btn-primary fixed left-4 top-3 z-[60] -translate-y-24 focus:translate-y-0"
        >
          Przejdź do treści
        </a>
        <Navbar />
        <main id="tresc" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
