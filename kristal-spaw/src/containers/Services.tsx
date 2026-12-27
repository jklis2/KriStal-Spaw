import Image from "next/image";
import Link from "next/link";
import ButtonLink from "@/components/ui/ButtonLink";
import { servicesItems, type ServiceItem } from "@/consts/servicesItems";
import { bindShortWords } from "@/lib/typography";

interface ServiceProps {
  service: ServiceItem;
  /** Aspect ratio classes that follow the shape of the photograph. */
  photo: string;
  sizes: string;
  /** Narrow columns set the text under the title instead of beside it. */
  narrow?: boolean;
}

function Service({ service, photo, sizes, narrow = false }: ServiceProps) {
  return (
    <article className="group relative">
      <div className={`unveil relative overflow-hidden bg-surface ${photo}`}>
        <Image src={service.image} alt={service.imageAlt} fill sizes={sizes} quality={75} className="photo photo-zoom" />
      </div>
      <div className={`mt-6 grid gap-x-8 gap-y-3 ${narrow ? "sm:grid-cols-[2fr_3fr] lg:grid-cols-1" : "sm:grid-cols-[2fr_3fr]"}`}>
        <h3 className="slide-in font-display text-d2 font-semibold tracking-normal">{service.title}</h3>
        <div>
          <p className="slide-in max-w-[42ch] text-muted">{service.description}</p>
          <p className="appear mt-4">
            <Link href={service.href} className="link after:absolute after:inset-0">{service.linkText}</Link>
          </p>
        </div>
      </div>
    </article>
  );
}

/** Two columns set against each other: landscape work on the left, text and a tall staircase on the right. */
export default function Services() {
  const [gates, fences, railings] = servicesItems;

  return (
    <section className="py-section">
      <div className="shell">
        <h2 className="slide-in max-w-[18ch] text-d1">{bindShortWords("Usługi spawalnicze i ślusarskie")}</h2>
        <div className="mt-12 grid gap-x-8 gap-y-16 lg:mt-20 lg:grid-cols-12">
          <div className="slide-in lg:col-span-4 lg:col-start-9 lg:row-start-1">
            <p className="label">NASZE USŁUGI</p>
            <p className="mt-2 max-w-[54ch] text-lead">
              Oferujemy kompleksowe usługi spawalnicze i ślusarskie dla klientów
              indywidualnych i firm w województwach śląskim i małopolskim.
              Każdy projekt traktujemy z najwyższą starannością.
            </p>
            <ButtonLink href="/oferta" className="mt-8">Zobacz pełną ofertę</ButtonLink>
          </div>
          <div className="space-y-16 lg:col-span-7 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:space-y-24">
            <Service service={gates} photo="aspect-[4/3]" sizes="(min-width: 1024px) 56vw, 100vw" />
            <Service service={fences} photo="aspect-[3/2] md:aspect-[20/9]" sizes="(min-width: 1024px) 56vw, 150vw" />
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:self-end lg:pl-[calc(100%/5)]">
            <Service service={railings} photo="aspect-[3/4] md:aspect-[4/3] lg:aspect-[3/4]" sizes="(min-width: 1024px) 34vw, 100vw" narrow />
          </div>
        </div>
      </div>
    </section>
  );
}
