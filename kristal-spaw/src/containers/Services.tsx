import Image from "next/image";
import Link from "next/link";
import ButtonLink from "@/components/ui/ButtonLink";
import SectionHeader from "@/components/ui/SectionHeader";
import { servicesItems, type ServiceItem } from "@/consts/servicesItems";

/*
 * The three services step down like a flight of stairs;
 * the heading occupies the space above the lower steps.
 */
const steps = [
  { cell: "md:col-span-2 lg:col-span-5 lg:row-span-2", photo: "aspect-[4/5] md:aspect-[16/9] lg:aspect-auto lg:min-h-[34rem] lg:flex-1", position: "82% 50%", sizes: "(min-width: 1024px) 40vw, 100vw" },
  { cell: "lg:col-span-4 lg:self-end", photo: "aspect-[4/3] lg:aspect-[6/5]", position: "70% 50%", sizes: "(min-width: 1024px) 45vw, 130vw" },
  { cell: "lg:col-span-3 lg:self-end", photo: "aspect-[4/3] lg:aspect-[6/5]", position: "50% 62%", sizes: "(min-width: 1024px) 25vw, 100vw" },
];

function Service({ service, step }: { service: ServiceItem; step: (typeof steps)[number] }) {
  return (
    <article className={`group relative flex flex-col ${step.cell}`}>
      <div className={`unveil relative overflow-hidden ${step.photo}`}>
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes={step.sizes}
          quality={75}
          className="object-cover transition-transform duration-700 ease-gate group-hover:scale-[1.04]"
          style={{ objectPosition: step.position }}
        />
      </div>
      <h3 className="mt-5 text-d2">{service.title}</h3>
      <p className="mb-4 mt-2 max-w-[42ch] text-muted">{service.description}</p>
      <p className="mt-auto">
        <Link href={service.href} className="link after:absolute after:inset-0">{service.linkText}</Link>
      </p>
    </article>
  );
}

export default function Services() {
  const [first, ...rest] = servicesItems;

  return (
    <section className="py-section">
      <div className="shell">
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-y-20">
          <div className="md:col-span-2 lg:col-span-7 lg:col-start-6 lg:row-start-1">
            <SectionHeader title="Usługi spawalnicze i ślusarskie" subtitle="NASZE USŁUGI">
              <p>
                Oferujemy kompleksowe usługi spawalnicze i ślusarskie dla klientów
                indywidualnych i firm w województwach śląskim i małopolskim.
                Każdy projekt traktujemy z najwyższą starannością.
              </p>
            </SectionHeader>
            <ButtonLink href="/oferta" className="mt-9">Zobacz pełną ofertę</ButtonLink>
          </div>
          <Service service={first} step={{ ...steps[0], cell: `${steps[0].cell} lg:col-start-1 lg:row-start-1` }} />
          {rest.map((service, index) => (
            <Service key={service.title} service={service} step={steps[index + 1]} />
          ))}
        </div>
      </div>
    </section>
  );
}
