import type { ReactNode } from "react";

interface LegalPageProps {
  title: string;
  updated: string;
  children: ReactNode;
}

export default function LegalPage({ title, updated, children }: LegalPageProps) {
  return (
    <article className="shell pb-section pt-16 lg:pt-24">
      <h1 className="text-d1">{title}</h1>
      <p className="mb-14 mt-5 text-muted">{updated}</p>
      <div className="legal">{children}</div>
      <p className="border-t border-line pt-6 text-sm text-muted">
        &copy; {new Date().getFullYear()} KriStal-Spaw Krzysztof Rączka. Wszelkie prawa zastrzeżone.
      </p>
    </article>
  );
}
