import Image from "next/image";
import Link from "next/link";
import type { OfferItem } from "@/consts/offerItems";

interface OfferCardProps {
  offer: OfferItem;
  /** Aspect ratio classes of the photograph. */
  photo: string;
  sizes: string;
  className: string;
  /** Wide rows place the heading beside the text instead of above it. */
  wide?: boolean;
}

export default function OfferCard({ offer, photo, sizes, className, wide = false }: OfferCardProps) {
  const { id, title, description, image, imageAlt } = offer;

  return (
    <article id={id} className={`group relative ${className}`}>
      <div className={`unveil relative overflow-hidden bg-surface ${photo}`}>
        <Image
          src={image}
          alt={imageAlt}
          fill
          loading="lazy"
          sizes={sizes}
          quality={75}
          className="photo photo-zoom"
        />
      </div>
      <div className={wide ? "mt-6 grid gap-x-8 gap-y-3 lg:grid-cols-12" : "mt-6"}>
        <h3 className={`slide-in font-display text-d2 font-semibold tracking-normal ${wide ? "lg:col-span-7" : ""}`}>{title}</h3>
        <div className={wide ? "lg:col-span-5 lg:pt-1.5" : "mt-3"}>
          <p className="slide-in max-w-[46ch] text-muted">{description}</p>
          <Link
            href="/kontakt#kontakt"
            aria-label={`Zapytaj o wycenę: ${title}`}
            className="appear link mt-4 inline-block after:absolute after:inset-0"
          >
            Zapytaj o wycenę
          </Link>
        </div>
      </div>
    </article>
  );
}
