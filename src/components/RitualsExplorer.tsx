"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Clock } from "lucide-react";
import {
  BUSINESS,
  RITUAL_CATEGORIES,
  RITUALS,
  type RitualCategoryId,
} from "@/data/site";

const VALID_CATEGORIES = new Set<RitualCategoryId>(
  RITUAL_CATEGORIES.map((c) => c.id)
);

export function RitualsExplorer() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("categorie") as RitualCategoryId | null;
  const [activeCategory, setActiveCategory] = useState<RitualCategoryId>(
    initialParam && VALID_CATEGORIES.has(initialParam) ? initialParam : "tous"
  );

  useEffect(() => {
    const cat = searchParams.get("categorie") as RitualCategoryId | null;
    if (cat && VALID_CATEGORIES.has(cat)) {
      setActiveCategory(cat);
    }
  }, [searchParams]);

  const categoriesToDisplay =
    activeCategory === "tous"
      ? RITUAL_CATEGORIES.filter((c) => c.id !== "tous")
      : RITUAL_CATEGORIES.filter((c) => c.id === activeCategory);

  return (
    <div>
      {/* Interactive category filter bar */}
      <div
        role="tablist"
        aria-label="Filtrer les soins par catégorie"
        className="flex flex-wrap gap-2 border-b border-[#1C3128]/12 pb-6"
      >
        {RITUAL_CATEGORIES.map((category) => {
          const isSelected = activeCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveCategory(category.id)}
              className={`rounded-lg px-3.5 py-2 text-sm transition-colors ${
                isSelected
                  ? "bg-[#1C3128] font-medium text-[#F5F6F2]"
                  : "border border-[#1C3128]/12 bg-white text-[#4A5851] hover:border-[#1C3128]/30 hover:text-[#1C3128]"
              }`}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      {/* Ritual groups */}
      <div className="mt-10 space-y-12">
        {categoriesToDisplay.map((category) => {
          const items = RITUALS.filter((r) => r.category === category.id);
          if (items.length === 0) return null;

          return (
            <section key={category.id} aria-labelledby={`cat-${category.id}`}>
              <div className="mb-5 flex items-baseline justify-between gap-4 border-b border-[#1C3128]/12 pb-3">
                <h2
                  id={`cat-${category.id}`}
                  className="font-display text-3xl text-[#1C3128] sm:text-4xl"
                >
                  {category.label}
                </h2>
                <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#4A5851]">
                  {items.length} {items.length > 1 ? "soins" : "soin"}
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {items.map((ritual) => (
                  <article
                    key={ritual.id}
                    className="flex flex-col justify-between rounded-xl border border-[#1C3128]/12 bg-white p-5 transition-colors hover:border-[#1C3128]/30 sm:p-6"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-2xl leading-snug text-[#17221D]">
                          {ritual.name}
                        </h3>
                        {ritual.highlight && (
                          <span className="shrink-0 rounded-md bg-[#EAEFE9] px-2.5 py-1 text-[11px] font-medium text-[#1C3128]">
                            Signature
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#4A5851]">
                        {ritual.description}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-col gap-3 border-t border-[#1C3128]/10 pt-4">
                      <ul className="space-y-1.5">
                        {ritual.options.map((opt) => (
                          <li
                            key={`${ritual.id}-${opt.duration}`}
                            className="flex items-center justify-between gap-3 text-sm"
                          >
                            <span className="inline-flex items-center gap-1.5 text-[#4A5851]">
                              <Clock
                                className="h-3.5 w-3.5 text-[#9C8763]"
                                aria-hidden="true"
                              />
                              <span>
                                {opt.duration}
                                {opt.note ? ` (${opt.note})` : ""}
                              </span>
                            </span>
                            <span className="font-semibold tabular-nums text-[#1C3128]">
                              {opt.price}
                            </span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-1">
                        <a
                          href={BUSINESS.links.planity}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#1C3128] underline decoration-[#1C3128]/30 underline-offset-4 transition-colors hover:decoration-[#1C3128]"
                        >
                          Réserver ce soin sur Planity
                          <ArrowUpRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
