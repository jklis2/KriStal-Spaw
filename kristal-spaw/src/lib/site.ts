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
  hours: [
    { label: "Poniedziałek–piątek", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "16:00" },
    { label: "Sobota", days: ["Saturday"], opens: "09:00", closes: "14:00" },
  ],
  regions: ["śląskie", "małopolskie"],
} as const;

export const siteOrigin = "https://www.kristal-spaw.pl";
export const siteUrl = (path: string) => new URL(path, siteOrigin).href;
