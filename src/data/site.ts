export const SITE_URL = "https://les-energies-d-alizee.vercel.app";

export const BUSINESS = {
  name: "Les énergies d'Alizée",
  legalName: "ALIZEE CAMBLAT (LES ENERGIES D'ALIZEE)",
  practitioner: "Alizée Lola Camblat",
  legalForm: "Entrepreneur individuel",
  siren: "921 221 040",
  siret: "921 221 040 00014",
  naf: "96.02B — Soins de beauté",
  createdAt: "8 novembre 2022",
  tagline: "Espace massage privé & soins holistiques à Téthieu",
  address: {
    street: "331 Route de Buglose",
    postalCode: "40990",
    city: "Téthieu",
    department: "Landes",
    country: "France",
    full: "331 Route de Buglose, 40990 Téthieu",
  },
  geo: {
    lat: 43.763092,
    lng: -0.976714,
  },
  phoneDisplay: "07 82 30 64 45",
  phoneHref: "tel:+33782306445",
  smsHref: "sms:+33782306445",
  email: "lesenergiesdalizee@gmail.com",
  emailHref: "mailto:lesenergiesdalizee@gmail.com",
  links: {
    planity: "https://www.planity.com/les-energies-d-alizee-40990-tethieu",
    googleMaps:
      "https://www.google.com/maps/search/?api=1&query=331+Route+de+Buglose+40990+T%C3%A9thieu",
    googleMapsEmbed:
      "https://maps.google.com/maps?q=43.763092,-0.976714&z=14&output=embed",
    instagram: "https://www.instagram.com/camblat.alizee/?hl=fr",
    facebook: "https://www.facebook.com/Lesenergiesdalizee",
  },
  ratings: {
    planityScore: "5,0",
    planityCount: 153,
    googleScore: "5,0",
    googleCount: 86,
  },
  hours: [
    { day: "Lundi", value: "9h00 – 17h45", open: true },
    { day: "Mardi", value: "9h00 – 17h45", open: true },
    { day: "Mercredi", value: "Fermé", open: false },
    { day: "Jeudi", value: "9h00 – 17h45", open: true },
    { day: "Vendredi", value: "9h00 – 17h45", open: true },
    { day: "Samedi", value: "Fermé", open: false },
    { day: "Dimanche", value: "Fermé", open: false },
  ],
  payments: "Chèque ou Espèces sur place (virement sur RIB professionnel pour les cartes cadeaux par e-mail)",
} as const;

export const UNIVERSES = [
  {
    id: "head-spa",
    title: "Head Spa & Crânien",
    subtitle: "Vapeur douce, infusion florale, bol de cristal ou version à sec pour relâcher le mental.",
    priceFrom: "Dès 80 €",
    image: "/images/head-spa.jpg",
    alt: "Soin Head Spa et massage crânien chez Les énergies d'Alizée à Téthieu",
    categoryId: "head-spa",
  },
  {
    id: "facialisme",
    title: "Facialisme & Kobido",
    subtitle: "Massage Visage Signature, Kobido, Énergie Lift et manœuvres sculptantes au quartz rose.",
    priceFrom: "Dès 80 €",
    image: "/images/soin-visage.jpg",
    alt: "Massage facialiste Kobido et soin du visage à Téthieu",
    categoryId: "facialisme",
  },
  {
    id: "hydrofacial",
    title: "Hydrofacial & Magnetic Face",
    subtitle: "Soin haute précision Dermopro Casmara et layering japonais aux cristaux.",
    priceFrom: "Dès 80 €",
    image: "/images/cabine-cristaux.jpg",
    alt: "Cabine de soins minérale avec cristaux et bois naturel à Téthieu",
    categoryId: "hydrofacial",
  },
  {
    id: "holistiques",
    title: "Massages Holistiques & Drainage",
    subtitle: "Massages sur mesure, méthode brésilienne, Chi Nei Tsang et réflexologie plantaire.",
    priceFrom: "Dès 40 €",
    image: "/images/massage-dos-alizee.jpg",
    alt: "Alizée pratiquant un massage holistique du dos dans son espace privé",
    categoryId: "holistiques",
  },
] as const;

export type RitualCategoryId =
  | "tous"
  | "rituels"
  | "head-spa"
  | "facialisme"
  | "hydrofacial"
  | "holistiques"
  | "drainage"
  | "decouverte";

export interface RitualOption {
  duration: string;
  price: string;
  note?: string;
}

export interface RitualItem {
  id: string;
  category: Exclude<RitualCategoryId, "tous">;
  name: string;
  description: string;
  options: RitualOption[];
  highlight?: boolean;
}

