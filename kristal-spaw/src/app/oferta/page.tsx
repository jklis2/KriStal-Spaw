import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/ui/PageHero";
import OfferContent from "@/components/ui/OfferContent";
import { offers } from "@/consts/offerItems";
import { businessId, catalogId, pageMetadata, serviceArea, webPage } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

export const metadata = pageMetadata("/oferta");

const graph = [
  webPage("/oferta", "CollectionPage", { mainEntity: { "@id": catalogId } }),
  {
    "@type": "OfferCatalog",
    "@id": catalogId,
    name: "Oferta KriStal-Spaw",
    url: siteUrl("/oferta"),
    itemListElement: offers.map((offer) => ({
      "@type": "Offer",
      offeredBy: { "@id": businessId },
      itemOffered: {
        "@type": "Service",
        "@id": siteUrl(`/oferta#${offer.id}`),
        url: siteUrl(`/oferta#${offer.id}`),
        name: offer.title,
        serviceType: offer.title,
        areaServed: serviceArea,
        description: offer.description,
        image: siteUrl(offer.image),
        provider: { "@id": businessId },
      },
    })),
  },
];

export default function Offer() {
  return (
    <>
      <JsonLd graph={graph} />
      <PageHero
        title="Oferta usług"
        description="Wykonujemy bramy, ogrodzenia, balustrady oraz niestandardowe konstrukcje stalowe z montażem w województwach śląskim i małopolskim."
        image="/portfolio/realizacja_40/WhatsApp Image 2026-12-20 at 11.56.13 (4).jpeg"
        imagePosition="50% 40%"
      />
      <OfferContent offers={offers} />
    </>
  );
}
