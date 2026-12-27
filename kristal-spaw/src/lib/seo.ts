import type { Metadata } from "next";
import { publishedArticles } from "@/consts/guideArticles";
import { business, siteUrl } from "@/lib/site";

interface PageInfo {
  title: string;
  description: string;
  image: { url: string; alt: string; width: number; height: number; type?: string };
}

// 1200 × 630 JPEG crops of the site's own photographs; some social networks reject WebP and large files.
const shareImage = (name: string, alt: string) => ({ url: `/og/${name}.jpg`, alt, width: 1200, height: 630, type: "image/jpeg" });
const weldingPhoto = shareImage("spawanie", "Spawanie metalu");

export const pages = {
  "/": {
    title: "Usługi spawalnicze i ślusarskie, Tresna",
    description: "KriStal-Spaw z Tresnej wykonuje bramy, ogrodzenia, balustrady i konstrukcje stalowe na wymiar. Działamy w województwach śląskim i małopolskim.",
    image: weldingPhoto,
  },
  "/oferta": {
    title: "Bramy, ogrodzenia i balustrady na wymiar",
    description: "Bramy przesuwne i dwuskrzydłowe, ogrodzenia systemowe, balustrady i indywidualne projekty stalowe. Sprawdź ofertę KriStal-Spaw z montażem.",
    image: shareImage("brama-przesuwna", "Brama przesuwna"),
  },
  "/galeria": {
    title: "Galeria realizacji bram, ogrodzeń i balustrad",
    description: "Zobacz zdjęcia realizacji KriStal-Spaw: bram przesuwnych i dwuskrzydłowych, ogrodzeń, balustrad i indywidualnych projektów stalowych.",
    image: shareImage("brama-ogrodzenie", "Brama dwuskrzydłowa z ogrodzeniem frontowym"),
  },
  "/poradnik": {
    title: "Poradnik: bramy, ogrodzenia i konstrukcje",
    description: "Praktyczne wskazówki i porady dotyczące wyboru, montażu oraz pielęgnacji bram, ogrodzeń i konstrukcji metalowych.",
    image: shareImage("brama-ogrodzenie", "Brama dwuskrzydłowa z ogrodzeniem frontowym"),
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
} satisfies Record<string, PageInfo>;

export type PagePath = keyof typeof pages;

/** The guide joins the search index and the sitemap together with its first finished article. */
export const isIndexable = (path: PagePath) => path !== "/poradnik" || publishedArticles.length > 0;

export function buildMetadata(path: string, page: PageInfo, isIndexable = true): Metadata {
  const title = `${page.title} | ${business.name}`;
  return {
    title,
    description: page.description,
    alternates: { canonical: path },
    robots: isIndexable ? { "max-image-preview": "large" } : { index: false, follow: true },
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

export const pageMetadata = (path: PagePath) => buildMetadata(path, pages[path], isIndexable(path));

export const businessId = siteUrl("/#localbusiness");
export const websiteId = siteUrl("/#website");
export const catalogId = siteUrl("/oferta#catalog");
export const serviceArea = business.regions.map((region) => ({
  "@type": "AdministrativeArea",
  name: `województwo ${region}`,
}));

/** Published on every page, so each document identifies the company on its own. */
export const siteGraph = [
  {
    "@type": "WebSite",
    "@id": websiteId,
    url: siteUrl("/"),
    name: business.name,
    alternateName: business.legalName,
    inLanguage: "pl-PL",
    publisher: { "@id": businessId },
  },
  {
    "@type": "HomeAndConstructionBusiness",
    "@id": businessId,
    name: business.name,
    legalName: business.legalName,
    description: "Usługi spawalnicze i ślusarskie. Bramy, ogrodzenia, balustrady i konstrukcje stalowe na wymiar.",
    url: siteUrl("/"),
    logo: siteUrl("/logo.svg"),
    image: [weldingPhoto.url, pages["/oferta"].image.url, pages["/galeria"].image.url].map(siteUrl),
    telephone: business.telephone,
    email: business.email,
    taxID: business.taxId,
    identifier: { "@type": "PropertyValue", propertyID: "REGON", value: business.regon },
    address: {
      "@type": "PostalAddress",
      ...business.address,
      addressCountry: "PL",
    },
    hasMap: business.mapUrl,
    openingHoursSpecification: business.hours.map(({ days, opens, closes }) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: days,
      opens,
      closes,
    })),
    areaServed: serviceArea,
    knowsAbout: ["Bramy", "Ogrodzenia", "Balustrady", "Konstrukcje stalowe na wymiar", "Spawanie", "Ślusarstwo"],
    hasOfferCatalog: { "@type": "OfferCatalog", "@id": catalogId, name: "Oferta KriStal-Spaw", url: siteUrl("/oferta") },
  },
];

function breadcrumbList(trail: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: business.name, path: "/" }, ...trail].map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: siteUrl(path),
    })),
  };
}

const photo = ({ url, width, height }: PageInfo["image"]) => ({ "@type": "ImageObject", url: siteUrl(url), width, height });

/** The page itself and, below the home page, its place in the site. */
export function webPage(path: PagePath, type = "WebPage", extra: object = {}) {
  const url = siteUrl(path);
  const { title, description, image } = pages[path];
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: "pl-PL",
    isPartOf: { "@id": websiteId },
    about: { "@id": businessId },
    primaryImageOfPage: photo(image),
    ...(path === "/" ? {} : { breadcrumb: breadcrumbList([{ name: title, path }]) }),
    ...extra,
  };
}

/** A guide article, on a page of its own below /poradnik. */
export function articleNode(path: string, { title, description, image }: PageInfo) {
  const url = siteUrl(path);
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: title,
    description,
    image: photo(image),
    inLanguage: "pl-PL",
    author: { "@id": businessId },
    publisher: { "@id": businessId },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: title,
      isPartOf: { "@id": websiteId },
      breadcrumb: breadcrumbList([{ name: "Poradnik", path: "/poradnik" }, { name: title, path }]),
    },
  };
}
