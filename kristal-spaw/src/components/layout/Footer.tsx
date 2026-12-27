import Image from "next/image";
import Link from "next/link";
import { PiFacebookLogo, PiInstagramLogo } from "react-icons/pi";
import ButtonLink from "@/components/ui/ButtonLink";
import SlatEdge from "@/components/ui/SlatEdge";
import { navigation } from "@/consts/navigation";
import { business } from "@/lib/site";

const { address, telephone, phoneHref, email, hours } = business;

const socialLinks = [
  { label: "Facebook", href: "https://facebook.com", Icon: PiFacebookLogo },
  { label: "Instagram", href: "https://instagram.com", Icon: PiInstagramLogo },
];

export default function Footer() {
  return (
    <footer className="relative">
      <SlatEdge />
      <div className="tone-deep">
        <div className="shell pb-10 pt-16 lg:pt-20">
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="text-d1">Potrzebujesz wyceny?</h2>
              <p className="mt-6 max-w-[46ch] text-lead text-muted">
                Skontaktuj się z nami, aby otrzymać bezpłatną wycenę Twojego projektu.
              </p>
              <ButtonLink href="/kontakt" prefetch={false} className="mt-8">Zapytaj o wycenę</ButtonLink>
            </div>
            <div className="flex items-center gap-6 lg:col-span-4 lg:justify-end">
              <Image src="/logo.svg" alt="" width={176} height={176} loading="lazy" className="h-32 w-32 rounded-profile lg:h-44 lg:w-44" />
              <div>
                <p className="font-display text-3xl font-extrabold leading-none">KriStal-Spaw</p>
                <p className="mt-2 max-w-[18ch] leading-snug text-muted">Profesjonalizm połączony z doświadczeniem.</p>
              </div>
            </div>
          </div>

          <div className="mt-16 grid gap-x-10 gap-y-14 border-t border-line pt-12 md:grid-cols-[3fr_2fr] lg:mt-24 lg:grid-cols-12">
            <section className="lg:col-span-5">
              <h2 className="text-d4">Kontakt</h2>
              <dl className="mt-5 grid gap-x-6 sm:grid-cols-[auto_1fr] sm:gap-y-3 [&_dd]:mb-4 [&_dt]:text-sm [&_dt]:text-muted sm:[&_dd]:mb-0 sm:[&_dt]:text-base">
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

            <section className="lg:col-span-3">
              <h2 className="text-d4">Szybkie linki</h2>
              <nav aria-label="Linki w stopce" className="mt-3">
                <ul className="grid grid-cols-2 gap-x-6 lg:grid-cols-1">
                  {navigation.map(({ label, href }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        prefetch={false}
                        className="inline-block py-1.5 decoration-brass decoration-[3px] underline-offset-8 hover:underline"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </section>

            <section className="md:col-span-2 lg:col-span-4">
              <h2 className="text-d4">Bądźmy w kontakcie</h2>
              <h3 className="mt-5 font-sans text-base font-semibold">Newsletter</h3>
              <p className="mt-1 max-w-[44ch] text-muted">
                Zapisz się, aby otrzymywać najnowsze informacje i promocje.
              </p>
              <form aria-label="Formularz zapisu do newslettera" className="mt-4 flex max-w-lg flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  placeholder="Twój adres email"
                  aria-label="Adres email do newslettera"
                  className="field min-w-0 flex-1"
                />
                <button type="submit" className="btn btn-secondary shrink-0">Zapisz się</button>
              </form>
              <div className="mt-6 flex gap-2">
                {socialLinks.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="-ml-2 mr-2 flex h-11 w-11 items-center justify-center rounded-profile text-[1.75rem] transition-colors hover:bg-brass hover:text-brass-ink"
                  >
                    <Icon aria-hidden="true" />
                  </a>
                ))}
              </div>
            </section>
          </div>

          <div className="mt-14 flex flex-col gap-x-8 gap-y-4 border-t border-line pt-8 text-sm text-muted md:flex-row">
            <p className="md:mr-auto">
              &copy; {new Date().getFullYear()} KriStal-Spaw. Wszelkie prawa zastrzeżone.
            </p>
            <Link href="/polityka-prywatnosci" prefetch={false} className="hover:text-ink hover:underline">
              Polityka prywatności
            </Link>
            <Link href="/regulamin" prefetch={false} className="hover:text-ink hover:underline">
              Regulamin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
