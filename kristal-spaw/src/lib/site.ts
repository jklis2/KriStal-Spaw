export const business = {
  name: "KriStal-Spaw",
  legalName: "KriStal-Spaw Krzysztof Rączka",
  telephone: "+48 513 485 664",
  phoneHref: "tel:+48513485664",
  email: "krzysiekraczka08@gmail.com",
  address: {
    streetAddress: "ul. Pogodna 8",
    postalCode: "34-311",
    addressLocality: "Tresna",
  },
  /** Registration numbers as published in the terms of service. */
  taxId: "5532462086",
  regon: "544619907",
  /** The company's own Google Maps entry, the one embedded on the contact page. */
  mapUrl: "https://www.google.com/maps?cid=16160526444369126763",
  hours: [
    { label: "Poniedziałek–piątek", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:00", closes: "15:00" },
    { label: "Sobota", days: ["Saturday"], opens: "08:00", closes: "13:00" },
  ],
  regions: ["śląskie", "małopolskie"],
} as const;

export const siteOrigin = "https://www.kristal-spaw.pl";
export const siteUrl = (path: string) => new URL(path, siteOrigin).href;
