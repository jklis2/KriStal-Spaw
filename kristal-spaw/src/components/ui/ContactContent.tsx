import ContactForm from "@/containers/ContactForm";
import ContactInfo from "@/containers/ContactInfo";
import ContactMap from "@/components/ui/ContactMap";

export default function ContactContent() {
  return (
    <>
      <section id="kontakt" className="py-section" aria-labelledby="contact-heading">
        <div className="shell">
          <p className="label">SKONTAKTUJ SIĘ Z NAMI</p>
          <h2 id="contact-heading" className="slide-in mt-3 max-w-[17ch] text-d1">Formularz wyceny i dane kontaktowe</h2>

          <div className="mt-16 grid gap-x-8 gap-y-20 lg:mt-28 lg:grid-cols-12">
            <section className="lg:col-span-6" aria-labelledby="contact-form-heading">
              <h3 id="contact-form-heading" className="title mb-10 text-d3">Napisz do nas</h3>
              <ContactForm />
            </section>
            <div className="lg:col-span-5 lg:col-start-8">
              <ContactInfo />
            </div>
          </div>
        </div>
      </section>

      <section id="mapa-dojazdu" aria-labelledby="map-heading">
        <h2 id="map-heading" className="slide-in shell mb-8 text-d2">Gdzie nas znaleźć</h2>
        <ContactMap />
      </section>
    </>
  );
}
