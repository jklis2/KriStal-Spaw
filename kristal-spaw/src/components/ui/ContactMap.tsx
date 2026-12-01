"use client";

import { useEffect, useRef, useState } from "react";
import { FaMapMarkedAlt } from "react-icons/fa";

export default function ContactMap() {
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

  return (
    <div
      ref={mapContainerRef}
      className="rounded-lg overflow-hidden border transition-all duration-300 bg-white border-gray-200 hover:border-weldingRed/30 shadow-sm"
      aria-label="Mapa lokalizacji firmy KriStal-Spaw"
    >
      <div className="aspect-[21/9] relative">
        {shouldLoadMap ? (
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5156.889898578675!2d19.212404945663295!3d49.740071191372664!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47169d60ef992f79%3A0xe045b92dd3eda56b!2sKriStal-Spaw%20Krzysztof%20R%C4%85czka!5e0!3m2!1spl!2spl!4v1779439707769!5m2!1spl!2spl"
            title="Mapa dojazdu do KriStal-Spaw"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0"
          />
        ) : (
          <div
            className="absolute inset-0 flex items-center justify-center bg-gray-100"
            aria-hidden="true"
          >
            <FaMapMarkedAlt className="text-weldingRed text-4xl animate-pulse" />
          </div>
        )}
      </div>
    </div>
  );
}
