"use client";

import { useCallback, useState } from "react";
import GalleryCard, { type GalleryProject } from "@/components/ui/GalleryCard";
import GalleryViewer from "@/components/ui/GalleryViewer";

interface GalleryContentProps {
  projects: GalleryProject[];
  categories: string[];
}

const ALL = "Wszystkie";

export default function GalleryContent({ projects, categories }: GalleryContentProps) {
  const [selectedCategory, setSelectedCategory] = useState(ALL);
  const [openId, setOpenId] = useState<number | null>(null);
  const closeViewer = useCallback(() => setOpenId(null), []);

  const inCategory = (category: string) =>
    category === ALL ? projects : projects.filter((project) => project.category === category);
  const visibleProjects = inCategory(selectedCategory);

  return (
    <section id="realizacje" className="pb-section pt-20 lg:pt-28" aria-labelledby="gallery-heading">
      <div className="shell grid gap-x-10 gap-y-6 lg:grid-cols-12 lg:items-end">
        <h2 id="gallery-heading" className="text-d2 lg:col-span-6">Zdjęcia realizacji według kategorii</h2>
        <div className="lg:col-span-5 lg:col-start-8">
          <p className="label">NASZE REALIZACJE</p>
          <p className="mt-1 max-w-[44ch] text-muted">
            Filtruj według kategorii, aby zobaczyć projekty, które Cię interesują
          </p>
        </div>
      </div>

      <div className="sticky top-[var(--header-h)] z-20 mt-10 border-y border-line bg-bg">
        <div className="shell">
          <div
            role="group"
            aria-label="Kategorie realizacji"
            className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-1.5 sm:-mx-3.5 sm:px-0"
          >
            {categories.map((category) => {
              const isSelected = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isSelected}
                  aria-label={`Pokaż realizacje z kategorii: ${category}`}
                  className={`relative flex h-14 shrink-0 items-center gap-2 px-3.5 font-display text-2xl font-bold transition-colors ${isSelected ? "text-ink" : "text-muted hover:text-ink"}`}
                >
                  {category}
                  <span className="font-sans text-sm font-medium tabular-nums">{inCategory(category).length}</span>
                  <span
                    className={`absolute inset-x-3.5 bottom-0 h-1.5 origin-left bg-brass transition-transform duration-300 ease-gate ${isSelected ? "" : "scale-x-0"}`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Liczba wyświetlonych realizacji: {visibleProjects.length}
      </p>

      <div className="shell mt-8">
        {visibleProjects.length > 0 ? (
          <ul
            key={selectedCategory}
            aria-label={`Lista realizacji dla kategorii: ${selectedCategory}`}
            className="flex animate-[fade-in_0.35s_ease-out] flex-wrap gap-x-3 gap-y-7 [--row:10rem] after:[content:''] after:[flex-grow:100000] md:gap-x-4 md:gap-y-9 md:[--row:15rem] xl:[--row:19rem]"
          >
            {visibleProjects.map((project) => (
              <GalleryCard key={project.id} project={project} onOpen={setOpenId} />
            ))}
          </ul>
        ) : (
          <div className="py-16" role="status">
            <h3 className="text-d3">Brak projektów w tej kategorii</h3>
            <p className="mt-2 text-muted">Spróbuj wybrać inną kategorię lub sprawdź później</p>
          </div>
        )}
      </div>

      {openId !== null && <GalleryViewer items={projects} startId={openId} onClose={closeViewer} />}
    </section>
  );
}
