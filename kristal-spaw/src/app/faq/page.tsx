import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/ui/PageHero";
import FAQContent from "@/components/ui/FAQContent";
import { faqItems } from "@/consts/faqItems";
import { pageMetadata, webPage } from "@/lib/seo";

export const metadata = pageMetadata("/faq");

const faqPage = {
  ...webPage("/faq", "FAQPage"),
  mainEntity: faqItems.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export default function FAQ() {
  return (
    <>
      <JsonLd graph={[faqPage]} />
      <PageHero
        title="Pytania i odpowiedzi"
        description="Sprawdź informacje o wycenie, montażu, terminach i obszarze działania KriStal-Spaw."
        image="/portfolio/realizacja_39/WhatsApp Image 2026-12-20 at 11.51.41.jpeg"
        imagePosition="50% 45%"
      />
      <FAQContent faqItems={faqItems} />
    </>
  );
}
