import JsonLd from "@/components/JsonLd";
import SmallHeroSection from "@/components/ui/SmallHeroSection";
import OfferContent from "@/components/ui/OfferContent";
import { offers } from "@/consts/offerItems";
import { businessId, pageMetadata, webPage } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

export const metadata = pageMetadata("/oferta");

const catalogId = siteUrl("/oferta#catalog");

const graph = [
  { ...webPage("/oferta", "CollectionPage"), mainEntity: { "@id": catalogId } },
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
      <SmallHeroSection
        title="Oferta usług"
        description="Wykonujemy bramy, ogrodzenia, balustrady oraz niestandardowe konstrukcje stalowe z montażem w województwach śląskim i małopolskim."
      />
      <OfferContent offers={offers} />
    </>
  );
}
