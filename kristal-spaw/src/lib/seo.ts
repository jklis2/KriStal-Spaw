import type { Metadata } from "next";
import { business, siteUrl } from "@/lib/site";

const weldingPhoto = {
  url: "/images/weldingHero.webp",
  alt: "Spawanie metalu",
  width: 2560,
  height: 1707,
};

export const pages = {
  "/": {
    title: "Usługi spawalnicze i ślusarskie",
    description: "KriStal-Spaw z Tresnej wykonuje bramy, ogrodzenia, balustrady i konstrukcje stalowe na wymiar. Działamy w województwach śląskim i małopolskim.",
    image: weldingPhoto,
  },
  "/oferta": {
    title: "Bramy, ogrodzenia i balustrady na wymiar",
    description: "Bramy przesuwne i dwuskrzydłowe, ogrodzenia systemowe, balustrady i indywidualne projekty stalowe. Sprawdź ofertę KriStal-Spaw z montażem.",
    image: { url: "/offer/brama_przesuwna.webp", alt: "Brama przesuwna", width: 2048, height: 921 },
  },
  "/galeria": {
    title: "Galeria realizacji bram, ogrodzeń i balustrad",
    description: "Zobacz zdjęcia realizacji KriStal-Spaw: bram przesuwnych i dwuskrzydłowych, ogrodzeń, balustrad i indywidualnych projektów stalowych.",
    image: { url: "/galleryPreview/brama_ogrodzenie.webp", alt: "Brama dwuskrzydłowa z ogrodzeniem frontowym", width: 2048, height: 921 },
  },
  "/faq": {
    title: "Pytania o wycenę, montaż i realizację",
    description: "Sprawdź, jak uzyskać bezpłatną wycenę, od czego zależy termin realizacji i gdzie KriStal-Spaw wykonuje usługi z montażem.",
    image: weldingPhoto,
  },
  "/kontakt": {
    title: "Kontakt i wycena w Tresnej",
    description: "Skontaktuj się z KriStal-Spaw w sprawie bezpłatnej wyceny. Sprawdź telefon, adres w Tresnej, godziny otwarcia i mapę dojazdu.",
    image: weldingPhoto,
  },
  "/blog": {
    title: "Blog",
    description: "Blog KriStal-Spaw. Artykuły i poradniki są w przygotowaniu.",
    image: weldingPhoto,
    noIndex: true,
  },
  "/regulamin": {
    title: "Regulamin serwisu",
    description: "Regulamin korzystania z serwisu KriStal-Spaw, w tym zasady kontaktu i składania reklamacji.",
    image: weldingPhoto,
  },
  "/polityka-prywatnosci": {
    title: "Polityka prywatności",
    description: "Informacje o przetwarzaniu danych osobowych, plikach cookies i prawach użytkowników serwisu KriStal-Spaw.",
    image: weldingPhoto,
  },
} satisfies Record<string, { title: string; description: string; image: { url: string; alt: string; width: number; height: number }; noIndex?: boolean }>;

export type PagePath = keyof typeof pages;

export function pageMetadata(path: PagePath): Metadata {
  const page = pages[path];
  const title = `${page.title} | ${business.name}`;
  return {
    title,
    description: page.description,
    alternates: { canonical: path },
    robots: "noIndex" in page && page.noIndex
      ? { index: false, follow: true }
      : { "max-image-preview": "large" },
    openGraph: {
      type: "website",
      locale: "pl_PL",
      siteName: business.name,
      title,
      description: page.description,
      url: siteUrl(path),
      images: [page.image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: page.description,
      images: [page.image],
    },
  };
}

export const businessId = siteUrl("/#localbusiness");
export const websiteId = siteUrl("/#website");

export function webPage(path: PagePath, type = "WebPage") {
  return {
    "@type": type,
    "@id": siteUrl(`${path}#webpage`),
    url: siteUrl(path),
    name: pages[path].title,
    description: pages[path].description,
    inLanguage: "pl-PL",
    isPartOf: { "@id": websiteId },
    about: { "@id": businessId },
  };
}
