import { Fragment } from "react";
import Link from "next/link";

interface BreadcrumbsProps {
  parents: { label: string; href: string }[];
  current: string;
}

export default function Breadcrumbs({ parents, current }: BreadcrumbsProps) {
  return (
    <nav aria-label="Ścieżka nawigacji" className="text-sm leading-snug text-muted">
      <ol className="flex items-center gap-x-2.5">
        {parents.map(({ label, href }) => (
          <Fragment key={href}>
            <li>
              <Link href={href} prefetch={false} className="inline-block py-2 transition-colors hover:text-ink hover:underline">
                {label}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
          </Fragment>
        ))}
        {/* Long titles are cut to one line on small screens; the heading below shows them in full. */}
        <li aria-current="page" className="min-w-0 truncate py-2 text-ink">{current}</li>
      </ol>
    </nav>
  );
}
