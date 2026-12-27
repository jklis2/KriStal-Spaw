import Image from "next/image";
import { bindShortWords } from "@/lib/typography";
import { business } from "@/lib/site";

interface PageHeroProps {
  title: string;
  description: string;
  image?: string;
  imagePosition?: string;
}

/** Keeps the company name on one line; browsers otherwise break it at the hyphen. */
function withUnbrokenName(text: string) {
  return text.split(business.name).flatMap((part, index) =>
    index === 0 ? [part] : [<span key={index} className="whitespace-nowrap">{business.name}</span>, part]
  );
}

/** Title and introduction on one baseline, above a photograph that runs from edge to edge. */
export default function PageHero({
  title,
  description,
  image = "/images/weldingHero.webp",
  imagePosition = "50% 62%",
}: PageHeroProps) {
  return (
    <section>
      <div className="shell grid items-end gap-x-8 gap-y-6 pb-9 pt-12 lg:grid-cols-12 lg:pb-12 lg:pt-20">
        <h1 className="text-d0 lg:col-span-8">{bindShortWords(title)}</h1>
        <p className="max-w-[44ch] text-lead text-muted lg:col-span-4 lg:pb-2">{withUnbrokenName(bindShortWords(description))}</p>
      </div>
      <div className="relative h-[clamp(17rem,50svh,42rem)] overflow-hidden bg-surface">
        <Image
          src={image}
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="(max-aspect-ratio: 1/1) 160vw, 100vw"
          quality={75}
          className="photo"
          style={{ objectPosition: imagePosition }}
        />
      </div>
    </section>
  );
}
