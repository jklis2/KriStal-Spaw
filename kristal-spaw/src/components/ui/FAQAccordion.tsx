interface FAQAccordionProps {
  items: { question: string; answer: string }[];
}

export default function FAQAccordion({ items }: FAQAccordionProps) {
  return (
    <ul className="border-b border-line" aria-label="Pytania i odpowiedzi">
      {items.map(({ question, answer }) => (
        <li key={question} className="border-t border-line">
          <details name="faq" className="faq-item group">
            <summary className="flex cursor-pointer list-none items-center gap-6 py-6 lg:py-7 [&::-webkit-details-marker]:hidden">
              <h3 className="flex-1 text-d3">{question}</h3>
              <span className="relative h-11 w-11 shrink-0 rounded-profile transition-colors duration-300 group-open:bg-brass group-open:text-brass-ink group-hover:bg-brass group-hover:text-brass-ink" aria-hidden="true">
                <span className="absolute left-1/2 top-1/2 h-[3px] w-5 -translate-x-1/2 -translate-y-1/2 bg-current" />
                <span className="absolute left-1/2 top-1/2 h-[3px] w-5 -translate-x-1/2 -translate-y-1/2 rotate-90 bg-current transition-transform duration-500 ease-gate group-open:rotate-0" />
              </span>
            </summary>
            <div className="faq-answer">
              <p className="max-w-[62ch] pb-8 pr-6 text-lead text-muted">{answer}</p>
            </div>
          </details>
        </li>
      ))}
    </ul>
  );
}
