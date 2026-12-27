import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/ui/PageHero";
import GalleryContent from "@/components/ui/GalleryContent";
import { galleryItems, categories } from "@/consts/galleryItems";
import { publicImageSize } from "@/lib/image-size";
import { businessId, pageMetadata, webPage } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

export const metadata = pageMetadata("/galeria");

const projects = galleryItems.map((item) => {
  const { width, height } = publicImageSize(item.images[0]);
  return { ...item, coverRatio: width / height };
});

// Every completed project is tied to the company that made it.
const projectImages = galleryItems.map(({ id, title, imageAlt, category, images }) => ({
  "@type": "ImageObject",
  "@id": siteUrl(`/galeria#realizacja-${id}`),
  name: imageAlt,
  caption: title,
  keywords: category,
  contentUrl: siteUrl(images[0]),
  creator: { "@id": businessId },
}));

export default function Gallery() {
  return (
    <>
      <JsonLd graph={[webPage("/galeria", "ImageGallery", { image: projectImages })]} />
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
