import Image from "next/image";
import ButtonLink from "@/components/ui/ButtonLink";

const features = ["Gwarancja jakości", "Terminowa realizacja", "Profesjonalne doradztwo oraz komunikacja"];

/**
 * The text is mounted on the slats of a gate, with the photograph behind it.
 * On large screens the whole gate slides open; on small ones a separate leaf uncovers the photo above the text.
 */
export default function Hero() {
  return (
    <section className="gate-hero">
      <div className="gate-photo">
        <Image
          src="/images/weldingHero.webp"
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="(min-width: 1024px) 72vw, (max-aspect-ratio: 1/1) 130vw, 100vw"
          quality={75}
          className="photo object-[34%_50%]"
        />
      </div>
      <div className="gate-opening" aria-hidden="true">
        <div className="gate-leaf">
          {Array.from({ length: 5 }, (_, index) => <div key={index} className="slat flex-1" />)}
        </div>
      </div>

      <div className="gate">
        <div className="slat slat-fill" aria-hidden="true" />
        <h1 className="gate-title">
          <span className="slat slat-body pb-2 pt-5 lg:pb-3 lg:pt-6">Trwałość</span>{" "}
          <span className="slat slat-body pb-5 pt-2 lg:pt-3">na lata</span>
        </h1>
        <div className="slat slat-body py-5 lg:py-6">
          <p className="text-lead text-muted">
            Bramy • Balustrady • Ogrodzenia{" "}
            <span className="block font-medium text-ink">Kompleksowe realizacje dla Ciebie</span>
          </p>
        </div>
        <div className="slat slat-body py-6">
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/galeria" prefetch={false}>Zobacz nasze realizacje</ButtonLink>
            <ButtonLink href="/kontakt" prefetch={false} variant="secondary">Bezpłatna wycena</ButtonLink>
          </div>
        </div>
        <div className="slat slat-body flex flex-1 items-center py-6 lg:flex-none lg:py-5">
          <ul className="grid w-full gap-x-8 gap-y-3 text-[0.9375rem] leading-snug text-muted sm:grid-cols-3">
            {features.map((feature) => <li key={feature} className="border-l border-ink/40 pl-3.5">{feature}</li>)}
          </ul>
        </div>
        <div className="gate-post" aria-hidden="true" />
      </div>
    </section>
  );
}
