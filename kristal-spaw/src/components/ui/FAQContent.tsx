import Link from "next/link";
import FAQAccordion from "@/components/ui/FAQAccordion";

interface FAQContentProps {
  faqItems: { question: string; answer: string }[];
}

export default function FAQContent({ faqItems }: FAQContentProps) {
  return (
    <section id="faq" className="py-section" aria-labelledby="faq-heading">
      <div className="shell grid gap-x-8 gap-y-14 lg:grid-cols-12">
        <header className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)]">
            <h2 id="faq-heading" className="text-d2">Wycena, montaż i realizacja zamówień</h2>
            <p className="label mt-8">CZĘSTO ZADAWANE PYTANIA</p>
            <p className="mt-2 max-w-[44ch] text-muted">
              Poniżej znajdziesz odpowiedzi na najczęściej zadawane pytania
              dotyczące naszych usług i produktów. Jeśli nie znajdziesz odpowiedzi
              na swoje pytanie, <Link href="/kontakt" className="font-medium text-ink underline decoration-ink/35 underline-offset-4 transition-colors hover:decoration-brass hover:decoration-2">skontaktuj się z nami</Link>.
            </p>
          </div>
        </header>
        <div className="lg:col-span-7 lg:col-start-6">
          <FAQAccordion items={faqItems} />
        </div>
      </div>
    </section>
  );
}
