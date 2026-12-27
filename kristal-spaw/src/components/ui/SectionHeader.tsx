import type { ReactNode } from "react";
import { bindShortWords } from "@/lib/typography";

interface SectionHeaderProps {
  id?: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}

/** Heading on top; below it the short label sits beside the paragraph it introduces. */
export default function SectionHeader({ id, title, subtitle, children }: SectionHeaderProps) {
  return (
    <header>
      <h2 id={id} className="max-w-[16ch] text-d1">{bindShortWords(title)}</h2>
      {children && (
        <div className="mt-8 grid gap-x-10 gap-y-3 md:mt-10 md:grid-cols-12">
          {subtitle && <p className="md:col-span-3"><span className="label">{subtitle}</span></p>}
          <div className="max-w-[60ch] text-lead text-muted md:col-span-9">{children}</div>
        </div>
      )}
    </header>
  );
}
