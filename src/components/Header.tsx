"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  MapPin,
  Menu,
  MessageSquare,
  Phone,
  X,
} from "lucide-react";
import { BUSINESS } from "@/data/site";

const NAV_ITEMS = [
  { href: "/", label: "Accueil" },
  { href: "/rituels", label: "Soins & Rituels" },
  { href: "/cartes-cadeaux", label: "Cartes Cadeaux" },
  { href: "/alizee", label: "L'Approche" },
  { href: "/pratique", label: "Infos & Accès" },
] as const;

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#1C3128]/12 bg-[#F5F6F2]/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#1C3128]/15 bg-[#EAEFE9]">
            <Image
              src="/images/lotus-badge.png"
              alt="Emblème lotus Les énergies d'Alizée"
              fill
              sizes="40px"
              className="object-cover"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-[1.4rem] leading-none text-[#1C3128] transition-colors group-hover:text-[#2A4438]">
              {BUSINESS.name}
            </span>
            <span className="mt-1 text-[11px] font-medium uppercase tracking-[0.16em] text-[#4A5851]">
              Téthieu · Landes
            </span>
          </div>
        </Link>

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-2 text-sm transition-colors ${
                  isActive
                    ? "font-medium text-[#1C3128]"
                    : "text-[#4A5851] hover:text-[#1C3128]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#1C3128]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={BUSINESS.links.planity}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1C3128] px-4 py-2.5 text-sm font-medium text-[#F5F6F2] transition-colors hover:bg-[#14251E]"
          >
            Réserver
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-panel"
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1C3128]/15 bg-white text-[#1C3128] transition-colors hover:bg-[#EAEFE9] lg:hidden"
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-panel"
          className="border-t border-[#1C3128]/12 bg-[#F5F6F2] px-5 pb-6 pt-4 lg:hidden"
        >
          <nav aria-label="Navigation mobile" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-lg px-3.5 py-2.5 text-base transition-colors ${
                    isActive
                      ? "bg-[#EAEFE9] font-medium text-[#1C3128]"
                      : "text-[#17221D] hover:bg-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-5 flex flex-col gap-2.5 border-t border-[#1C3128]/12 pt-5">
            <a
              href={BUSINESS.links.planity}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1C3128] px-4 py-3 text-sm font-medium text-[#F5F6F2] transition-colors hover:bg-[#14251E]"
            >
              Réserver sur Planity
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <div className="grid grid-cols-3 gap-2">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#1C3128]/15 bg-white px-3 py-2.5 text-xs font-medium text-[#1C3128]"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                Appeler
              </a>
              <a
                href={BUSINESS.smsHref}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#1C3128]/15 bg-white px-3 py-2.5 text-xs font-medium text-[#1C3128]"
              >
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                SMS
              </a>
              <a
                href={BUSINESS.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#1C3128]/15 bg-white px-3 py-2.5 text-xs font-medium text-[#1C3128]"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Itinéraire
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
