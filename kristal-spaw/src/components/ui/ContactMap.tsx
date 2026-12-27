"use client";

import { useEffect, useRef, useState } from "react";
import { allowMap } from "@/lib/consent";
import { business } from "@/lib/site";
import { useMapAllowed } from "@/lib/use-consent";

const { address, mapUrl } = business;

/** A closed gate in place of the map. Nothing is requested from Google until the visitor opens it. */
function ClosedMap({ onOpen }: { onOpen: () => void }) {
  return (
    <div className="absolute inset-0 flex flex-col gap-[var(--slat-gap)] bg-[rgb(var(--deep-bg))]">
      <div className="slat flex-1" aria-hidden="true" />
      <p className="slat slat-body py-5 font-display text-d2 font-semibold">
        {address.streetAddress}, <span className="whitespace-nowrap">{address.postalCode} {address.addressLocality}</span>
      </p>
      <p className="slat slat-body py-4 text-muted">
        <span className="block max-w-[60ch]">Mapa wczytuje się z serwerów Google, które mogą zapisać pliki cookies.</span>
      </p>
      <div className="slat slat-body flex flex-wrap items-center gap-x-8 gap-y-4 py-5">
        <button type="button" onClick={onOpen} className="btn btn-primary">Zgadzam się, pokaż mapę</button>
        <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="link">Otwórz w Mapach Google</a>
      </div>
      <div className="slat flex-1" aria-hidden="true" />
    </div>
  );
}

export default function ContactMap() {
  const isAllowed = useMapAllowed();
  const [isOpening, setIsOpening] = useState(false);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mapContainer = mapContainerRef.current;

    if (!mapContainer) {
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      setShouldLoadMap(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: "100px" }
    );

    observer.observe(mapContainer);

    return () => observer.disconnect();
  }, []);

  const openMap = () => {
    allowMap();
    setIsOpening(true);
    mapContainerRef.current?.focus({ preventScroll: true });
  };

  return (
    <div
      ref={mapContainerRef}
      tabIndex={-1}
      className="relative h-[clamp(26rem,62svh,40rem)] overflow-hidden bg-surface outline-none"
      role="region"
      aria-label="Mapa lokalizacji firmy KriStal-Spaw"
    >
      {!isAllowed && <ClosedMap onOpen={openMap} />}
      {isAllowed && shouldLoadMap && (
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5156.889898578675!2d19.212404945663295!3d49.740071191372664!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47169d60ef992f79%3A0xe045b92dd3eda56b!2sKriStal-Spaw%20Krzysztof%20R%C4%85czka!5e0!3m2!1spl!2spl!4v1779439707769!5m2!1spl!2spl"
          title="Mapa dojazdu do KriStal-Spaw"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 [filter:grayscale(0.85)_contrast(0.95)] dark:[filter:invert(0.88)_hue-rotate(180deg)_grayscale(0.7)]"
        />
      )}
      {isAllowed && isOpening && (
        <div className="gate-leaf pointer-events-none" aria-hidden="true">
          {Array.from({ length: 5 }, (_, index) => <div key={index} className="slat flex-1" />)}
        </div>
      )}
    </div>
  );
}
