import Image from "next/image";
import Link from "next/link";
import type { GuideArticle } from "@/consts/guideArticles";
import { bindShortWords } from "@/lib/typography";

interface GuideCardProps {
  article: GuideArticle;
  /** The first article opens the guide across the full width on large screens. */
  featured?: boolean;
}

export default function GuideCard({ article, featured = false }: GuideCardProps) {
  const { slug, title, description, image, imageAlt, imagePosition } = article;

  return (
    <article className={`group relative flex h-full flex-col ${featured ? "lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-8" : ""}`}>
      <div className={`unveil relative aspect-[3/2] overflow-hidden bg-surface ${featured ? "lg:col-span-8" : ""}`}>
        {/* Panoramas are rendered wider than the tile they fill, hence the generous sizes. */}
        <Image
          src={image}
          alt={imageAlt}
          fill
          loading="lazy"
          sizes={featured ? "(min-width: 1024px) 75vw, (min-width: 768px) 65vw, 130vw" : "(min-width: 1024px) 45vw, (min-width: 768px) 65vw, 130vw"}
          quality={75}
          className="photo photo-zoom"
          style={{ objectPosition: imagePosition }}
        />
      </div>
      <div className={`flex flex-1 flex-col items-start ${featured ? "mt-6 lg:col-span-4 lg:mt-0" : "mt-6"}`}>
        <h2 className={`slide-in tracking-normal ${featured ? "text-[clamp(2rem,2.5vw,3rem)] lg:text-d2" : "text-[clamp(2rem,2.5vw,3rem)]"} leading-none`}>
          {bindShortWords(title)}
        </h2>
        <p className="slide-in mb-5 mt-4 max-w-[46ch] text-muted">{bindShortWords(description)}</p>
        <Link
          href={`/poradnik/${slug}`}
          prefetch={false}
          aria-label={`Czytaj więcej: ${title}`}
          className="appear link mt-auto inline-block after:absolute after:inset-0"
        >
          Czytaj więcej
        </Link>
      </div>
    </article>
  );
}
