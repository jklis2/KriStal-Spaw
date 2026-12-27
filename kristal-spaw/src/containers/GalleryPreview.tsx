import Image from "next/image";
import Link from "next/link";
import ButtonLink from "@/components/ui/ButtonLink";
import SectionHeader from "@/components/ui/SectionHeader";
import SlatEdge from "@/components/ui/SlatEdge";
import { featuredPreview, galleryPreviewItems } from "@/consts/galleryPreviewItems";

/** Every photograph keeps its own proportions: one tall panorama beside three wide ones. */
export default function GalleryPreview() {
  return (
    <>
      <SlatEdge />
      <section className="tone-deep pb-section pt-[calc(theme(spacing.section)-var(--edge-h))]">
        <div className="shell">
          <SectionHeader title="Nasze Realizacje" subtitle="GALERIA">
            <p>
              Prezentujemy wybrane projekty z naszego portfolio. Każda realizacja to
              połączenie precyzji, jakości i estetyki.
            </p>
          </SectionHeader>

          <div className="mt-14 grid gap-x-8 gap-y-14 lg:mt-24 lg:grid-cols-12">
            <figure className="lg:col-span-5 lg:pr-[8%]">
              <Image
                src={featuredPreview.src}
                alt={featuredPreview.alt}
                width={featuredPreview.width}
                height={featuredPreview.height}
                sizes="(min-width: 1024px) 38vw, 100vw"
                quality={75}
                className="unveil photo aspect-[3/4] w-full object-[50%_70%] md:aspect-[5/4] lg:aspect-[921/1800]"
              />
              <figcaption className="slide-in mt-5">
                <h3 className="text-d3">{featuredPreview.alt}</h3>
                <p className="mt-0.5 text-sm text-muted">{featuredPreview.category}</p>
                <p className="mb-5 mt-4 max-w-[46ch] text-muted">
                  Taras z metalową balustradą i lekkim zadaszeniem, zapewniający trwałość oraz estetyczne wykończenie przestrzeni przy domu.
                </p>
                <Link href="/galeria" className="link">Zobacz galerię realizacji</Link>
              </figcaption>
            </figure>

            <ul className="flex flex-col justify-between gap-14 lg:col-span-7">
              {galleryPreviewItems.map((item) => (
                <li key={item.src}>
                  <figure>
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      sizes="(min-width: 1024px) 56vw, 100vw"
                      quality={75}
                      className="unveil photo h-auto w-full"
                    />
                    <figcaption className="slide-in mt-4 flex flex-wrap items-baseline justify-between gap-x-6">
                      <h3 className="text-d4">{item.alt}</h3>
                      <p className="text-sm text-muted">{item.category}</p>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-20 grid items-end gap-x-8 gap-y-10 lg:mt-36 lg:grid-cols-12">
            <p className="slide-in text-statement lg:col-span-9">
              Każdą bramę realizujemy na wymiar, dopasowując projekt do potrzeb klienta. Konstrukcja wykonywana jest ze stali poddawanej ocynkowaniu ogniowemu. Każda brama posiada otwory technologiczne, co daje pewność, że elementy zostały prawidłowo ocynkowane i zapewniają pełną ochronę antykorozyjną oraz wysoką jakość wykonania. Całość wykańczamy lakierowaniem proszkowym oraz uzupełniamy o automatykę i precyzyjny montaż.
            </p>
            <div className="lg:col-span-3 lg:text-right">
              <ButtonLink href="/galeria">Zobacz więcej projektów</ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
