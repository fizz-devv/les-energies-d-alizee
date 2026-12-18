import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Gift,
  MapPin,
  MessageSquare,
  Phone,
  Star,
} from "lucide-react";
import { BUSINESS, TESTIMONIALS, UNIVERSES } from "@/data/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <div>
      {/* Block 1 — Editorial Asymmetric Hero */}
      <section className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8 sm:pb-24 sm:pt-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-lg border border-[#1C3128]/14 bg-[#EAEFE9] px-3.5 py-1.5 text-xs font-medium text-[#1C3128]">
              <Star
                className="h-3.5 w-3.5 fill-[#9C8763] text-[#9C8763]"
                aria-hidden="true"
              />
              <span>
                {BUSINESS.ratings.planityScore} / 5 ·{" "}
                {BUSINESS.ratings.planityCount} avis Planity ·{" "}
                {BUSINESS.ratings.googleCount} avis Google
              </span>
            </div>

            <h1 className="mt-6 font-display text-[2.75rem] leading-[1.06] text-[#17221D] sm:text-[3.5rem] lg:text-[3.85rem]">
              Espace massage privé &amp; soins holistiques{" "}
              <span className="italic text-[#1C3128]">à Téthieu</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4A5851] sm:text-[1.05rem]">
              Un lieu calme et dédié, uniquement sur rendez-vous dans les
              Landes. Head Spa japonais, facialisme &amp; Kobido, Hydrofacial
              Casmara, massages sur mesure et drainage lymphatique.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={BUSINESS.links.planity}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1C3128] px-6 py-3.5 text-sm font-medium text-[#F5F6F2] transition-colors hover:bg-[#14251E]"
              >
                Réserver sur Planity
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <Link
                href="/cartes-cadeaux"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#1C3128]/20 bg-white px-6 py-3.5 text-sm font-medium text-[#1C3128] transition-colors hover:bg-[#EAEFE9]"
              >
                <Gift className="h-4 w-4 text-[#9C8763]" aria-hidden="true" />
                Offrir une carte cadeau
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#1C3128]/12 pt-5 text-xs text-[#4A5851]">
              <span>{BUSINESS.address.full}</span>
              <span aria-hidden="true" className="text-[#1C3128]/25">
                •
              </span>
              <span>Lun, Mar, Jeu, Ven · 9h00 – 17h45</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#1C3128]/12 bg-white p-2.5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#EAEFE9]">
                <Image
                  src="/images/cabine-principale.jpg"
                  alt="Cabine privée Les énergies d'Alizée à Téthieu avec mur vert forêt et table de massage"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-4 px-2 pb-1 pt-3 text-xs text-[#4A5851]">
                <span>Cabine privée · Lumière douce &amp; matières naturelles</span>
                <Link
                  href="/alizee"
                  className="inline-flex shrink-0 items-center gap-1 font-medium text-[#1C3128] hover:underline"
                >
                  Découvrir l&apos;espace
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Block 2 — The 4 Signature Universes */}
      <section className="border-t border-[#1C3128]/12 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9C8763]">
                La carte des soins
              </p>
              <h2 className="mt-2 font-display text-4xl text-[#17221D] sm:text-5xl">
                Quatre univers de soin
              </h2>
            </div>

            <Link
              href="/rituels"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1C3128] underline decoration-[#1C3128]/30 underline-offset-4 transition-colors hover:decoration-[#1C3128]"
            >
              Voir tous les rituels &amp; tarifs
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {UNIVERSES.map((universe) => (
              <Link
                key={universe.id}
                href={`/rituels?categorie=${universe.categoryId}`}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#1C3128]/12 bg-[#F5F6F2] transition-colors hover:border-[#1C3128]/35"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAEFE9]">
                  <Image
                    src={universe.image}
                    alt={universe.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl leading-snug text-[#17221D] group-hover:text-[#1C3128]">
                        {universe.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A5851]">
                      {universe.subtitle}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[#1C3128]/10 pt-3 text-xs font-medium text-[#1C3128]">
                    <span>{universe.priceFrom}</span>
                    <span className="inline-flex items-center gap-1">
                      Explorer
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Block 3 — Verified Testimonials + Practical Bar */}
      <section className="border-t border-[#1C3128]/12 bg-[#EAEFE9] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9C8763]">
                Retours vérifiés
              </p>
              <h2 className="mt-2 font-display text-4xl text-[#17221D] sm:text-5xl">
                Paroles de clientes
              </h2>
            </div>
            <a
              href={BUSINESS.links.planity}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1C3128] hover:underline"
            >
              Lire les {BUSINESS.ratings.planityCount} avis sur Planity
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.date}
                className="flex flex-col justify-between rounded-xl border border-[#1C3128]/12 bg-white p-6"
              >
                <div>
                  <div
                    className="flex items-center gap-1 text-[#9C8763]"
                    aria-label="Note 5 sur 5"
                  >
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-sm leading-relaxed text-[#17221D]">
                    « {item.quote} »
                  </blockquote>
                </div>
                <figcaption className="mt-5 border-t border-[#1C3128]/10 pt-3 text-xs text-[#4A5851]">
                  {item.source} · {item.date}
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Discreet practical strip */}
          <div className="mt-12 flex flex-col justify-between gap-5 rounded-xl border border-[#1C3128]/15 bg-[#F5F6F2] p-5 sm:flex-row sm:items-center sm:px-7">
            <div className="flex items-start gap-3">
              <MapPin
                className="mt-0.5 h-5 w-5 shrink-0 text-[#1C3128]"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-medium text-[#17221D]">
                  {BUSINESS.address.full}
                </p>
                <p className="mt-0.5 text-xs text-[#4A5851]">
                  Uniquement sur rendez-vous · Parking privé sur place
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={BUSINESS.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1C3128] px-4 py-2.5 text-xs font-medium text-[#F5F6F2] transition-colors hover:bg-[#14251E]"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Itinéraire Google Maps
              </a>
              <a
                href={BUSINESS.smsHref}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#1C3128]/18 bg-white px-4 py-2.5 text-xs font-medium text-[#1C3128] transition-colors hover:bg-[#EAEFE9]"
              >
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                SMS
              </a>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#1C3128]/18 bg-white px-4 py-2.5 text-xs font-medium text-[#1C3128] transition-colors hover:bg-[#EAEFE9]"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
