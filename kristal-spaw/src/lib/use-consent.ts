import { useSyncExternalStore } from "react";
import { areSettingsOpen, getConsent, isMapAllowed, subscribeToConsent } from "@/lib/consent";

/** undefined on the server and during hydration, when the decision is not known yet. */
export function useConsent() {
  return useSyncExternalStore(subscribeToConsent, getConsent, () => undefined);
}

export function useConsentSettingsOpen() {
  return useSyncExternalStore(subscribeToConsent, areSettingsOpen, () => false);
}

export function useMapAllowed() {
  return useSyncExternalStore(subscribeToConsent, isMapAllowed, () => false);
}
