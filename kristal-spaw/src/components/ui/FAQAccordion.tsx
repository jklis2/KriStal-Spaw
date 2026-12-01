import { FaChevronDown, FaQuestionCircle, FaRegLightbulb } from "react-icons/fa";

interface FAQAccordionProps {
  items: { question: string; answer: string }[];
}

export default function FAQAccordion({ items }: FAQAccordionProps) {
  return (
    <ul className="space-y-6 w-full max-w-3xl mx-auto" aria-label="Pytania i odpowiedzi">
      {items.map(({ question, answer }, index) => (
        <li key={question}>
          <details
            name="faq"
            className="group/faq backdrop-blur-sm rounded-lg overflow-hidden border transition-colors duration-300 animate-fade-up bg-white border-gray-200 hover:border-weldingRed/30 shadow-sm"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <summary className="w-full cursor-pointer list-none [&::-webkit-details-marker]:hidden px-6 py-5 flex items-center justify-between gap-3 text-left">
              <span
                className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-colors duration-300 bg-industrialGray text-weldingRed group-open/faq:bg-weldingRed group-open/faq:text-white"
                aria-hidden="true"
              >
                <FaQuestionCircle className="group-open/faq:hidden" />
                <FaRegLightbulb className="hidden group-open/faq:block" />
              </span>
              <h3 className="flex-1 text-xl font-oswald text-gray-900 group-hover/faq:text-weldingRed group-open/faq:text-weldingRed">
                {question}
              </h3>
              <span
                className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 bg-industrialGray text-weldingRed group-open/faq:bg-weldingRed group-open/faq:text-white group-open/faq:rotate-180"
                aria-hidden="true"
              >
                <FaChevronDown className="text-sm" />
              </span>
            </summary>
            <div className="px-6 pb-6">
              <div className="pt-3 border-t border-weldingRed/20 mt-1">
                <p className="font-roboto mt-3 leading-relaxed text-gray-600">{answer}</p>
              </div>
            </div>
          </details>
        </li>
      ))}
    </ul>
  );
}
