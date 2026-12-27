"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { clearTrackingCookies, setConsent, type Consent } from "@/lib/consent";
import { useConsent, useConsentSettingsOpen } from "@/lib/use-consent";

/** Asks for the first decision, and comes back from the footer when the visitor wants to change it. */
export default function CookieBanner() {
  const consent = useConsent();
  const reopened = useConsentSettingsOpen();
  const banner = useRef<HTMLElement>(null);

  // Removes cookies left from before the decision was respected.
  useEffect(() => {
    if (consent === null || consent === "rejected") clearTrackingCookies();
  }, [consent]);

  useEffect(() => {
    if (reopened) banner.current?.focus();
  }, [reopened]);

  if (consent !== null && !reopened) return null;

  const decide = (decision: Consent) => {
    setConsent(decision);
    if (reopened) document.getElementById("cookie-settings")?.focus();
  };

  return (
    <section
      ref={banner}
      tabIndex={-1}
      aria-labelledby="cookie-heading"
      className={`${reopened ? "" : "animate-[fade-in_0.4s_ease-out_1.2s_backwards]"} tone-deep fixed inset-x-3 bottom-3 z-50 max-h-[60svh] overflow-y-auto rounded-profile p-5 border border-line shadow-[0_12px_40px_rgb(0_0_0/0.3)] sm:left-auto sm:w-[27rem] sm:p-6`}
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
        <button type="button" aria-pressed={reopened ? consent === "accepted" : undefined} onClick={() => decide("accepted")} className="btn btn-primary min-h-11 px-4 py-2 text-sm">
          Akceptuję
        </button>
        <button type="button" aria-pressed={reopened ? consent === "rejected" : undefined} onClick={() => decide("rejected")} className="btn btn-secondary min-h-11 px-4 py-2 text-sm">
          Odrzucam
        </button>
      </div>
    </section>
  );
}
