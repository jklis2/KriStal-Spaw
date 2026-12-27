"use client";

import { openConsentSettings } from "@/lib/consent";

export default function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" id="cookie-settings" onClick={openConsentSettings} className={className}>
      Ustawienia cookies
    </button>
  );
}
