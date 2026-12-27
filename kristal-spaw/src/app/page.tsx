import JsonLd from "@/components/JsonLd";
import Hero from "@/containers/Hero";
import Services from "@/containers/Services";
import GalleryPreview from "@/containers/GalleryPreview";
import WhyUs from "@/containers/WhyUs";
import { businessId, pageMetadata, webPage } from "@/lib/seo";

export const metadata = pageMetadata("/");

export default function Home() {
  return (
    <>
      <JsonLd graph={[webPage("/", "WebPage", { mainEntity: { "@id": businessId } })]} />
      <Hero />
      <Services />
      <GalleryPreview />
      <WhyUs />
    </>
  );
}