export const RITUAL_CATEGORIES: { id: RitualCategoryId; label: string }[] = [
  { id: "tous", label: "Tous" },
  { id: "rituels", label: "Les Rituels d'Alizée" },
  { id: "head-spa", label: "Head Spa" },
  { id: "facialisme", label: "Facialisme & Visage" },
  { id: "hydrofacial", label: "Hydrofacial & Magnetic Face" },
  { id: "holistiques", label: "Massages Holistiques" },
  { id: "drainage", label: "Drainage & Ciblés" },
  { id: "decouverte", label: "Découverte (30 min)" },
];

export const RITUALS: RitualItem[] = [
  // Les Rituels d'Alizée
  {
    id: "rituel-voyage-cranien",
    category: "rituels",
    name: "Rituel Voyage Crânien",
    description:
      "Head Spa à sec : détente profonde du cuir chevelu, de la nuque et du haut du corps sans eau.",
    options: [{ duration: "1h", price: "80 €" }],
    highlight: true,
  },
  {
    id: "rituel-eclat-sacre",
    category: "rituels",
    name: "Rituel Éclat Sacré",
    description:
      "Soin rituel sensoriel associant bol de cristal, oshibori chaud, rose et sauge pour apaiser et illuminer.",
    options: [
      { duration: "1h", price: "80 €" },
      { duration: "1h30", price: "120 €" },
    ],
    highlight: true,
  },
  {
    id: "massage-visage-signature-alliance",
    category: "rituels",
    name: "Massage Visage Signature « Alliance des Techniques »",
    description:
      "Combinaison sur mesure de Kobido, Cryolift, manœuvres intra-buccales, Énergie Lift et quartz rose.",
    options: [{ duration: "1h", price: "80 €" }],
    highlight: true,
  },

  // Head Spa
  {
    id: "head-spa-voyage-cranien-sec",
    category: "head-spa",
    name: "Rituel Voyage Crânien (Head Spa à sec)",
    description:
      "Expérience crânienne apaisante à sec, idéale pour relâcher les tensions mentales et cervicales.",
    options: [{ duration: "1h", price: "80 €" }],
  },
  {
    id: "head-spa-evasion",
    category: "head-spa",
    name: "Head Spa Rituel Évasion",
    description:
      "Soin japonais du cuir chevelu sous eau tiède et massage crânien profond pour une parenthèse hors du temps.",
    options: [{ duration: "1h", price: "80 €" }],
  },
  {
    id: "head-spa-holistique",
    category: "head-spa",
    name: "Head Spa Rituel Holistique",
    description:
      "Rituel complet avec bol de cristal, vapeur douce, infusion florale et fontaine d'eau.",
    options: [{ duration: "1h30", price: "120 €" }],
    highlight: true,
  },
  {
    id: "head-spa-soin-visage",
    category: "head-spa",
    name: "Head Spa Rituel & Soin Visage",
    description:
      "L'alliance du Head Spa japonais et d'un soin visage complet pour une détente absolue.",
    options: [{ duration: "1h30", price: "135 €" }],
    highlight: true,
  },

  // Facialisme & Visage
  {
    id: "facialisme-signature",
    category: "facialisme",
    name: "Massage Visage Signature",
    description:
      "Protocole facialiste personnalisé mêlant techniques manuelles liftantes, drainage et pierres naturelles.",
    options: [{ duration: "1h", price: "80 €" }],
  },
  {
    id: "facialisme-energie-lift",
    category: "facialisme",
    name: "Énergie Lift",
    description:
      "Massage facial énergétique stimulant la microcirculation, les traits et l'éclat du teint.",
    options: [{ duration: "1h", price: "80 €" }],
  },
  {
    id: "facialisme-kobido",
    category: "facialisme",
    name: "Kobido",
    description:
      "Art traditionnel japonais du massage facial pour lisser, tonifier et détendre les muscles du visage.",
    options: [{ duration: "1h", price: "80 €" }],
  },

  // Hydrofacial & Magnetic Face
  {
    id: "magnetic-face",
    category: "hydrofacial",
    name: "Magnetic Face",
    description:
      "Soin visage spécifique inspiré du layering japonais et accompagné de cristaux.",
    options: [
      { duration: "1h", price: "80 €" },
      { duration: "1h30", price: "120 €" },
    ],
  },
  {
    id: "hydrofacial-casmara",
    category: "hydrofacial",
    name: "Hydrofacial Dermopro Casmara",
    description:
      "Soin visage technologie Dermopro Casmara. Format 1h30 incluant ultrasons et radiofréquence contour des yeux (cure de 5 séances possible).",
    options: [
      { duration: "1h", price: "80 €" },
      { duration: "1h30", price: "120 €", note: "ultrasons & radiofréquence yeux" },
    ],
    highlight: true,
  },
  {
    id: "combo-hydrofacial-kobido",
    category: "hydrofacial",
    name: "Combo Hydrofacial + Kobido Énergie Lift",
    description:
      "Synergie d'un nettoyage profond Hydrofacial et d'un massage facialiste Kobido Énergie Lift.",
    options: [{ duration: "1h30", price: "120 €" }],
  },

  // Massages Holistiques
  {
    id: "massage-signature-sur-mesure",
    category: "holistiques",
    name: "Massage Signature sur mesure",
    description:
      "Massage holistique entièrement adapté à vos besoins du jour, tensions physiques et état énergétique.",
    options: [
      { duration: "1h", price: "80 €" },
      { duration: "1h30", price: "120 €" },
      { duration: "2h", price: "160 €" },
    ],
    highlight: true,
  },
  {
    id: "feminin-sacre",
    category: "holistiques",
    name: "Féminin Sacré au quartz rose",
    description:
      "Soin enveloppant et doux réalisé avec le quartz rose pour reconnecter le corps et apaiser les émotions.",
    options: [{ duration: "1h30", price: "120 €" }],
  },
  {
    id: "renaissance",
    category: "holistiques",
    name: "Massage Holistique Renaissance",
    description:
      "Un soin profond pour libérer les tensions accumulées et retrouver une nouvelle légèreté.",
    options: [
      { duration: "1h", price: "80 €" },
      { duration: "1h30", price: "120 €" },
    ],
  },
  {
    id: "aiyona",
    category: "holistiques",
    name: "Massage Holistique Aiyona",
    description:
      "Soin corporel harmonisant et fluide visant un relâchement global du corps et de l'esprit.",
    options: [
      { duration: "1h", price: "80 €" },
      { duration: "1h30", price: "120 €" },
    ],
  },
  {
    id: "deep-detox",
    category: "holistiques",
    name: "Deep Détox",
    description:
      "Massage profond et détoxifiant ciblant les zones de fatigue et les tensions installées.",
    options: [{ duration: "1h30", price: "120 €" }],
  },
  {
    id: "ama-lurra",
    category: "holistiques",
    name: "Ama-Lurra",
    description:
      "Soin d'ancrage et de recentrage inspiré par la terre pour ralentir durablement.",
    options: [{ duration: "1h30", price: "120 €" }],
  },
  {
    id: "lemniscate",
    category: "holistiques",
    name: "Massage Lemniscate",
    description:
      "Mouvements continus en forme de huit favorisant la circulation énergétique et l'apaisement profond.",
    options: [
      { duration: "1h30", price: "120 €" },
      { duration: "2h", price: "160 €" },
    ],
  },

  // Drainage & Ciblés
  {
    id: "drainage-bresilien",
    category: "drainage",
    name: "Drainage Lymphatique — Méthode brésilienne",
    description:
      "Manœuvres rythmées et précises pour relancer la circulation lymphatique et alléger le corps. Format 1h30 avec option madérothérapie.",
    options: [
      { duration: "1h", price: "80 €" },
      { duration: "1h30", price: "120 €", note: "avec option madérothérapie" },
      { duration: "Cure 5 × 1h", price: "360 €" },
      { duration: "Cure 5 × 1h15", price: "450 €" },
    ],
    highlight: true,
  },
  {
    id: "reflexologie-plantaire",
    category: "drainage",
    name: "Réflexologie plantaire",
    description:
      "Stimulation des zones réflexes des pieds pour rééquilibrer les fonctions corporelles et apaiser le stress.",
    options: [{ duration: "1h", price: "70 €" }],
  },
  {
    id: "chi-nei-tsang",
    category: "drainage",
    name: "Chi Nei Tsang",
    description:
      "Massage énergétique du ventre issu de la tradition taoïste pour libérer les tensions abdominales et émotionnelles.",
    options: [{ duration: "1h", price: "80 €" }],
  },

  // Découverte (30 min)
  {
    id: "decouverte-eveil-ame",
    category: "decouverte",
    name: "Éveil de l'Âme — Crânien",
    description: "Massage crânien ciblé de 30 minutes pour une coupure immédiate.",
    options: [{ duration: "30 min", price: "40 €" }],
  },
  {
    id: "decouverte-kobido",
    category: "decouverte",
    name: "Kobido Énergie Lift — Visage",
    description: "Découverte du facialisme pour détendre les traits et raviver l'éclat.",
    options: [{ duration: "30 min", price: "40 €" }],
  },
  {
    id: "decouverte-ventre",
    category: "decouverte",
    name: "Chi Nei Tsang / Drainage — Ventre",
    description: "Séance ciblée sur la sphère abdominale pour dénouer et alléger.",
    options: [{ duration: "30 min", price: "40 €" }],
  },
  {
    id: "decouverte-dos",
    category: "decouverte",
    name: "Deep Tissue Détente — Dos",
    description: "Travail ciblé sur le dos, la nuque et les épaules pour relâcher les nœuds musculaires.",
    options: [{ duration: "30 min", price: "40 €" }],
  },
  {
    id: "decouverte-pieds",
    category: "decouverte",
    name: "Réflexologie plantaire — Pieds",
    description: "Initiation de 30 minutes à la réflexologie plantaire.",
    options: [{ duration: "30 min", price: "40 €" }],
  },
];

