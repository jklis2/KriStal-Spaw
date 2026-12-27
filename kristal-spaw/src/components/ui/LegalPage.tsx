import type { ReactNode } from "react";
import JsonLd from "@/components/JsonLd";
import { webPage, type PagePath } from "@/lib/seo";

interface LegalPageProps {
  path: PagePath;
  title: string;
  updated: string;
  children: ReactNode;
}

export default function LegalPage({ path, title, updated, children }: LegalPageProps) {
  return (
    <article className="shell pb-section pt-16 lg:pt-24">
      <JsonLd graph={[webPage(path)]} />
      <h1 className="text-d1">{title}</h1>
      <p className="mb-14 mt-5 text-muted">{updated}</p>
      <div className="longform">{children}</div>
      <p className="border-t border-line pt-6 text-sm text-muted">
        &copy; {new Date().getFullYear()} KriStal-Spaw Krzysztof Rączka. Wszelkie prawa zastrzeżone.
      </p>
    </article>
  );
}
