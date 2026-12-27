export interface ServiceItem {
  title: string;
  href: string;
  linkText: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const servicesItems: ServiceItem[] = [
  {
    title: "Bramy",
    href: "/oferta#bramy",
    linkText: "Zobacz bramy na wymiar",
    description: "Solidne bramy przesuwne i skrzydłowe, dopasowane do Twojej posesji.",
    image: "/portfolio/realizacja_31/WhatsApp Image 2026-09-11 at 18.59.06 (1).webp",
    imageAlt: "Brama przesuwna z furtką i poziomym wypełnieniem",
  },
  {
    title: "Ogrodzenia",
    href: "/oferta#ogrodzenia",
    linkText: "Zobacz ogrodzenia systemowe",
    description: "Trwałe ogrodzenia frontowe i nowoczesne systemy ogrodzeniowe.",
    image: "/portfolio/realizacja_9/WhatsApp Image 2026-09-11 at 18.51.01.webp",
    imageAlt: "Ogrodzenie frontowe z poziomym wypełnieniem",
  },
  {
    title: "Balustrady",
    href: "/oferta#balustrady",
    linkText: "Zobacz rodzaje balustrad",
    description: "Szklane, francuskie oraz metalowe z poręczą drewnianą, dopasowane do wnętrz i przestrzeni zewnętrznych.",
    image: "/portfolio/realizacja_43/WhatsApp Image 2026-12-20 at 12.24.18 (2).jpeg",
    imageAlt: "Balustrada typu harfa przy schodach",
  },
];
