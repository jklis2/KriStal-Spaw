import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { siteOrigin } from "@/lib/site";
import { DEFAULT_THEME, themeInitScript } from "@/lib/theme";
import CookieBanner from "@/components/ui/CookieBanner";
import Clarity from "@/components/Clarity";
import Analytics from "@/components/Analytics";
import RevealFallback from "@/components/RevealFallback";
import JsonLd from "@/components/JsonLd";
import { siteGraph } from "@/lib/seo";

// Google Fonts replaced this family with one that has different metrics, and
// Next.js no longer lists it. These are the original files (SIL OFL 1.1).
const display = localFont({
  src: "../fonts/big-shoulders-display-latin.woff2",
  weight: "100 900",
  variable: "--font-display",
  display: "swap",
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

const displayExt = localFont({
  src: "../fonts/big-shoulders-display-latin-ext.woff2",
  weight: "100 900",
  variable: "--font-display-ext",
  display: "swap",
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
    },
  ],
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
      className={`${display.variable} ${displayExt.variable} ${text.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <JsonLd graph={siteGraph} />
        <RevealFallback />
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
