import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/ui/PageHero";
import GalleryContent from "@/components/ui/GalleryContent";
import { galleryItems, categories } from "@/consts/galleryItems";
import { publicImageSize } from "@/lib/image-size";
import { pageMetadata, webPage } from "@/lib/seo";

export const metadata = pageMetadata("/galeria");

const projects = galleryItems.map((item) => {
  const { width, height } = publicImageSize(item.images[0]);
  return { ...item, coverRatio: width / height };
});

export default function Gallery() {
  return (
    <>
      <JsonLd graph={[webPage("/galeria", "ImageGallery")]} />
      <PageHero
        title="Galeria realizacji"
        description="Zobacz zdjęcia wykonanych przez KriStal-Spaw bram, ogrodzeń, balustrad i innych projektów stalowych."
        image="/portfolio/realizacja_29/WhatsApp Image 2026-09-11 at 18.58.55.webp"
        imagePosition="60% 40%"
      />
      <GalleryContent projects={projects} categories={categories} />
    </>
  );
}
