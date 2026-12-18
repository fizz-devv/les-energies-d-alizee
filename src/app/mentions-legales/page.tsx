import type { Metadata } from "next";
import { BUSINESS } from "@/data/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales officielles de Les énergies d'Alizée — Alizée Lola Camblat, entrepreneur individuel à Téthieu (40990).",
  alternates: {
    canonical: "/mentions-legales",
  },
};

export default function MentionsLegalesPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
      <header>
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9C8763]">
          Informations réglementaires
        </p>
        <h1 className="mt-2 font-display text-4xl text-[#17221D] sm:text-5xl">
          Mentions légales
        </h1>
      </header>

      <div className="mt-10 space-y-6">
        <section className="rounded-xl border border-[#1C3128]/12 bg-white p-6">
          <h2 className="font-display text-2xl text-[#1C3128]">
            Éditeur du site
          </h2>
          <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#4A5851]">
                Nom commercial
              </dt>
              <dd className="mt-0.5 font-medium text-[#17221D]">
                {BUSINESS.name}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#4A5851]">
                Responsable de publication
              </dt>
              <dd className="mt-0.5 font-medium text-[#17221D]">
                {BUSINESS.practitioner}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#4A5851]">
                Forme juridique
              </dt>
              <dd className="mt-0.5 text-[#17221D]">{BUSINESS.legalForm}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#4A5851]">
                Code NAF
              </dt>
              <dd className="mt-0.5 text-[#17221D]">{BUSINESS.naf}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#4A5851]">
                SIREN / SIRET
              </dt>
              <dd className="mt-0.5 tabular-nums text-[#17221D]">
                {BUSINESS.siren} / {BUSINESS.siret}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#4A5851]">
                Adresse
              </dt>
              <dd className="mt-0.5 text-[#17221D]">{BUSINESS.address.full}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#4A5851]">
                E-mail
              </dt>
              <dd className="mt-0.5 text-[#17221D]">{BUSINESS.email}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#4A5851]">
                Téléphone
              </dt>
              <dd className="mt-0.5 text-[#17221D]">{BUSINESS.phoneDisplay}</dd>
            </div>
          </dl>
        </section>

        <section className="rounded-xl border border-[#1C3128]/12 bg-white p-6">
          <h2 className="font-display text-2xl text-[#1C3128]">Hébergement</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4A5851]">
            Ce site est hébergé par <strong className="text-[#17221D]">Vercel Inc.</strong>,
            440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.
          </p>
        </section>

        <section className="rounded-xl border border-[#1C3128]/12 bg-white p-6">
          <h2 className="font-display text-2xl text-[#1C3128]">
            Propriété intellectuelle &amp; données personnelles
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4A5851]">
            Les contenus, photographies et éléments graphiques présents sur ce
            site appartiennent à {BUSINESS.name} ({BUSINESS.practitioner}). Ce
            site vitrine ne collecte aucune donnée personnelle via des cookies
            publicitaires ; la prise de rendez-vous en ligne s&apos;effectue sur la
            plateforme partenaire Planity, selon sa propre politique de
            confidentialité.
          </p>
        </section>
      </div>
    </div>
  );
}
