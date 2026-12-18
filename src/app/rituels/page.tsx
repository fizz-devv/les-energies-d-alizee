import type { Metadata } from "next";
import { Suspense } from "react";
import { ArrowUpRight, Info } from "lucide-react";
import { RitualsExplorer } from "@/components/RitualsExplorer";
import { BUSINESS } from "@/data/site";

export const metadata: Metadata = {
  title: "Soins & Rituels",
  description:
    "Découvrez la carte complète des soins et tarifs de Les énergies d'Alizée à Téthieu : Head Spa, Kobido, Hydrofacial Dermopro Casmara, Magnetic Face, massages holistiques et drainage lymphatique.",
  alternates: {
    canonical: "/rituels",
  },
};

export default function RituelsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      {/* Block 1 — Clean Header */}
      <header className="max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9C8763]">
          Tarifs &amp; Prestations
        </p>
        <h1 className="mt-2 font-display text-4xl leading-tight text-[#17221D] sm:text-5xl">
          Soins &amp; Rituels
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4A5851]">
          Des soins holistiques, facialistes et crâniens pensés sur mesure dans
          un espace privé à Téthieu. Toutes les séances se réservent directement
          en ligne sur Planity.
        </p>
      </header>

      {/* Block 2 — Interactive Menu */}
      <section className="mt-10">
        <Suspense
          fallback={
            <div className="rounded-xl border border-[#1C3128]/12 bg-white p-8 text-sm text-[#4A5851]">
              Chargement de la carte des soins…
            </div>
          }
        >
          <RitualsExplorer />
        </Suspense>
      </section>

      {/* Block 3 — Preparation Box + Planity CTA */}
      <section className="mt-14 rounded-2xl border border-[#1C3128]/12 bg-[#EAEFE9] p-6 sm:p-8">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-[#1C3128]">
              <Info className="h-4 w-4 text-[#9C8763]" aria-hidden="true" />
              Avant votre séance
            </div>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#17221D]">
              <li>
                <strong>Head Spa :</strong> merci de venir les cheveux lavés de
                la veille et démêlés (séchage possible sur place, pas de
                brushing).
              </li>
              <li>
                <strong>Soins visage &amp; facialisme :</strong> merci d&apos;arriver
                démaquillée (en particulier les yeux).
              </li>
              <li>
                <strong>Règlement sur place :</strong> chèque ou espèces.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2.5 lg:col-span-4 lg:items-end">
            <a
              href={BUSINESS.links.planity}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1C3128] px-5 py-3.5 text-sm font-medium text-[#F5F6F2] transition-colors hover:bg-[#14251E] lg:w-auto"
            >
              Réserver sur Planity
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <p className="text-xs text-[#4A5851]">
              Agenda ouvert sur 2 mois glissants
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
