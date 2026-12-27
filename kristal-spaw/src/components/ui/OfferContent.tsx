import Image from "next/image";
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

          <nav aria-label="Zakres naszych usług" className="mt-16 lg:mt-28">
            {/* Pointing at an entry brings up its photograph; the sizes match the cards below, so files are shared. */}
            <ul className="peek-list relative">
              {offers.map(({ id, title, image }) => (
                <li key={id} className="border-t border-line last:border-b lg:mr-[calc(38%+2rem)]">
                  <a
                    href={`#${id}`}
                    className="slide-in block py-3.5 font-display text-[clamp(1.875rem,3.1vw,3.5rem)] font-semibold leading-none transition-[color,transform] duration-500 ease-soft hover:translate-x-3 hover:text-brass lg:py-[1.05rem]"
                  >
                    {title}
                  </a>
                  <span className="peek" aria-hidden="true">
                    <Image src={image} alt="" fill sizes={(placements[id] ?? fallback).sizes} quality={75} className="photo" />
                  </span>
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

      <section className="border-t border-line">
        <div className="shell grid items-end gap-x-8 gap-y-8 py-section lg:grid-cols-12">
          <h2 className="slide-in text-d1 lg:col-span-7">Zrealizujemy Twój Projekt</h2>
          <div className="slide-in lg:col-span-4 lg:col-start-9">
            <p className="max-w-[40ch] text-lead">
              Skontaktuj się z nami, aby omówić szczegóły Twojego zamówienia.
              Oferujemy bezpłatną wycenę i konsultację.
            </p>
            <ButtonLink href="/kontakt" className="mt-8">Skontaktuj się z nami</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
