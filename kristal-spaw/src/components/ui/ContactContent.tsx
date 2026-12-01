import { FaEnvelope, FaMapMarkedAlt } from "react-icons/fa";
import ContactForm from "@/containers/ContactForm";
import ContactInfo from "@/containers/ContactInfo";
import ContactMap from "@/components/ui/ContactMap";

export default function ContactContent() {
  return (
    <>
      <section
        id="kontakt"
        className="py-24 relative overflow-hidden scroll-mt-16"
        aria-labelledby="contact-heading"
      >
        <div
          className="absolute top-20 left-10 w-24 h-24 rounded-full bg-weldingRed/10 blur-2xl"
          aria-hidden="true"
        />

        <div
          className="absolute bottom-20 right-10 w-32 h-32 rounded-full bg-ctaOrange/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="text-center mb-12 max-w-3xl mx-auto px-6 animate-fade-up">
          <div className="inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-weldingRed/10 mb-4">
            <FaEnvelope className="text-weldingRed" aria-hidden="true" />
            <span className="text-sm font-medium uppercase text-weldingRed">
              SKONTAKTUJ SIĘ Z NAMI
            </span>
          </div>

          <h2
            id="contact-heading"
            className="text-3xl md:text-4xl font-oswald mb-4 text-gray-900"
          >
            Formularz wyceny i dane kontaktowe
          </h2>
        </div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            <section
              className="p-8 rounded-lg border animate-fade-left delay-200 transition-all duration-300 bg-white border-gray-200 hover:border-weldingRed/30 shadow-sm"
              aria-labelledby="contact-form-heading"
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-10 h-10 rounded-full bg-weldingRed/10 flex items-center justify-center"
                  aria-hidden="true"
                >
                  <FaEnvelope className="text-weldingRed" />
                </div>

                <h2
                  id="contact-form-heading"
                  className="text-3xl font-oswald relative text-gray-900"
                >
                  Napisz do nas
                </h2>
              </div>

              <div
                className="w-32 h-1 bg-gradient-to-r from-weldingRed to-ctaOrange mb-8"
                aria-hidden="true"
              />

              <ContactForm />
            </section>

            <section
              className="animate-fade-right delay-300"
              aria-label="Dane kontaktowe firmy"
            >
              <ContactInfo />
            </section>
          </div>
        </div>
      </section>

      <section
        id="mapa-dojazdu"
        className="pb-24 relative overflow-hidden"
        aria-labelledby="map-heading"
      >
        <div className="max-w-7xl mx-auto px-6 animate-fade-up delay-400">
          <header className="flex items-center justify-center gap-3 mb-8">
            <div
              className="w-10 h-10 rounded-full bg-weldingRed/10 flex items-center justify-center"
              aria-hidden="true"
            >
              <FaMapMarkedAlt className="text-weldingRed" />
            </div>

            <h2 id="map-heading" className="text-3xl font-oswald text-gray-900">
              Gdzie nas znaleźć
            </h2>
          </header>

          <ContactMap />
        </div>
      </section>
    </>
  );
}