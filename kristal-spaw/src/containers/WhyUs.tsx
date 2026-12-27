import Image from "next/image";
import ButtonLink from "@/components/ui/ButtonLink";
import { whyUsItems } from "@/consts/whyUsItems";

export default function WhyUs() {
  return (
    <section id="o-nas" className="py-section">
      <div className="shell">
        <div className="grid gap-x-8 gap-y-10 lg:grid-cols-12">
          <h2 className="slide-in text-d1 lg:col-span-7">Dlaczego Warto Nam Zaufać?</h2>
          <div className="slide-in lg:col-span-5">
            <p className="label">NASZE ATUTY</p>
            <p className="mt-2 text-lead">
              Precyzja wykonania, fachowe doradztwo oraz dbałość o każdy detal to fundament naszej działalności. Tworzymy konstrukcje stalowe, które mają nie tylko nowoczesny wygląd, ale przede wszystkim trwałość i odporność na lata użytkowania. Każdy projekt traktujemy indywidualnie, dostosowując rozwiązania do specyficznych potrzeb i oczekiwań klienta. Nasza filozofia opiera się na przekonaniu, że jakość nie może być przypadkowa - wymaga wiedzy, doświadczenia i konsekwencji na każdym etapie realizacji.
            </p>
          </div>
        </div>
      </div>

      <div className="unveil relative mt-16 aspect-[4/3] overflow-hidden bg-surface md:aspect-[2/1] lg:mt-28 lg:aspect-auto lg:h-[min(80svh,52vw)]">
        <Image
          src="/portfolio/realizacja_43/WhatsApp Image 2026-12-20 at 12.24.18 (4).jpeg"
          alt="Czarne stalowe tralki balustrady typu harfa z bliska"
          fill
          sizes="100vw"
          quality={75}
          className="photo object-[50%_30%]"
        />
      </div>

      <div className="shell">
        <div className="mt-16 grid gap-x-16 gap-y-8 text-muted md:grid-cols-2 lg:mt-24 lg:gap-x-[8.5%] lg:gap-y-14">
          <p className="slide-in">
            Wszystkie zewnętrzne elementy stalowe - bramy, ogrodzenia, balustrady, balkony czy tarasy - przygotowujemy zgodnie ze sztuką ślusarską oraz odpowiednią technologią zabezpieczenia stali. Konstrukcje przeznaczone na zewnątrz poddajemy ocynkowaniu ogniowemu, które skutecznie chroni stal przed korozją oraz działaniem warunków atmosferycznych. Ten proces zapewnia wieloletnią ochronę nawet w najtrudniejszych warunkach pogodowych - od mroźnych zim po upalne lata. Ocynkowanie ogniowe tworzy trwałą powłokę cynkową, która stanowi barierę fizyczną i elektrochemiczną, chroniącą stal przed rdzą przez dziesiątki lat.
          </p>
          <p className="slide-in">
            Potwierdzeniem prawidłowego przygotowania konstrukcji do ocynku są odpowiednio wykonane otwory technologiczne, umożliwiające dokładne zabezpieczenie również wewnętrznych części profili stalowych. To detal często niewidoczny dla klienta, jednak mający ogromny wpływ na trwałość całej konstrukcji. Dzięki właściwemu przygotowaniu powierzchni, cynk może dotrzeć do każdego zakamarka, tworząc jednolitą warstwę ochronną. Każdy profil zamknięty musi być wyposażony w odpowiednie otwory wentylacyjne i odpływowe, które umożliwiają swobodny przepływ ciekłego cynku podczas procesu zanurzania w kąpieli cynkowej.
          </p>
          <p className="slide-in">
            Niewłaściwa kolejność obróbki i zabezpieczenia stali będzie skutkować pojawieniem się korozji w miejscach łączeń i spawów. Dlatego tak dużą uwagę przykładamy do prawidłowego przygotowania konstrukcji oraz zachowania pełnej ochrony antykorozyjnej każdego elementu. Wierzymy, że trwałość i jakość wykonania zaczyna się od detali technologicznych, których często nie widać na pierwszy rzut oka, lecz to właśnie one decydują o niezawodności konstrukcji przez długie lata użytkowania. Spawy wykonujemy zgodnie z normami, a następnie poddajemy je odpowiedniej obróbce, aby zapewnić pełną adhezję powłoki cynkowej również w tych krytycznych miejscach.
          </p>
          <p className="slide-in">
            Tworzymy konstrukcje, które bronią się jakością - zarówno wizualnie, jak i technologicznie. Solidność, estetyka oraz uczciwe wykonanie to wartości, na których budujemy zaufanie naszych klientów. Nasze realizacje to inwestycja w bezpieczeństwo i komfort na lata, poparta wieloletnim doświadczeniem i pasją do pracy ze stalą. Każda konstrukcja opuszczająca naszą pracownię jest efektem staranności, profesjonalizmu i zaangażowania całego zespołu. Nie idziemy na kompromisy w kwestii jakości, bo wiemy, że nasze wyroby służą ludziom przez wiele lat i muszą spełniać najwyższe standardy.
          </p>
        </div>

        <dl className="mt-20 grid gap-x-8 lg:mt-32 lg:grid-cols-3">
          {whyUsItems.map(({ title, description }) => (
            <div key={title} className="slide-in border-t border-ink py-7">
              <dt className="font-display text-[clamp(2.375rem,3.4vw,4rem)] font-semibold leading-none">{title}</dt>
              <dd className="mt-4 max-w-[38ch] text-muted">{description}</dd>
            </div>
          ))}
        </dl>
        <ButtonLink href="/oferta" className="mt-10">Sprawdź ofertę konstrukcji stalowych</ButtonLink>
      </div>
    </section>
  );
}
