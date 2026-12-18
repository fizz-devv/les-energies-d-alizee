import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-[#1C3128]/15 bg-[#1C3128] text-[#F5F6F2]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Identity & real monogram logo */}
          <div className="md:col-span-5">
            <div className="flex items-start gap-4">
              <div className="relative h-20 w-32 shrink-0 overflow-hidden rounded-xl border border-[#F5F6F2]/15 bg-[#0A2512]">
                <Image
                  src="/images/logo-alizee.png"
                  alt="Monogramme officiel Les énergies d'Alizée"
                  fill
                  sizes="128px"
                  className="object-contain p-1.5"
                />
              </div>
              <div>
                <p className="font-display text-2xl leading-tight text-[#F5F6F2]">
                  {BUSINESS.name}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#F5F6F2]/75">
                  Espace massage privé &amp; soins holistiques à Téthieu.
                  Uniquement sur rendez-vous.
                </p>
              </div>
            </div>
            <p className="mt-5 text-xs tracking-wide text-[#F5F6F2]/60">
              Lundi, Mardi, Jeudi, Vendredi · 9h00 – 17h45 · Fermé Mer, Sam, Dim
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B88E89]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F6F2]/80">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Accueil
                </Link>
              </li>
              <li>
                <Link
                  href="/rituels"
                  className="transition-colors hover:text-white"
                >
                  Soins &amp; Rituels
                </Link>
              </li>
              <li>
                <Link
                  href="/cartes-cadeaux"
                  className="transition-colors hover:text-white"
                >
                  Cartes Cadeaux
                </Link>
              </li>
              <li>
                <Link
                  href="/alizee"
                  className="transition-colors hover:text-white"
                >
                  L&apos;Approche
                </Link>
              </li>
              <li>
                <Link
                  href="/pratique"
                  className="transition-colors hover:text-white"
                >
                  Infos &amp; Accès
                </Link>
              </li>
            </ul>
          </div>

          {/* NAP & verified channels */}
          <div className="md:col-span-4">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B88E89]">
              Contact &amp; Réservation
            </p>
            <ul className="mt-4 space-y-3 text-sm text-[#F5F6F2]/85">
              <li>
                <a
                  href={BUSINESS.links.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2.5 transition-colors hover:text-white"
                >
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#B88E89]"
                    aria-hidden="true"
                  />
                  <span>{BUSINESS.address.full}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#B88E89]"
                    aria-hidden="true"
                  />
                  <span>{BUSINESS.phoneDisplay} (SMS privilégiés)</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.emailHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-[#B88E89]"
                    aria-hidden="true"
                  />
                  <span>{BUSINESS.email}</span>
                </a>
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap gap-3 text-xs font-medium">
              <a
                href={BUSINESS.links.planity}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-[#F5F6F2]/20 px-3 py-1.5 text-[#F5F6F2] transition-colors hover:bg-[#2A4438]"
              >
                Planity
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-[#F5F6F2]/20 px-3 py-1.5 text-[#F5F6F2] transition-colors hover:bg-[#2A4438]"
              >
                Instagram
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS.links.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-[#F5F6F2]/20 px-3 py-1.5 text-[#F5F6F2] transition-colors hover:bg-[#2A4438]"
              >
                Facebook
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#F5F6F2]/12 pt-6 text-xs text-[#F5F6F2]/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name} — {BUSINESS.practitioner}
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/mentions-legales"
              className="transition-colors hover:text-[#F5F6F2]"
            >
              Mentions légales
            </Link>
            <a
              href={BUSINESS.links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F5F6F2]"
            >
              Itinéraire Google Maps
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
