import JsonLd from "@/components/JsonLd";
import GuideCard from "@/components/ui/GuideCard";
import PageHero from "@/components/ui/PageHero";
import { guideArticles, publishedArticles } from "@/consts/guideArticles";
import { pageMetadata, webPage } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

export const metadata = pageMetadata("/poradnik");

const publishedList = {
  mainEntity: {
    "@type": "ItemList",
    itemListElement: publishedArticles.map(({ slug, title }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: title,
      url: siteUrl(`/poradnik/${slug}`),
    })),
  },
};

export default function Guide() {
  return (
    <>
      <JsonLd graph={[webPage("/poradnik", "CollectionPage", publishedArticles.length > 0 ? publishedList : {})]} />
      <PageHero
        title="Poradnik"
        description="Praktyczne wskazówki i porady dotyczące wyboru, montażu oraz pielęgnacji bram, ogrodzeń i konstrukcji metalowych."
        image="/portfolio/realizacja_33/WhatsApp Image 2026-09-11 at 18.59.13 (1).webp"
        imagePosition="50% 40%"
      />
      <section className="py-section" aria-label="Artykuły">
        <ul className="shell grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-24">
          {guideArticles.map((article, index) => (
            <li key={article.slug} className={index === 0 ? "lg:col-span-3" : undefined}>
              <GuideCard article={article} featured={index === 0} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
