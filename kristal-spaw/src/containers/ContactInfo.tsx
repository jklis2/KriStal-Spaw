import { business } from "@/lib/site";

const { telephone, phoneHref, email, address, hours } = business;

export default function ContactInfo() {
  return (
    <section aria-labelledby="contact-info-heading">
      <h3 id="contact-info-heading" className="title text-d3">Informacje Kontaktowe</h3>
      <p className="mt-3 text-muted">Skontaktuj się z nami, aby omówić swój projekt.</p>

      <address className="mt-8 not-italic">
        <dl className="[&>div]:border-t [&>div]:border-line [&>div]:py-5 [&_dt]:text-sm [&_dt]:text-muted">
          <div>
            <dt>Telefon</dt>
            <dd className="mt-1">
              <a
                href={phoneHref}
                aria-label={`Zadzwoń pod numer ${telephone}`}
                className="whitespace-nowrap font-display text-[clamp(2.25rem,3.6vw,3.5rem)] font-semibold leading-tight decoration-brass decoration-2 underline-offset-8 hover:underline"
              >
                {telephone}
              </a>
            </dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd className="mt-1">
              <a href={`mailto:${email}`} aria-label={`Wyślij email na adres ${email}`} className="link break-words text-lg">
                {email}
              </a>
            </dd>
          </div>
          <div>
            <dt>Adres</dt>
            <dd className="mt-1 text-lg">
              {address.streetAddress}<br />
              {address.postalCode} {address.addressLocality}
            </dd>
          </div>
          <div>
            <dt>Godziny Otwarcia</dt>
            <dd className="mt-1 text-lg">
              {hours.map(({ label, opens, closes }) => (
                <p key={label}>{label}: {opens}–{closes}</p>
              ))}
            </dd>
          </div>
        </dl>
      </address>

      <div className="border-t border-line pt-8">
        <h4 className="text-d4 font-medium">Umów się na konsultację</h4>
        <p className="mb-6 mt-2 max-w-[48ch] text-muted">
          Chętnie pomożemy w realizacji Twojego projektu. Zadzwoń lub napisz do
          nas, aby umówić się na bezpłatną konsultację.
        </p>
        <a href={phoneHref} aria-label={`Zadzwoń teraz pod numer ${telephone}`} className="btn btn-secondary">
          Zadzwoń teraz
        </a>
      </div>
    </section>
  );
}
