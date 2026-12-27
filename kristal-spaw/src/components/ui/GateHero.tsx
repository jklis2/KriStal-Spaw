import Image from "next/image";
import type { ReactNode } from "react";

interface GateHeroProps {
  size: "home" | "page";
  image: string;
  imagePosition?: string;
  children: ReactNode;
}

/** A steel slat of the gate that carries text. */
export function Slat({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`slat slat-body ${className}`}>{children}</div>;
}

export function EmptySlats({ count }: { count: number }) {
  return Array.from({ length: count }, (_, index) => (
    <div key={index} className="slat slat-fill" aria-hidden="true" />
  ));
}

/**
 * The page's text is mounted on the slats of a gate, with the photograph behind it.
 * On large screens the whole gate slides; on small ones a separate leaf uncovers the photo above the text.
 */
export default function GateHero({ size, image, imagePosition = "50% 50%", children }: GateHeroProps) {
  return (
    <section className="gate-hero" data-size={size}>
      <div className="gate-photo">
        <Image
          src={image}
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="(min-width: 1024px) 66vw, 100vw"
          quality={75}
          className="object-cover"
          style={{ objectPosition: imagePosition }}
        />
      </div>
      <div className="gate-opening" aria-hidden="true">
        {size === "home" && (
          <div className="gate-leaf">
            {Array.from({ length: 5 }, (_, index) => <div key={index} className="flex-1 bg-bg" />)}
          </div>
        )}
      </div>
      <div className="gate">
        {children}
        <div className="gate-post" aria-hidden="true" />
      </div>
    </section>
  );
}
