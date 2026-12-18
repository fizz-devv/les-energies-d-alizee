import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BUSINESS, SITE_URL } from "@/data/site";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BUSINESS.name} — Massages Holistiques, Head Spa & Facialisme à Téthieu`,
    template: `%s | ${BUSINESS.name} — Téthieu`,
  },
  description:
    "Espace massage privé & soins holistiques à Téthieu (40990, Landes) : Head Spa japonais, facialisme Kobido, Hydrofacial Casmara, massages sur mesure et drainage lymphatique. 5,0/5 sur Planity.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: BUSINESS.name,
    title: `${BUSINESS.name} — Espace massage privé & soins holistiques à Téthieu`,
    description:
      "Head Spa, facialisme & Kobido, Hydrofacial Dermopro Casmara, massages holistiques et drainage lymphatique méthode brésilienne à Téthieu (Landes).",
    images: [
      {
        url: "/images/cabine-principale.jpg",
        width: 1600,
        height: 952,
        alt: "Cabine de soins privée Les énergies d'Alizée à Téthieu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BUSINESS.name} — Téthieu (Landes)`,
    description:
      "Espace massage privé & soins holistiques à Téthieu : Head Spa, Kobido, Hydrofacial et drainage lymphatique.",
    images: ["/images/cabine-principale.jpg"],
  },
  icons: {
    icon: "/images/lotus-badge.png",
    apple: "/images/lotus-badge.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  "@id": `${SITE_URL}/#business`,
  name: BUSINESS.name,
  legalName: BUSINESS.legalName,
  description:
    "Espace massage privé et soins holistiques à Téthieu (Landes) : Head Spa japonais, facialisme et Kobido, Hydrofacial Dermopro Casmara, Magnetic Face, massages holistiques sur mesure et drainage lymphatique méthode brésilienne.",
  url: SITE_URL,
  image: `${SITE_URL}/images/cabine-principale.jpg`,
  logo: `${SITE_URL}/images/lotus-badge.png`,
  telephone: "+33782306445",
  email: BUSINESS.email,
  priceRange: "€€",
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.address.street,
    postalCode: BUSINESS.address.postalCode,
    addressLocality: BUSINESS.address.city,
    addressRegion: "Nouvelle-Aquitaine",
    addressCountry: "FR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: BUSINESS.geo.lat,
    longitude: BUSINESS.geo.lng,
  },
  hasMap: BUSINESS.links.googleMaps,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:45",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: BUSINESS.ratings.planityCount,
    bestRating: "5",
    worstRating: "1",
  },
  sameAs: [
    BUSINESS.links.planity,
    BUSINESS.links.instagram,
    BUSINESS.links.facebook,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${instrumentSerif.variable} ${dmSans.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#F5F6F2] text-[#17221D] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
