import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BUSINESS, GALLERY_PHOTOS, SPECIALTIES } from "@/data/site";

export const metadata: Metadata = {
  title: "L'Approche & Alizée",
  description:
    "Découvrez le parcours d'Alizée Camblat à Téthieu : 11 ans d'expérience de l'esthétique à la réflexologie plantaire et aux massages holistiques, Kobido, drainage lymphatique et Head Spa.",
  alternates: {
    canonical: "/alizee",
  },
};

export default function AlizeePage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      {/* Block 1 — Authentic Portrait & Verified Story */}
      <section className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-[#1C3128]/12 bg-white p-2.5">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#EAEFE9]">
              <Image
                src="/images/portrait-alizee-vertical.jpg"
                alt="Portrait d'Alizée Camblat dans son espace de massage à Téthieu"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-top"
              />
            </div>
            <p className="px-2 pb-1 pt-3 text-xs text-[#4A5851]">
              Alizée Camblat · Praticienne en massages holistiques &amp; soins
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9C8763]">
            L&apos;approche
          </p>
          <h1 className="mt-2 font-display text-4xl leading-tight text-[#17221D] sm:text-5xl">
            Alizée, un « vent régulier » au service du corps
          </h1>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-[#4A5851]">
            <p>
              Formée en esthétique il y a 11 ans, Alizée a d&apos;abord enrichi sa
              pratique par la réflexologie plantaire avant de vivre une année
              d&apos;expérience à l&apos;étranger qui a nourri son regard sur le
              bien-être global.
            </p>
            <p>
              Elle s&apos;est ensuite spécialisée dans les massages énergétiques et
              holistiques afin de proposer des séances sur mesure, à l&apos;écoute
              des tensions physiques comme de l&apos;équilibre émotionnel :
              massage ayurvédique, Chi Nei Tsang, facialisme et Kobido, drainage
              lymphatique méthode brésilienne, Head Spa japonais, aromathérapie
              et fleurs de Bach.
            </p>
          </div>

          <div className="mt-8 border-t border-[#1C3128]/12 pt-6">
            <h2 className="text-xs font-medium uppercase tracking-[0.15em] text-[#1C3128]">
              Disciplines pratiquées
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {SPECIALTIES.map((spec) => (
                <li
                  key={spec}
                  className="rounded-lg border border-[#1C3128]/12 bg-white px-3 py-1.5 text-xs font-medium text-[#17221D]"
                >
                  {spec}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/rituels"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1C3128] px-5 py-3 text-sm font-medium text-[#F5F6F2] transition-colors hover:bg-[#14251E]"
            >
              Découvrir la carte des soins
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={BUSINESS.links.planity}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#1C3128]/20 bg-white px-5 py-3 text-sm font-medium text-[#1C3128] transition-colors hover:bg-[#EAEFE9]"
            >
              Prendre rendez-vous
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Block 2 — Real Cabin & Treatments Photo Gallery */}
      <section className="mt-16 border-t border-[#1C3128]/12 pt-14">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9C8763]">
            En images
          </p>
          <h2 className="mt-2 font-display text-3xl text-[#17221D] sm:text-4xl">
            L&apos;espace &amp; les gestes de soin
          </h2>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_PHOTOS.map((photo) => (
            <figure
              key={photo.src}
              className="overflow-hidden rounded-xl border border-[#1C3128]/12 bg-white"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAEFE9]">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-4 py-3 text-xs text-[#4A5851]">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