export const GIFT_IDEAS = [
  {
    label: "Rituel Voyage Crânien (1h)",
    price: "80 €",
    detail: "Head Spa à sec — détente profonde du cuir chevelu",
  },
  {
    label: "Rituel Éclat Sacré (1h ou 1h30)",
    price: "80 € / 120 €",
    detail: "Bol de cristal, oshibori, rose & sauge",
  },
  {
    label: "Massage Visage Signature (1h)",
    price: "80 €",
    detail: "Alliance Kobido, Cryolift, Énergie Lift & quartz rose",
  },
  {
    label: "Réflexologie plantaire (1h)",
    price: "70 €",
    detail: "Rééquilibrage énergétique par les pieds",
  },
  {
    label: "Head Spa Japonais (1h à 1h30)",
    price: "80 € – 135 €",
    detail: "Évasion, Holistique ou Duo Head Spa & Soin Visage",
  },
  {
    label: "Montant libre",
    price: "Au choix",
    detail: "Valable sur l'ensemble des massages et soins",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "Un vrai moment suspendu pour soi : Alizée a ce don de créer une bulle où l'on peut se déposer en sécurité et son travail sur le corps est une vraie libération.",
    source: "Avis vérifié Planity",
    date: "12 décembre 2026",
  },
  {
    quote:
      "Bienveillance et sérénité sont les maîtres mots qui caractérisent Alizée. Alizée vous transfère une énergie remarquable au travers des massages qu'elle propose.",
    source: "Avis vérifié Planity",
    date: "6 décembre 2026",
  },
  {
    quote:
      "Alizée est très accueillante, une voix très douce, et met très à l'aise. Le massage signature visage, cadeau de mes enfants, était vraiment top.",
    source: "Avis vérifié Planity",
    date: "11 novembre 2026",
  },
] as const;

