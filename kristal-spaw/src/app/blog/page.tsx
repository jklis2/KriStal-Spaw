import SmallHeroSection from "@/components/ui/SmallHeroSection";
import BlogContent from "@/components/ui/BlogContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/blog");

export default function Blog() {
  return (
    <>
      <SmallHeroSection
        title="Blog"
        description="Artykuły i poradniki KriStal-Spaw są w przygotowaniu."
      />
      <BlogContent />
    </>
  );
}
