import ButtonLink from "@/components/ui/ButtonLink";
import GateHero, { EmptySlats, Slat } from "@/components/ui/GateHero";

const features = ["Gwarancja jakości", "Terminowa realizacja", "Profesjonalne doradztwo oraz komunikacja"];

export default function Hero() {
  return (
    <GateHero size="home" image="/images/weldingHero.webp" imagePosition="34% 50%">
      <EmptySlats count={1} />
      <h1 className="grid gap-[var(--slat-gap)] text-mega">
        <span className="slat slat-body pb-3 pt-6">Trwałość</span>{" "}
        <span className="slat slat-body pb-5 pt-3">na lata</span>
      </h1>
      <Slat className="py-5 lg:py-6">
        <p className="text-lead text-muted">
          Bramy • Balustrady • Ogrodzenia{" "}
          <span className="block font-semibold text-ink">Kompleksowe realizacje dla Ciebie</span>
        </p>
      </Slat>
      <Slat className="py-6">
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/galeria" prefetch={false}>Zobacz nasze realizacje</ButtonLink>
          <ButtonLink href="/kontakt" prefetch={false} variant="secondary">Bezpłatna wycena</ButtonLink>
        </div>
      </Slat>
      <Slat className="flex flex-1 items-center py-6 lg:flex-none lg:py-5">
        <ul className="grid w-full gap-x-8 gap-y-3 font-medium leading-snug sm:grid-cols-3">
          {features.map((feature) => (
            <li key={feature} className="border-l-4 border-brass pl-3.5">{feature}</li>
          ))}
        </ul>
      </Slat>
    </GateHero>
  );
}
