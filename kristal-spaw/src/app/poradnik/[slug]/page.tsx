import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import ArticleBody from "@/components/ui/ArticleBody";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PageHero from "@/components/ui/PageHero";
import { guideArticles, type GuideArticle } from "@/consts/guideArticles";
import { publicImageSize } from "@/lib/image-size";
import { articleNode, buildMetadata } from "@/lib/seo";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

// Every article is generated at build time; any other address is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => guideArticles.map(({ slug }) => ({ slug }));

async function getArticle(params: ArticlePageProps["params"]): Promise<GuideArticle> {
  const { slug } = await params;
  return guideArticles.find((article) => article.slug === slug) ?? notFound();
}

const pageInfo = ({ title, description, image, imageAlt }: GuideArticle) => ({
  title,
  description,
  image: { url: image, alt: imageAlt, ...publicImageSize(image) },
});

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const article = await getArticle(params);
  return buildMetadata(`/poradnik/${article.slug}`, pageInfo(article), article.published);
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = await getArticle(params);
  const { slug, title, description, image, imageAlt, imagePosition, published, sections } = article;

  return (
    <>
      {published && <JsonLd graph={[articleNode(`/poradnik/${slug}`, pageInfo(article))]} />}
      <article>
        <PageHero
          size="compact"
          title={title}
          description={description}
          image={image}
          imageAlt={imageAlt}
          imagePosition={imagePosition ?? "50% 50%"}
          breadcrumbs={
            <Breadcrumbs parents={[{ label: "Start", href: "/" }, { label: "Poradnik", href: "/poradnik" }]} current={title} />
          }
        />
        <div className="shell pb-section pt-16 lg:pt-24">
          <ArticleBody sections={sections} />
          <p className="border-t border-line pt-8">
            <Link href="/poradnik" prefetch={false} className="link">Wróć do poradnika</Link>
          </p>
        </div>
      </article>
    </>
  );
}
