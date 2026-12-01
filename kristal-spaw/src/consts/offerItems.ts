export interface OfferItem {
  id: string;
  title: string;
  imageAlt: string;
  description: string;
  image: string;
}

export const offers: OfferItem[] = [
 {
  id: "bramy",
  title: "Bramy przesuwne",
  imageAlt: "Przesuwna brama wjazdowa i furtka",
  description: "Bramy przesuwne, zapewniające wygodę użytkowania, trwałość i płynne działanie.",
  image: "/offer/brama_przesuwna.webp",
},
{
  id: "bramy-dwuskrzydlowe",
  title: "Bramy dwuskrzydłowe",
  imageAlt: "Dwuskrzydłowa brama z poziomym wypełnieniem i furtką",
  description: "Bramy dwuskrzydłowe, łączące funkcjonalność i niezawodność na każdy podjazd.",
  image: "/offer/brama_dwuskrzydlowa.webp",
},
{
  id: "ogrodzenia",
  title: "Ogrodzenia systemowe",
  imageAlt: "Ogrodzenie z poziomymi przęsłami wzdłuż posesji",
  description: "Ogrodzenia systemowe, zapewniające estetykę, bezpieczeństwo i dopasowanie do każdej posesji.",
  image: "/offer/ogrodzenie_systemowe.webp",
},
{
  id: "balustrady",
  title: "Balustrady balkonowe",
  imageAlt: "Metalowa balustrada na balkonie domu",
  description: "Balustrady balkonowe z szerokim zakresem systemu montażowego.",
  image: "/offer/balustrada_balkonowa.webp",
},
{
  id: "balustrady-wewnetrzne",
  title: "Balustrady wewnętrzne",
  imageAlt: "Pionowe elementy metalowej balustrady przy drewnianych schodach",
  description: "Balustrady wewnętrzne dopasowane do charakteru wnętrza, tworzące spójną i estetyczną całość.",
  image: "/offer/balustrada_wewnetrzna.webp",
},
{
  id: "balustrady-szklane",
  title: "Balustrady szklane",
  imageAlt: "Szklana balustrada z metalową poręczą przy tarasie",
  description: "Nowoczesne balustrady szklane, łączące konstrukcję stalową ze szkłem VSG ESG.",
  image: "/offer/balustrada_szklana_2.webp",
},
{
  id: "balustrady-francuskie",
  title: "Balustrady francuskie",
  imageAlt: "Dwie balustrady francuskie przy oknach na piętrze",
  description: "Balustrady francuskie o lekkiej i estetycznej formie, idealne do nowoczesnych i klasycznych elewacji.",
  image: "/offer/balustrada_francuska.webp",
},
{
  id: "inne-projekty",
  title: "Inne projekty",
  imageAlt: "Metalowa podstawa stołu z ukośnych profili",
  description: "Realizujemy indywidualne projekty stalowe, dopasowane do potrzeb i pomysłów naszych klientów.",
  image: "/offer/stol_inne_projekty.webp",
}
];
