import JsonLd from "@/components/JsonLd";
import Hero from "@/containers/Hero";
import Services from "@/containers/Services";
import GalleryPreview from "@/containers/GalleryPreview";
import WhyUs from "@/containers/WhyUs";
import { businessId, pageMetadata, webPage, websiteId } from "@/lib/seo";
import { business, siteUrl } from "@/lib/site";

export const metadata = pageMetadata("/");

const graph = [
  {
    "@type": "WebSite",
    "@id": websiteId,
    url: siteUrl("/"),
    name: business.name,
    inLanguage: "pl-PL",
    publisher: { "@id": businessId },
  },
  {
    ...webPage("/"),
    mainEntity: { "@id": businessId },
  },
  {
    "@type": "LocalBusiness",
    "@id": businessId,
    name: business.name,
    legalName: business.legalName,
    description: "Usługi spawalnicze i ślusarskie. Bramy, ogrodzenia, balustrady i konstrukcje stalowe na wymiar.",
    url: siteUrl("/"),
    logo: siteUrl("/logo.svg"),
    image: siteUrl("/offer/brama_przesuwna.webp"),
    telephone: business.telephone,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      ...business.address,
      addressCountry: "PL",
    },
    openingHoursSpecification: business.hours.map(({ days, opens, closes }) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: days,
      opens,
      closes,
    })),
    areaServed: business.regions.map((region) => ({
      "@type": "AdministrativeArea",
      name: `województwo ${region}`,
    })),
    hasOfferCatalog: { "@id": siteUrl("/oferta#catalog") },
  },
];

export default function Home() {
  return (
    <>
      <JsonLd graph={graph} />
      <Hero />
      <Services />
      <GalleryPreview />
      <WhyUs />
    </>
  );
}
