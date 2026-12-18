import type { Metadata } from "next";
import { CalendarClock, Gift, Mail, MapPin } from "lucide-react";
import { GiftCardComposer } from "@/components/GiftCardComposer";
import { GIFT_IDEAS } from "@/data/site";

export const metadata: Metadata = {
  title: "Cartes Cadeaux",
  description:
    "Offrez une carte cadeau Les énergies d'Alizée à Téthieu (validité 6 mois) : Head Spa, Rituel Éclat Sacré, Massage Visage Signature, réflexologie ou montant libre. Envoi par e-mail ou retrait sur place.",
  alternates: {
    canonical: "/cartes-cadeaux",
  },
};

export default function CartesCadeauxPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      {/* Block 1 — Editorial Header & Key Gift Ideas */}
      <header className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-lg border border-[#1C3128]/14 bg-[#EAEFE9] px-3 py-1.5 text-xs font-medium text-[#1C3128]">
            <CalendarClock
              className="h-3.5 w-3.5 text-[#9C8763]"
              aria-hidden="true"
            />
            Validité 6 mois à compter de l&apos;achat
          </div>
          <h1 className="mt-4 font-display text-4xl leading-tight text-[#17221D] sm:text-5xl">
            Cartes Cadeaux
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A5851]">
            Offrez un soin précis ou un montant libre valable sur toute la
            carte. La commande se fait simplement par e-mail ou SMS auprès
            d&apos;Alizée.
          </p>
        </div>

        <div className="rounded-xl border border-[#1C3128]/12 bg-white p-5 lg:col-span-5">
          <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-[#9C8763]">
            <Gift className="h-3.5 w-3.5" aria-hidden="true" />
            Idées cadeaux phares
          </p>
          <ul className="mt-3 divide-y divide-[#1C3128]/10 text-sm">
            {GIFT_IDEAS.map((idea) => (
              <li
                key={idea.label}
                className="flex items-baseline justify-between gap-3 py-2 first:pt-0 last:pb-0"
              >
                <span className="text-[#17221D]">{idea.label}</span>
                <span className="shrink-0 font-semibold tabular-nums text-[#1C3128]">
                  {idea.price}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </header>

      {/* Block 2 — Verified Delivery Modes */}
      <section className="mt-12 grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-[#1C3128]/12 bg-[#EAEFE9] p-6">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#1C3128] text-[#F5F6F2]">
            <Mail className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-3xl text-[#17221D]">
            Envoi par e-mail
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4A5851]">
            Idéal à distance ou en dernière minute : après votre demande, Alizée
            vous transmet son RIB professionnel pour le virement puis vous
            envoie la carte cadeau directement par e-mail.
          </p>
        </div>

        <div className="rounded-xl border border-[#1C3128]/12 bg-white p-6">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAEFE9] text-[#1C3128]">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-3xl text-[#17221D]">
            Retrait à l&apos;espace massage
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4A5851]">
            Remise en main propre à Téthieu{" "}
            <strong className="font-medium text-[#17221D]">
              uniquement sur rendez-vous de 15 minutes
            </strong>{" "}
            pour ne pas interrompre les soins en cours. Règlement sur place par
            chèque ou espèces.
          </p>
        </div>
      </section>

      {/* Block 3 — Interactive Request Composer */}
      <section className="mt-12">
        <GiftCardComposer />
      </section>
    </div>
  );
}
