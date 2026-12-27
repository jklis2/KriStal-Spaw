"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const CONSENT_KEY = "cookie-consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(CONSENT_KEY)) setVisible(true);
  }, []);

  if (!visible) return null;

  const saveConsent = (value: "accepted" | "rejected") => {
    localStorage.setItem(CONSENT_KEY, value);
    setVisible(false);
  };

  return (
    <section
      aria-labelledby="cookie-heading"
      className="tone-deep fixed inset-x-3 bottom-3 z-50 max-h-[60svh] animate-[fade-in_0.4s_ease-out_1.2s_backwards] overflow-y-auto rounded-profile p-5 border border-line shadow-[0_12px_40px_rgb(0_0_0/0.3)] sm:left-auto sm:w-[27rem] sm:p-6"
    >
      <h3 id="cookie-heading" className="text-d4">Ta strona używa plików cookies</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Używamy plików cookies oraz podobnych technologii, aby zapewnić prawidłowe
        działanie strony, analizować ruch i dostosowywać treści do Twoich
        preferencji. Klikając &bdquo;Akceptuję&rdquo;, wyrażasz zgodę na
        wykorzystanie wszystkich plików cookies. Możesz odmówić zgody, klikając
        &bdquo;Odrzucam&rdquo; &ndash; w takim przypadku będą używane wyłącznie
        niezbędne pliki cookies. Więcej informacji znajdziesz w naszej{" "}
        <Link href="/polityka-prywatnosci" className="text-ink underline underline-offset-2">Polityce Prywatności</Link>{" "}
        oraz{" "}
        <Link href="/regulamin" className="text-ink underline underline-offset-2">Regulaminie</Link>
        .
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <button type="button" onClick={() => saveConsent("accepted")} className="btn btn-primary min-h-11 px-4 py-2 text-sm">
          Akceptuję
        </button>
        <button type="button" onClick={() => saveConsent("rejected")} className="btn btn-secondary min-h-11 px-4 py-2 text-sm">
          Odrzucam
        </button>
      </div>
    </section>
  );
}
