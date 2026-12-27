import Image from "next/image";
import type { GalleryItem } from "@/consts/galleryItems";
import { photoCountLabel } from "@/lib/photo-count";

export interface GalleryProject extends GalleryItem {
  /** Width / height of the cover photo. */
  coverRatio: number;
}

interface GalleryCardProps {
  project: GalleryProject;
  onOpen: (id: number) => void;
}

// Very tall and very wide phone panoramas are trimmed a little to keep rows balanced.
const MIN_RATIO = 0.74;
const MAX_RATIO = 1.9;

/** A cover in a justified row: tiles share one height and grow in proportion to their own shape. */
export default function GalleryCard({ project, onOpen }: GalleryCardProps) {
  const { id, title, imageAlt, category, images, coverRatio } = project;
  const ratio = Math.min(MAX_RATIO, Math.max(MIN_RATIO, coverRatio));
  const countLabel = photoCountLabel(images.length);
  // A cropped panorama is rendered wider than its tile, so it needs a larger source.
  const sourceScale = Math.max(1, coverRatio / ratio);

  return (
    <li
      className="min-w-0 max-w-full [flex-basis:calc(var(--ratio)*var(--row))]"
      style={{ "--ratio": ratio, flexGrow: ratio * 100 } as React.CSSProperties}
    >
      <article aria-label={imageAlt} itemScope itemType="https://schema.org/ImageObject">
        <button
          type="button"
          onClick={() => onOpen(id)}
          className="group block w-full text-left"
          aria-label={`Powiększ zdjęcie: ${imageAlt}, ${countLabel}`}
        >
          <figure>
            <div className="relative overflow-hidden bg-surface" style={{ aspectRatio: ratio }}>
              <Image
                src={images[0]}
                alt={imageAlt}
                fill
                loading="lazy"
                decoding="async"
                sizes={`(min-width: 768px) ${Math.round(ratio * 27 * sourceScale)}vw, ${Math.round(Math.min(100, ratio * 70) * sourceScale)}vw`}
                quality={70}
                className="object-cover transition-transform duration-700 ease-gate group-hover:scale-[1.04]"
                itemProp="contentUrl"
              />
              <span
                className="absolute inset-x-0 bottom-0 h-1.5 origin-left scale-x-0 bg-brass transition-transform duration-500 ease-gate group-hover:scale-x-100 group-focus-visible:scale-x-100"
                aria-hidden="true"
              />
            </div>
            <div className="mt-2.5 text-sm leading-snug md:text-[0.9375rem]" aria-hidden="true">
              <p className="font-semibold">{imageAlt}</p>
              <p className="mt-0.5 text-[0.8125rem] text-muted md:text-sm">{category}, {countLabel}</p>
            </div>
            <figcaption className="sr-only" itemProp="caption">{title}</figcaption>
          </figure>
        </button>
      </article>
    </li>
  );
}
