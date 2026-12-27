import type { ReactNode } from "react";
import { bindShortWords } from "@/lib/typography";

interface SectionHeaderProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

/** A large heading, with its introduction hung on the right-hand columns. */
export default function SectionHeader({ title, subtitle, children }: SectionHeaderProps) {
  return (
    <header className="grid gap-x-8 gap-y-8 lg:grid-cols-12 lg:items-end">
      <h2 className="slide-in text-d1 lg:col-span-7">{bindShortWords(title)}</h2>
      <div className="slide-in lg:col-span-5 xl:col-span-4 xl:col-start-9">
        <p className="label">{subtitle}</p>
        <div className="mt-2 max-w-[54ch] text-lead">{children}</div>
      </div>
    </header>
  );
}
