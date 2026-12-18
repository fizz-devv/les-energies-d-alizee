import type { Metadata } from "next";
import {
  ArrowUpRight,
  Clock,
  CreditCard,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from "lucide-react";
import { BUSINESS } from "@/data/site";

export const metadata: Metadata = {
  title: "Infos & Accès",
  description:
    "Horaires, consignes d'accès, parking privé et coordonnées de Les énergies d'Alizée au 331 Route de Buglose, 40990 Téthieu. Réservation Planity, SMS et itinéraire Google Maps.",
  alternates: {
    canonical: "/pratique",
  },
};

export default function PratiquePage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      {/* Header */}
      <header className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9C8763]">
          Préparer votre venue
        </p>
        <h1 className="mt-2 font-display text-4xl leading-tight text-[#17221D] sm:text-5xl">
          Infos &amp; Accès
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4A5851]">
          L&apos;espace massage vous accueille uniquement sur rendez-vous au{" "}
          {BUSINESS.address.full}.
        </p>
      </header>

      {/* Block 1 — Two Airy Columns: Hours & Access/Contact */}
      <section className="mt-10 grid gap-6 lg:grid-cols-2">
        {/* Column 1 — Horaires & Rendez-vous */}
        <div className="rounded-2xl border border-[#1C3128]/12 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2.5 text-[#1C3128]">
            <Clock className="h-5 w-5 text-[#9C8763]" aria-hidden="true" />
            <h2 className="font-display text-3xl">Horaires &amp; Rendez-vous</h2>
          </div>

          <ul className="mt-5 divide-y divide-[#1C3128]/10 text-sm">
            {BUSINESS.hours.map((row) => (
              <li
                key={row.day}
                className="flex items-center justify-between py-2.5"
              >
                <span className="font-medium text-[#17221D]">{row.day}</span>
                <span
                  className={
                    row.open
                      ? "tabular-nums text-[#1C3128]"
                      : "text-[#4A5851]/70"
                  }
                >
                  {row.value}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-6 space-y-2.5 rounded-xl bg-[#EAEFE9] p-4 text-xs leading-relaxed text-[#17221D]">
            <p>
              <strong>Uniquement sur rendez-vous :</strong> agenda Planity
              ouvert sur 2 mois glissants. Liste d&apos;attente disponible par SMS
              pour les créneaux spontanés.
            </p>
            <p>
              <strong>Créneaux du matin :</strong> premier rendez-vous
              habituellement à 9h30, 11h00 ou 11h30 (9h00 possible sur demande
              directe).
            </p>
            <p className="flex items-start gap-2 pt-1">
              <CreditCard
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1C3128]"
                aria-hidden="true"
              />
              <span>
                <strong>Règlement sur place :</strong> chèque ou espèces.
              </span>
            </p>
          </div>
        </div>

        {/* Column 2 — Accès & Contact */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#1C3128]/12 bg-white p-6 sm:p-8">
          <div>
            <div className="flex items-center gap-2.5 text-[#1C3128]">
              <MapPin className="h-5 w-5 text-[#9C8763]" aria-hidden="true" />
              <h2 className="font-display text-3xl">Accès &amp; Contact</h2>
            </div>

            <div className="mt-5 rounded-xl border border-[#1C3128]/10 bg-[#F5F6F2] p-4">
              <p className="text-sm font-medium text-[#17221D]">
                {BUSINESS.address.full}
              </p>
              <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#4A5851]">
                <li>
                  • Stationnement intérieur devant la petite statue tête de
                  Bouddha.
                </li>
                <li>
                  • L&apos;espace de soin se situe sur la droite, au niveau de la
                  baie vitrée.
                </li>
                <li>
                  • Merci d&apos;arriver à l&apos;heure ou 5 minutes avant votre
                  séance.
                </li>
              </ul>
            </div>

            <div className="mt-6 space-y-3 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1C3128]/10 pb-3">
                <span className="text-[#4A5851]">Téléphone / SMS</span>
                <span className="font-medium text-[#17221D]">
                  {BUSINESS.phoneDisplay}{" "}
                  <span className="text-xs font-normal text-[#4A5851]">
                    (SMS et e-mails privilégiés)
                  </span>
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1C3128]/10 pb-3">
                <span className="text-[#4A5851]">E-mail</span>
                <a
                  href={BUSINESS.emailHref}
                  className="font-medium text-[#1C3128] hover:underline"
                >
                  {BUSINESS.email}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <a
              href={BUSINESS.links.planity}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1C3128] px-5 py-3 text-sm font-medium text-[#F5F6F2] transition-colors hover:bg-[#14251E]"
            >
              Réserver sur Planity
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <div className="grid grid-cols-3 gap-2">
              <a
                href={BUSINESS.smsHref}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#1C3128]/18 bg-[#F5F6F2] px-3 py-2.5 text-xs font-medium text-[#1C3128] transition-colors hover:bg-[#EAEFE9]"
              >
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                SMS
              </a>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#1C3128]/18 bg-[#F5F6F2] px-3 py-2.5 text-xs font-medium text-[#1C3128] transition-colors hover:bg-[#EAEFE9]"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                Appeler
              </a>
              <a
                href={BUSINESS.emailHref}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#1C3128]/18 bg-[#F5F6F2] px-3 py-2.5 text-xs font-medium text-[#1C3128] transition-colors hover:bg-[#EAEFE9]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                E-mail
              </a>
            </div>

            <div className="flex flex-wrap gap-4 pt-1 text-xs font-medium text-[#4A5851]">
              <a
                href={BUSINESS.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#1C3128]"
              >
                Instagram (@camblat.alizee)
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS.links.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#1C3128]"
              >
                Facebook
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Block 2 — Google Maps Location Exclusively */}
      <section className="mt-10 overflow-hidden rounded-2xl border border-[#1C3128]/12 bg-white">
        <div className="flex flex-col justify-between gap-4 border-b border-[#1C3128]/12 p-6 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#9C8763]">
              Localisation
            </p>
            <h2 className="mt-1 font-display text-3xl text-[#17221D]">
              Nous trouver à Téthieu
            </h2>
          </div>

          <a
            href={BUSINESS.links.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1C3128] px-5 py-3 text-sm font-medium text-[#F5F6F2] transition-colors hover:bg-[#14251E]"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            Ouvrir l&apos;itinéraire Google Maps
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="aspect-[16/9] w-full bg-[#EAEFE9] sm:aspect-[21/9]">
          <iframe
            title="Localisation Google Maps de Les énergies d'Alizée à Téthieu"
            src={BUSINESS.links.googleMapsEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
          />
        </div>
      </section>
    </div>
  );
}
