import Image from "next/image";
import Link from "next/link";
import { PiFacebookLogo, PiInstagramLogo } from "react-icons/pi";
import SlatEdge from "@/components/ui/SlatEdge";
import ButtonLink from "@/components/ui/ButtonLink";
import { navigation } from "@/consts/navigation";
import { business } from "@/lib/site";

const { address, telephone, phoneHref, email, hours } = business;

const socialLinks = [
  { label: "Facebook", href: "https://facebook.com", Icon: PiFacebookLogo },
  { label: "Instagram", href: "https://instagram.com", Icon: PiInstagramLogo },
];

export default function Footer() {
  return (
    <footer>
      <SlatEdge />
      <div className="tone-deep">
        <div className="shell pb-10 pt-[calc(theme(spacing.section)-var(--edge-h))]">
          <div className="footer-title slide-in"><h2>Potrzebujesz wyceny?</h2></div>
          <div className="mt-8 flex flex-col items-start gap-x-12 gap-y-7 md:flex-row md:items-center lg:mt-10">
            <p className="max-w-[46ch] text-lead text-muted">
              Skontaktuj się z nami, aby otrzymać bezpłatną wycenę Twojego projektu.
            </p>
            <ButtonLink href="/kontakt" prefetch={false} className="shrink-0">Zapytaj o wycenę</ButtonLink>
          </div>

          <div className="mt-20 grid gap-x-8 gap-y-14 border-t border-line pt-12 md:grid-cols-2 lg:mt-32 lg:grid-cols-12 lg:pt-16">
            <div className="lg:col-span-3">
              {/* Screen blending drops the black square of the logo file and leaves the emblem on the page. */}
              <Image src="/logo.svg" alt="" width={208} height={208} loading="lazy" className="-ml-4 -mt-4 h-52 w-52 mix-blend-screen" />
              <p className="mt-3 font-display text-3xl font-semibold leading-none">KriStal-Spaw</p>
              <p className="mt-2 max-w-[24ch] leading-snug text-muted">Profesjonalizm połączony z doświadczeniem.</p>
            </div>

            <section className="lg:col-span-4">
              <h2 className="title text-d4">Kontakt</h2>
              <dl className="mt-5 [&_dd]:mb-4 [&_dt]:text-sm [&_dt]:text-muted">
                <dt>Adres</dt>
                <dd>{address.streetAddress}, {address.postalCode} {address.addressLocality}</dd>
                <dt>Telefon</dt>
                <dd><a href={phoneHref} className="link">{telephone}</a></dd>
                <dt>E-mail</dt>
                <dd className="min-w-0"><a href={`mailto:${email}`} className="link break-words">{email}</a></dd>
                <dt>Godziny pracy</dt>
                <dd>
                  {hours.map(({ label, opens, closes }) => (
                    <p key={label}>{label}: {opens}–{closes}</p>
                  ))}
                </dd>
              </dl>
            </section>

            <section className="lg:col-span-2">
              <h2 className="title text-d4">Szybkie linki</h2>
              <nav aria-label="Linki w stopce" className="mt-3">
                <ul className="grid grid-cols-2 gap-x-6 lg:grid-cols-1">
                  {navigation.map(({ label, href }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        prefetch={false}
                        className="inline-block py-1.5 decoration-brass decoration-2 underline-offset-8 hover:underline"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </section>

            <section className="lg:col-span-3">
              <h2 className="title text-d4">Bądźmy w kontakcie</h2>
              <h3 className="mt-5 text-base">Newsletter</h3>
              <p className="mt-1 max-w-[44ch] text-muted">
                Zapisz się, aby otrzymywać najnowsze informacje i promocje.
              </p>
              <form aria-label="Formularz zapisu do newslettera" className="mt-4 flex max-w-lg flex-wrap items-end gap-4">
                <input
                  type="email"
                  placeholder="Twój adres email"
                  aria-label="Adres email do newslettera"
                  className="field min-w-0 flex-[1_1_9.5rem]"
                />
                <button type="submit" className="btn btn-secondary min-h-11 shrink-0 px-5 py-2">Zapisz się</button>
              </form>
              <div className="mt-6 flex gap-2">
                {socialLinks.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="-ml-2 mr-2 flex h-11 w-11 items-center justify-center rounded-profile text-[1.75rem] transition-colors hover:text-brass"
                  >
                    <Icon aria-hidden="true" />
                  </a>
                ))}
              </div>
            </section>
          </div>

          <div className="mt-16 flex flex-col items-start gap-x-8 border-t border-line pt-8 text-sm text-muted md:flex-row">
            <p className="py-2 md:mr-auto">
              &copy; {new Date().getFullYear()} KriStal-Spaw. Wszelkie prawa zastrzeżone.
            </p>
            <Link href="/polityka-prywatnosci" prefetch={false} className="py-2 hover:text-ink hover:underline">
              Polityka prywatności
            </Link>
            <Link href="/regulamin" prefetch={false} className="py-2 hover:text-ink hover:underline">
              Regulamin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
