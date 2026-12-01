import JsonLd from "@/components/JsonLd";
import SmallHeroSection from "@/components/ui/SmallHeroSection";
import ContactContent from "@/components/ui/ContactContent";
import { businessId, pageMetadata, webPage } from "@/lib/seo";

export const metadata = pageMetadata("/kontakt");

export default function Contact() {
  return (
    <>
      <JsonLd graph={[{ ...webPage("/kontakt", "ContactPage"), mainEntity: { "@id": businessId } }]} />
      <SmallHeroSection
        title="Kontakt"
        description="Skontaktuj się z KriStal-Spaw w Tresnej, aby omówić projekt i otrzymać bezpłatną wycenę."
      />
      <ContactContent />
    </>
  );
}
