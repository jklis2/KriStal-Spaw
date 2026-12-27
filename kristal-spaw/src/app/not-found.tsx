import Link from "next/link";
import ButtonLink from "@/components/ui/ButtonLink";
import StatusPage from "@/components/ui/StatusPage";

export const metadata = { title: "Strona nie znaleziona | KriStal-Spaw" };

const popularPages = [
  { label: "Strona główna", href: "/" },
  { label: "Oferta", href: "/oferta" },
  { label: "Galeria", href: "/galeria" },
  { label: "Kontakt", href: "/kontakt" },
];

export default function NotFound() {
  return (
    <StatusPage code="404" label="STRONA NIE ZNALEZIONA" title="Ups! Ta strona się dopiero spawa...">
      <p>
        Wygląda na to, że trafiłeś w miejsce, gdzie iskry lecą, ale strona jeszcze nie zdążyła ostygnąć.
        Może jest na warsztacie, a może ktoś zapomniał przyłożyć elektrody... 🤷‍♂️
      </p>
      <p>
        💡 Pro tip: Jeśli szukasz czegoś konkretnego, skontaktuj się z nami – pomożemy szybciej niż elektroda się nagrzewa!
      </p>
      <div className="!mt-8 border-t border-line pt-6">
        <p>Sprawdź nasze popularne strony:</p>
        <ul className="mt-3 flex flex-wrap gap-x-7 gap-y-4">
          {popularPages.map(({ label, href }) => (
            <li key={href}><Link href={href} className="link">{label}</Link></li>
          ))}
        </ul>
      </div>
      <ButtonLink href="/" className="!mt-9">Wróć na stronę główną</ButtonLink>
    </StatusPage>
  );
}
