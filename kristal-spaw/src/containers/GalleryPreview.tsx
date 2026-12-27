import Image from "next/image";
import Link from "next/link";
import ButtonLink from "@/components/ui/ButtonLink";
import SectionHeader from "@/components/ui/SectionHeader";
import SlatEdge from "@/components/ui/SlatEdge";
import { featuredPreview, galleryPreviewItems } from "@/consts/galleryPreviewItems";

export default function GalleryPreview() {
  return (
    <section>
      <SlatEdge />
      <div className="tone-deep pb-section pt-20 lg:pt-28">
        <div className="shell">
          <SectionHeader title="Nasze Realizacje" subtitle="GALERIA">
            <p>
              Prezentujemy wybrane projekty z naszego portfolio. Każda realizacja to
              połączenie precyzji, jakości i estetyki.
            </p>
          </SectionHeader>

          <div className="mt-14 grid gap-x-8 gap-y-12 lg:mt-20 lg:grid-cols-12">
            <figure className="flex flex-col lg:col-span-5">
              <div className="unveil relative aspect-[3/4] overflow-hidden md:aspect-[5/4] lg:aspect-auto lg:flex-1">
                <Image
                  src={featuredPreview.src}
                  alt={featuredPreview.alt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  quality={75}
                  className="object-cover object-[50%_62%]"
                />
              </div>
              <figcaption className="mt-5">
                <p className="text-sm text-muted">{featuredPreview.category}</p>
                <h3 className="mt-1 text-d3">{featuredPreview.alt}</h3>
                <p className="mb-5 mt-3 max-w-[48ch] text-muted">
                  Taras z metalową balustradą i lekkim zadaszeniem, zapewniający trwałość oraz estetyczne wykończenie przestrzeni przy domu.
                </p>
                <Link href="/galeria" className="link">Zobacz galerię realizacji</Link>
              </figcaption>
            </figure>

            <ul className="flex flex-col gap-12 lg:col-span-7 lg:gap-9">
              {galleryPreviewItems.map((item) => (
                <li key={item.src}>
                  <figure>
                    <div className="unveil overflow-hidden">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        width={item.width}
                        height={item.height}
                        sizes="(min-width: 1024px) 56vw, 100vw"
                        quality={75}
                        className="h-auto w-full"
                      />
                    </div>
                    <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6">
                      <h3 className="text-d4">{item.alt}</h3>
                      <p className="text-sm text-muted">{item.category}</p>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-20 grid items-end gap-x-8 gap-y-9 border-t border-line pt-12 lg:mt-28 lg:grid-cols-12">
            <p className="max-w-[72ch] text-lead lg:col-span-8">
              Każdą bramę realizujemy na wymiar, dopasowując projekt do potrzeb klienta. Konstrukcja wykonywana jest ze stali poddawanej ocynkowaniu ogniowemu. Każda brama posiada otwory technologiczne, co daje pewność, że elementy zostały prawidłowo ocynkowane i zapewniają pełną ochronę antykorozyjną oraz wysoką jakość wykonania. Całość wykańczamy lakierowaniem proszkowym oraz uzupełniamy o automatykę i precyzyjny montaż.
            </p>
            <div className="lg:col-span-4 lg:text-right">
              <ButtonLink href="/galeria">Zobacz więcej projektów</ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