export const GALLERY_PHOTOS = [
  {
    src: "/images/ambiance-boheme.jpg",
    alt: "Détails de l'espace massage : bougies, fibres naturelles et miroir à Téthieu",
    caption: "Lumière douce & matières naturelles",
  },
  {
    src: "/images/cabine-cristaux.jpg",
    alt: "Cabine de soin avec mur vert forêt, cristaux et lampe de sel",
    caption: "L'univers minéral et le mur vert forêt",
  },
  {
    src: "/images/massage-nuque.jpg",
    alt: "Massage ciblé de la nuque et des cervicales",
    caption: "Relâchement profond de la nuque",
  },
  {
    src: "/images/reflexologie.jpg",
    alt: "Séance de réflexologie plantaire pratiquée par Alizée",
    caption: "Réflexologie plantaire",
  },
  {
    src: "/images/massage-ventre.jpg",
    alt: "Massage énergétique du ventre Chi Nei Tsang",
    caption: "Chi Nei Tsang & écoute du corps",
  },
  {
    src: "/images/cabine-wix.jpg",
    alt: "Table de massage dans l'espace privé Les énergies d'Alizée",
    caption: "L'espace privé sur rendez-vous à Téthieu",
  },
] as const;

export const SPECIALTIES = [
  "Esthétique & soins du visage",
  "Réflexologie plantaire",
  "Massages ayurvédiques & énergétiques",
  "Chi Nei Tsang",
  "Facialisme & Kobido",
  "Drainage lymphatique méthode brésilienne",
  "Head Spa japonais",
  "Aromathérapie & fleurs de Bach",
] as const;
