"use client";

import { useEffect } from "react";
import Link from "next/link";
import "./globals.css";
import { DEFAULT_THEME, THEME_KEY } from "@/lib/theme";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Global application error:', error);
  }, [error]);

  // This page replaces the root layout, so the stored theme has to be applied here as well.
  useEffect(() => {
    document.documentElement.dataset.theme = localStorage.getItem(THEME_KEY) ?? DEFAULT_THEME;
  }, []);

  return (
    <html lang="pl" data-theme={DEFAULT_THEME} suppressHydrationWarning>
      <body>
        <main className="shell flex min-h-screen flex-col items-start justify-center py-16">
          <h1 className="text-d1">Wystąpił błąd krytyczny</h1>
          <p className="mb-9 mt-6 max-w-[52ch] text-lead text-muted">
            Przepraszamy, ale aplikacja napotkała nieoczekiwany problem. Nasz zespół został powiadomiony.
          </p>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={reset} className="btn btn-primary">Spróbuj ponownie</button>
            <Link href="/" className="btn btn-secondary">Strona główna</Link>
          </div>
        </main>
      </body>
    </html>
  );
}
