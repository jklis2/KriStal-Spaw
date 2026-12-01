import JsonLd from "@/components/JsonLd";
import SmallHeroSection from "@/components/ui/SmallHeroSection";
import GalleryContent from "@/components/ui/GalleryContent";
import { galleryItems, categories } from "@/consts/galleryItems";
import { pageMetadata, webPage } from "@/lib/seo";

export const metadata = pageMetadata("/galeria");

export default function Gallery() {
  return (
    <>
      <JsonLd graph={[webPage("/galeria", "ImageGallery")]} />
      <SmallHeroSection
        title="Galeria realizacji"
        description="Zobacz zdjęcia wykonanych przez KriStal-Spaw bram, ogrodzeń, balustrad i innych projektów stalowych."
      />
      <GalleryContent galleryItems={galleryItems} categories={categories} />
    </>
  );
}
