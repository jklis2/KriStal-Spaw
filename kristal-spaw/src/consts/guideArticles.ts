/** A paragraph, a subheading or a list, shown in the order given. */
export type ArticleBlock = string | { subheading: string } | { list: string[]; ordered?: boolean };

export interface ArticleSection {
  heading: string;
  blocks: ArticleBlock[];
}

export interface GuideArticle {
  /** Address of the article: /poradnik/<slug> */
  slug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Part of the photograph that must stay visible when it is cropped, as in CSS object-position. */
  imagePosition?: string;
  /** Set to true once the real text is in place: search engines may then index the article and it joins the sitemap. */
  published: boolean;
  sections: ArticleSection[];
}

// Tekst zastępczy. W gotowym artykule podaj w "sections" właściwą treść i ustaw "published" na true.
const placeholderSections: ArticleSection[] = [
  {
    heading: "Lorem ipsum dolor sit amet",
    blocks: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    ],
  },
  {
    heading: "Sed ut perspiciatis unde omnis",
    blocks: [
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
      { list: ["Nemo enim ipsam voluptatem quia voluptas sit", "Neque porro quisquam est qui dolorem ipsum", "Quis autem vel eum iure reprehenderit", "At vero eos et accusamus et iusto odio"] },
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.",
    ],
  },
  {
    heading: "At vero eos et accusamus",
    blocks: [
      "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.",
      { subheading: "Temporibus autem quibusdam" },
      "Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae.",
      { subheading: "Itaque earum rerum hic" },
      "Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat.",
    ],
  },
  {
    heading: "Nam libero tempore",
    blocks: [
      "Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus.",
      { ordered: true, list: ["Et harum quidem rerum facilis est", "Quis nostrum exercitationem ullam corporis", "Vel illum qui dolorem eum fugiat"] },
      "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur.",
    ],
  },
];

/** The guide shows the articles in this order. To add one, copy an entry and give it a new slug. */
export const guideArticles: GuideArticle[] = [
  {
    slug: "brama-przesuwna-czy-dwuskrzydlowa",
    title: "Brama przesuwna czy dwuskrzydłowa – którą wybrać?",
    description: "Porównanie zalet, wad, kosztów i wymaganej przestrzeni.",
    image: "/portfolio/realizacja_31/WhatsApp Image 2026-09-11 at 18.59.06 (3).webp",
    imageAlt: "Grafitowa brama przesuwna z furtką i poziomym wypełnieniem",
    published: false,
    sections: placeholderSections,
  },
  {
    slug: "jak-wybrac-ogrodzenie-do-domu",
    title: "Jak wybrać ogrodzenie do swojego domu?",
    description: "Rodzaje ogrodzeń, stylistyka, trwałość oraz bezpieczeństwo.",
    image: "/portfolio/realizacja_9/WhatsApp Image 2026-09-11 at 18.51.02 (2).webp",
    imageAlt: "Ogrodzenie z poziomych profili wzdłuż drogi przed domem",
    imagePosition: "70% 50%",
    published: false,
    sections: placeholderSections,
  },
  {
    slug: "ile-kosztuje-brama-i-ogrodzenie-na-wymiar",
    title: "Ile kosztuje brama i ogrodzenie na wymiar?",
    description: "Omówienie czynników wpływających na wycenę.",
    image: "/portfolio/realizacja_25/WhatsApp Image 2026-09-11 at 18.51.11 (7).webp",
    imageAlt: "Brama dwuskrzydłowa z dwiema furtkami w białym murze",
    published: false,
    sections: placeholderSections,
  },
  {
    slug: "cynkowanie-ogniowe-i-malowanie-proszkowe",
    title: "Cynkowanie ogniowe i malowanie proszkowe – dlaczego warto?",
    description: "Wyjaśnienie metod zabezpieczania stali przed korozją.",
    image: "/portfolio/realizacja_24/WhatsApp Image 2026-09-11 at 18.51.11 (4).webp",
    imageAlt: "Ozdobna srebrna brama dwuskrzydłowa między ceglanymi słupkami",
    published: false,
    sections: placeholderSections,
  },
  {
    slug: "jak-dbac-o-bramy-i-ogrodzenia-metalowe",
    title: "Jak dbać o bramy i ogrodzenia metalowe, aby służyły przez lata?",
    description: "Praktyczne wskazówki dotyczące konserwacji, czyszczenia i przygotowania do zimy.",
    image: "/portfolio/realizacja_1/WhatsApp Image 2026-09-11 at 18.50.53 (1).webp",
    imageAlt: "Czarna brama dwuskrzydłowa na zaśnieżonym podjeździe",
    imagePosition: "45% 50%",
    published: false,
    sections: placeholderSections,
  },
  {
    slug: "jak-przygotowac-posesje-pod-montaz-ogrodzenia",
    title: "Jak przygotować posesję pod montaż ogrodzenia i bramy?",
    description: "Przygotowanie terenu, fundamentów oraz instalacji elektrycznej.",
    image: "/portfolio/realizacja_9/WhatsApp Image 2026-09-11 at 18.51.02 (1).webp",
    imageAlt: "Brama i ogrodzenie na posesji w trakcie prac ziemnych",
    imagePosition: "35% 50%",
    published: false,
    sections: placeholderSections,
  },
  {
    slug: "najczestsze-bledy-przy-wyborze-ogrodzenia",
    title: "Najczęstsze błędy przy wyborze ogrodzenia – jak ich uniknąć?",
    description: "Omówienie błędów dotyczących wymiarów, materiałów, zabezpieczeń i funkcjonalności.",
    image: "/portfolio/realizacja_40/WhatsApp Image 2026-12-20 at 11.56.13 (1).jpeg",
    imageAlt: "Brama, furtka i przęsło ogrodzenia z poziomych profili przy podjeździe",
    published: false,
    sections: placeholderSections,
  },
  {
    slug: "jak-dobrac-kolor-ogrodzenia-do-elewacji",
    title: "Jak dobrać kolor ogrodzenia do elewacji domu?",
    description: "Popularne kolory RAL oraz wskazówki dotyczące dopasowania ogrodzenia do architektury budynku.",
    image: "/portfolio/realizacja_25/WhatsApp Image 2026-09-11 at 18.51.12.webp",
    imageAlt: "Grafitowe przęsła ogrodzenia między białymi słupkami",
    published: false,
    sections: placeholderSections,
  },
  {
    slug: "jak-wybrac-balustrade-na-balkon-lub-taras",
    title: "Jak wybrać balustradę na balkon lub taras?",
    description: "Rodzaje balustrad, materiały, estetyka i bezpieczeństwo.",
    image: "/portfolio/realizacja_30/WhatsApp Image 2026-09-11 at 18.59.00 (2).webp",
    imageAlt: "Stalowa balustrada balkonowa z łukowym wypełnieniem",
    published: false,
    sections: placeholderSections,
  },
  {
    slug: "jak-powstaje-ogrodzenie-na-wymiar",
    title: "Od pomiaru do montażu – jak powstaje ogrodzenie na wymiar?",
    description: "Przedstawienie całego procesu realizacji indywidualnego zamówienia, od pierwszego kontaktu po montaż.",
    image: "/images/weldingHero.webp",
    imageAlt: "Spawanie stalowych profili w warsztacie",
    imagePosition: "50% 70%",
    published: false,
    sections: placeholderSections,
  },
];

export const publishedArticles = guideArticles.filter(({ published }) => published);
