import { useMemo, useState } from "react";
import { Section, FilterSelect, FilterTabs, ShowcaseCard } from "@/components/blocks";
import { FadeIn } from "@/components/motion";
import { RouteLink } from "@/components/ui";
import { KIND_LABELS, PROJECT_FILTERS, PROJECTS } from "@/constants/home";
import type { ProjectKind } from "@/types";

type Filter = "all" | ProjectKind;

/** «أعمالنا» gallery — the works-page filtering gets the shared
 * `FilterTabs` (cream default) + `FilterSelect` mobile swap, above a
 * featured-first grid: full-height hero tile, then the remaining
 * projects in paired rows. Content = `@/constants/home` projects
 * (real project registry). */
function WorksGallery() {
  const [filter, setFilter] = useState<Filter>("all");
  const filtered = useMemo(
    () =>
      filter === "all"
        ? PROJECTS
        : PROJECTS.filter((project) => project.kind === filter),
    [filter],
  );
  const featured = filtered[0];
  const cards = filtered.slice(1);

  return (
    <Section tone="background" containerClassName="py-16 md:py-20">
      {/* Shared filter pattern (same wiring as the home works band): native select below `md`, text tabs above. */}
      <FilterSelect
        value={filter}
        onChange={(id) => setFilter(id as Filter)}
        options={PROJECT_FILTERS}
        ariaLabel="تصفية الأعمال"
      />
      <FadeIn>
        <FilterTabs
          value={filter}
          onChange={(id) => setFilter(id as Filter)}
          options={PROJECT_FILTERS}
          ariaLabel="تصفية الأعمال"
        />
      </FadeIn>

      {featured && (
        <FadeIn className="mt-16" delay={0.08}>
          <RouteLink href={`/works/${featured.id}`}>
            <ShowcaseCard
              title={featured.title}
              chip={KIND_LABELS[featured.kind]}
              image={featured.image}
              gradient={featured.gradient}
              className="h-120 md:h-180"
            />
          </RouteLink>
        </FadeIn>
      )}

      {cards.length > 0 && (
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {cards.map((project, index) => (
            <FadeIn key={project.id} delay={index * 0.06}>
              <RouteLink href={`/works/${project.id}`}>
                <ShowcaseCard
                  title={project.title}
                  chip={KIND_LABELS[project.kind]}
                  image={project.image}
                  gradient={project.gradient}
                />
              </RouteLink>
            </FadeIn>
          ))}
        </div>
      )}

    </Section>
  );
}

export { WorksGallery };
