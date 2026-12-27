import Image from "next/image";
import ButtonLink from "@/components/ui/ButtonLink";
import { whyUsItems } from "@/consts/whyUsItems";

export default function WhyUs() {
  return (
    <section id="o-nas" className="py-section">
      <div className="shell">
        <div className="grid gap-x-8 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)]">
              <h2 className="text-d1">Dlaczego Warto Nam Zaufać?</h2>
              <div className="unveil relative mt-10 aspect-[4/3] overflow-hidden md:aspect-[2/1] lg:aspect-[4/3] lg:mr-16">
                <Image
                  src="/portfolio/realizacja_43/WhatsApp Image 2026-12-20 at 12.24.18 (4).jpeg"
                  alt="Czarne stalowe tralki balustrady typu harfa z bliska"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  quality={75}
                  className="object-cover"
                />
              </div>
            </div>
          </div>
          <div className="lg:col-span-6">
            <p className="label">NASZE ATUTY</p>
            <p className="mt-3 text-lead">
              Precyzja wykonania, fachowe doradztwo oraz dbałość o każdy detal to fundament naszej działalności. Tworzymy konstrukcje stalowe, które mają nie tylko nowoczesny wygląd, ale przede wszystkim trwałość i odporność na lata użytkowania. Każdy projekt traktujemy indywidualnie, dostosowując rozwiązania do specyficznych potrzeb i oczekiwań klienta. Nasza filozofia opiera się na przekonaniu, że jakość nie może być przypadkowa - wymaga wiedzy, doświadczenia i konsekwencji na każdym etapie realizacji.
            </p>
            <div className="mt-8 max-w-[68ch] space-y-5 text-muted">
              <p>
                Wszystkie zewnętrzne elementy stalowe - bramy, ogrodzenia, balustrady, balkony czy tarasy - przygotowujemy zgodnie ze sztuką ślusarską oraz odpowiednią technologią zabezpieczenia stali. Konstrukcje przeznaczone na zewnątrz poddajemy ocynkowaniu ogniowemu, które skutecznie chroni stal przed korozją oraz działaniem warunków atmosferycznych. Ten proces zapewnia wieloletnią ochronę nawet w najtrudniejszych warunkach pogodowych - od mroźnych zim po upalne lata. Ocynkowanie ogniowe tworzy trwałą powłokę cynkową, która stanowi barierę fizyczną i elektrochemiczną, chroniącą stal przed rdzą przez dziesiątki lat.
              </p>
              <p>
                Potwierdzeniem prawidłowego przygotowania konstrukcji do ocynku są odpowiednio wykonane otwory technologiczne, umożliwiające dokładne zabezpieczenie również wewnętrznych części profili stalowych. To detal często niewidoczny dla klienta, jednak mający ogromny wpływ na trwałość całej konstrukcji. Dzięki właściwemu przygotowaniu powierzchni, cynk może dotrzeć do każdego zakamarka, tworząc jednolitą warstwę ochronną. Każdy profil zamknięty musi być wyposażony w odpowiednie otwory wentylacyjne i odpływowe, które umożliwiają swobodny przepływ ciekłego cynku podczas procesu zanurzania w kąpieli cynkowej.
              </p>
              <p>
                Niewłaściwa kolejność obróbki i zabezpieczenia stali będzie skutkować pojawieniem się korozji w miejscach łączeń i spawów. Dlatego tak dużą uwagę przykładamy do prawidłowego przygotowania konstrukcji oraz zachowania pełnej ochrony antykorozyjnej każdego elementu. Wierzymy, że trwałość i jakość wykonania zaczyna się od detali technologicznych, których często nie widać na pierwszy rzut oka, lecz to właśnie one decydują o niezawodności konstrukcji przez długie lata użytkowania. Spawy wykonujemy zgodnie z normami, a następnie poddajemy je odpowiedniej obróbce, aby zapewnić pełną adhezję powłoki cynkowej również w tych krytycznych miejscach.
              </p>
              <p>
                Tworzymy konstrukcje, które bronią się jakością - zarówno wizualnie, jak i technologicznie. Solidność, estetyka oraz uczciwe wykonanie to wartości, na których budujemy zaufanie naszych klientów. Nasze realizacje to inwestycja w bezpieczeństwo i komfort na lata, poparta wieloletnim doświadczeniem i pasją do pracy ze stalą. Każda konstrukcja opuszczająca naszą pracownię jest efektem staranności, profesjonalizmu i zaangażowania całego zespołu. Nie idziemy na kompromisy w kwestii jakości, bo wiemy, że nasze wyroby służą ludziom przez wiele lat i muszą spełniać najwyższe standardy.
              </p>
            </div>
          </div>
        </div>

        <dl className="mt-20 border-b border-line lg:mt-28">
          {whyUsItems.map(({ title, description }) => (
            <div key={title} className="grid items-baseline gap-x-8 gap-y-2 border-t border-line py-7 lg:grid-cols-12 lg:py-9">
              <dt className="font-display text-d2 font-extrabold lg:col-span-6">{title}</dt>
              <dd className="max-w-[48ch] text-lead text-muted lg:col-span-6">{description}</dd>
            </div>
          ))}
        </dl>
        <ButtonLink href="/oferta" className="mt-12">Sprawdź ofertę konstrukcji stalowych</ButtonLink>
      </div>
    </section>
  );
}
