import GateHero, { EmptySlats, Slat } from "@/components/ui/GateHero";
import { bindShortWords } from "@/lib/typography";

interface PageHeroProps {
  title: string;
  description: string;
  image?: string;
  imagePosition?: string;
}

export default function PageHero({
  title,
  description,
  image = "/images/weldingHero.webp",
  imagePosition = "30% 50%",
}: PageHeroProps) {
  return (
    <GateHero size="page" image={image} imagePosition={imagePosition}>
      <EmptySlats count={2} />
      <Slat className="pb-6 pt-7 lg:py-6">
        <h1 className="text-d1">{bindShortWords(title)}</h1>
      </Slat>
      <Slat className="py-6 lg:py-7">
        <p className="max-w-[52ch] text-lead text-muted">{bindShortWords(description)}</p>
      </Slat>
      <EmptySlats count={1} />
    </GateHero>
  );
}
