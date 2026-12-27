import ButtonLink from "@/components/ui/ButtonLink";
import OfferCard from "@/components/ui/OfferCard";
import SectionHeader from "@/components/ui/SectionHeader";
import type { OfferItem } from "@/consts/offerItems";

interface OfferContentProps {
  offers: OfferItem[];
}

type Placement = Omit<React.ComponentProps<typeof OfferCard>, "offer">;

const half = "(min-width: 1024px) 50vw, 100vw";
const wide: Placement = {
  className: "md:col-span-2 lg:col-span-12",
  photo: "aspect-[4/3] sm:aspect-[20/9]",
  sizes: "(min-width: 1600px) 1500px, 135vw",
  wide: true,
};

// Placement follows the shape of each photograph. New offers fall back to a half-width card.
const placements: Record<string, Placement> = {
  bramy: wide,
  "bramy-dwuskrzydlowe": { className: "lg:col-span-7", photo: "aspect-[3/2]", sizes: "(min-width: 1024px) 80vw, 140vw" },
  ogrodzenia: { className: "lg:col-span-5 lg:mt-40", photo: "aspect-[3/2] lg:aspect-[6/5]", sizes: "(min-width: 1024px) 75vw, 140vw" },
  balustrady: { className: "lg:col-span-5", photo: "aspect-[1/1] md:aspect-[3/2] lg:aspect-[1/1]", sizes: "(min-width: 1024px) 45vw, 110vw" },
  "balustrady-wewnetrzne": { className: "lg:col-span-7 lg:mt-40", photo: "aspect-[3/2]", sizes: "(min-width: 1024px) 80vw, 140vw" },
  "balustrady-szklane": wide,
  "balustrady-francuskie": { className: "lg:col-span-7 lg:self-end", photo: "aspect-[3/2]", sizes: "(min-width: 1024px) 80vw, 140vw" },
  "inne-projekty": { className: "lg:col-span-5", photo: "aspect-[4/5] md:aspect-[3/2] lg:aspect-[4/5]", sizes: "(min-width: 1024px) 40vw, 100vw" },
};
const fallback: Placement = { className: "lg:col-span-6", photo: "aspect-[3/2]", sizes: half };

export default function OfferContent({ offers }: OfferContentProps) {
  return (
    <>
      <section className="py-section">
        <div className="shell">
          <SectionHeader title="Zakres naszych usług" subtitle="NASZA OFERTA">
            <p>
              Konstrukcje stalowe, które łączą nowoczesny design z solidnym wykonaniem. Każdy projekt realizujemy z dbałością o detale, odpowiednią obróbkę materiału oraz estetyczne wykończenie. Oferujemy kompleksowe wykonanie bram, ogrodzeń, balustrad i elementów metalowych dopasowanych do charakteru posesji oraz oczekiwań klienta.
            </p>
          </SectionHeader>

          <nav aria-label="Zakres naszych usług" className="mt-14 border-t border-line lg:mt-20">
            <ul className="sm:grid sm:grid-cols-2 sm:gap-x-8">
              {offers.map(({ id, title }) => (
                <li key={id} className="border-b border-line">
                  <a
                    href={`#${id}`}
                    className="block bg-[linear-gradient(rgb(var(--brass)),rgb(var(--brass)))] bg-[length:0%_100%] bg-no-repeat py-3 font-display text-d3 font-bold transition-[background-size,color,padding] duration-300 ease-gate hover:bg-[length:100%_100%] hover:pl-4 hover:text-brass-ink lg:py-4"
                  >
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-20 grid gap-x-8 gap-y-20 md:grid-cols-2 lg:mt-28 lg:grid-cols-12 lg:gap-y-28">
            {offers.map((offer) => (
              <OfferCard key={offer.id} offer={offer} {...(placements[offer.id] ?? fallback)} />
            ))}
          </div>
        </div>
      </section>

      {/* Runs underneath the slats that lead into the footer. */}
      <section className="-mb-[var(--edge-h)] bg-brass pb-[var(--edge-h)] text-brass-ink">
        <div className="shell grid items-end gap-x-8 gap-y-8 py-20 lg:grid-cols-12 lg:py-28">
          <h2 className="text-[clamp(3.75rem,14vw,15rem)] leading-[0.9] lg:col-span-8">Zrealizujemy Twój Projekt</h2>
          <div className="lg:col-span-4">
            <p className="max-w-[40ch] text-lead">
              Skontaktuj się z nami, aby omówić szczegóły Twojego zamówienia.
              Oferujemy bezpłatną wycenę i konsultację.
            </p>
            <ButtonLink href="/kontakt" variant="onBrass" className="mt-7">Skontaktuj się z nami</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
