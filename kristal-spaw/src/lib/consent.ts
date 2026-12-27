export type Consent = "accepted" | "rejected";

export const CONSENT_KEY = "cookie-consent";
/** Set when a visitor allows the map alone, without analytics. */
export const MAP_CONSENT_KEY = "map-consent";

const TRACKING_COOKIE = /^(_ga(_.*)?|_gid|_gat.*|_gcl_.*|_clck|_clsk|_cltk)$/;

type TrackedWindow = Window & {
  gtag?: unknown;
  clarity?: (...args: unknown[]) => void;
  [disableFlag: `ga-disable-${string}`]: boolean;
};

const listeners = new Set<() => void>();
/** Used only when the browser blocks storage; the choice then lasts until the page is reloaded. */
let unsavedConsent: Consent | null = null;
let unsavedMapConsent = false;
let settingsOpen = false;

const notifyAll = () => listeners.forEach((notify) => notify());

/** The visitor's decision, or null while there is none. Nothing may track before it says "accepted". */
export function getConsent(): Consent | null {
  try {
    const stored = localStorage.getItem(CONSENT_KEY);
    return stored === "accepted" || stored === "rejected" ? stored : unsavedConsent;
  } catch {
    return unsavedConsent;
  }
}

/** Google Maps may load after consent to everything, or after consent given at the map itself. */
export function isMapAllowed() {
  if (getConsent() === "accepted") return true;
  try {
    return localStorage.getItem(MAP_CONSENT_KEY) === "accepted" || unsavedMapConsent;
  } catch {
    return unsavedMapConsent;
  }
}

export function allowMap() {
  unsavedMapConsent = true;
  try {
    localStorage.setItem(MAP_CONSENT_KEY, "accepted");
  } catch {
    // Kept in memory instead.
  }
  notifyAll();
}

/** Expires first-party analytics cookies. They may be set on this host or on any parent domain. */
export function clearTrackingCookies() {
  const labels = location.hostname.split(".");
  const domains = labels.map((_, index) => labels.slice(index).join("."));

  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (!TRACKING_COOKIE.test(name)) continue;
    const expired = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    document.cookie = expired;
    for (const domain of domains) document.cookie = `${expired}; domain=${domain}`;
  }
}

/** Loaded scripts cannot be unloaded, so they are switched off and the page starts again without them. */
function stopTracking() {
  const page = window as unknown as TrackedWindow;
  const wasTracking = Boolean(page.gtag || page.clarity);

  if (wasTracking) {
    page[`ga-disable-${process.env.NEXT_PUBLIC_GA_ID}`] = true;
    // Clarity would send its last batch while stopping. The page is about to reload, so nothing else needs these.
    navigator.sendBeacon = () => true;
    XMLHttpRequest.prototype.send = () => {};
    page.clarity?.("stop");
  }
  clearTrackingCookies();
  if (wasTracking) location.reload();
}

function applyConsent() {
  notifyAll();
  if (getConsent() !== "accepted") stopTracking();
}

export function setConsent(consent: Consent) {
  unsavedConsent = consent;
  // Either answer covers the map too, so a separate permission no longer applies.
  unsavedMapConsent = false;
  try {
    localStorage.removeItem(MAP_CONSENT_KEY);
    localStorage.setItem(CONSENT_KEY, consent);
  } catch {
    // Kept in memory instead.
  }
  settingsOpen = false;
  applyConsent();
}

export const areSettingsOpen = () => settingsOpen;

/** Shows the cookie banner again, so the decision can be changed. */
export function openConsentSettings() {
  settingsOpen = true;
  notifyAll();
}

export function subscribeToConsent(notify: () => void) {
  listeners.add(notify);
  // The first listener also watches for a decision made in another tab.
  if (listeners.size === 1) window.addEventListener("storage", syncTabs);
  return () => {
    listeners.delete(notify);
    if (listeners.size === 0) window.removeEventListener("storage", syncTabs);
  };
}

function syncTabs(event: StorageEvent) {
  if (event.key === MAP_CONSENT_KEY) {
    unsavedMapConsent = false;
    notifyAll();
    return;
  }
  if (event.key !== CONSENT_KEY && event.key !== null) return;
  unsavedConsent = null;
  unsavedMapConsent = false;
  applyConsent();
}
