import JsonLd from "@/components/JsonLd";
import SmallHeroSection from "@/components/ui/SmallHeroSection";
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
      <SmallHeroSection
        title="Pytania i odpowiedzi"
        description="Sprawdź informacje o wycenie, montażu, terminach i obszarze działania KriStal-Spaw."
      />
      <FAQContent faqItems={faqItems} />
    </>
  );
}
