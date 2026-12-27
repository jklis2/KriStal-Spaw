import type { ReactNode } from "react";

interface StatusPageProps {
  code: string;
  label: string;
  title: string;
  children: ReactNode;
}

/** Shared frame of the 404 and error pages: the code stands behind an unfinished gate. */
export default function StatusPage({ code, label, title, children }: StatusPageProps) {
  return (
    <section className="shell grid min-h-[calc(100svh-var(--header-h))] items-center gap-x-8 gap-y-10 py-16 lg:grid-cols-12">
      <h1 className="status-code font-display text-[clamp(11rem,26vw,27rem)] font-black leading-[0.8] lg:col-span-6">
        {code}
      </h1>
      <div className="lg:col-span-6">
        <p className="label">{label}</p>
        <h2 className="mt-3 text-d2">{title}</h2>
        <div className="mt-6 max-w-[56ch] space-y-5 text-muted">{children}</div>
      </div>
    </section>
  );
}
