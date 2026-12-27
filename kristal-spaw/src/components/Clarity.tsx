"use client";

import Script from "next/script";
import { useConsent } from "@/lib/use-consent";

export default function Clarity() {
  const consent = useConsent();
  const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID;

  if (!CLARITY_ID || consent !== "accepted") return null;

  return (
    <Script id="clarity-script" strategy="afterInteractive">
      {`
        (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
        })(window, document, "clarity", "script", "${CLARITY_ID}");
        // Clarity sets no cookies for visitors from the EEA until it is told about their consent.
        window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
      `}
    </Script>
  );
}
