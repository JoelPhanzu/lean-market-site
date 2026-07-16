import type { Locale } from "@/components/LanguageContext";

export type ActionType = "commander" | "demande" | "renseigner";

export type Service = {
  id: string;
  flagship?: boolean;
  icon:
    | "globe"
    | "megaphone"
    | "fingerprint"
    | "magnifying-glass"
    | "sparkle"
    | "notepad"
    | "compass";
  name: string;
  tagline: string;
  description: string;
  deliverables: string[];
  action: { type: ActionType; label: string };
  secondaryAction?: { type: ActionType; label: string };
  upsells: string[];
};

export const services: Service[] = [
  {
    id: "site-internet",
    flagship: true,
    icon: "globe",
    name: "Site internet professionnel",
    tagline: "Votre vitrine, pensée pour convertir",
    description:
      "Conception et mise en ligne d'un site sur mesure, structuré pour présenter votre activité, rassurer vos visiteurs et générer des demandes de contact.",
    deliverables: [
      "Arborescence et copywriting adaptés à votre offre",
      "Design responsive, en cohérence avec votre identité",
      "Formulaire de contact et suivi des demandes",
    ],
    action: { type: "commander", label: "Commander votre site" },
    secondaryAction: { type: "demande", label: "Demander un devis" },
    upsells: ["gestion-comm", "ia"],
  },
  {
    id: "gestion-comm",
    flagship: true,
    icon: "megaphone",
    name: "Gestion de communication",
    tagline: "Votre communication prise en charge de bout en bout",
    description:
      "Pilotage régulier de votre communication : ligne éditoriale, contenus, diffusion et suivi des retombées, pour rester visible sans y consacrer vos journées.",
    deliverables: [
      "Calendrier éditorial mensuel",
      "Production et publication des contenus",
      "Suivi de performance et ajustements",
    ],
    action: { type: "commander", label: "Confier votre communication" },
    secondaryAction: { type: "demande", label: "Demander un devis" },
    upsells: ["contenus", "branding"],
  },
  {
    id: "audit",
    icon: "magnifying-glass",
    name: "Audit de présence numérique",
    tagline: "Un état des lieux clair avant toute décision",
    description:
      "Analyse de votre présence en ligne et de vos concurrents directs, pour identifier ce qui fonctionne, ce qui vous freine et les priorités à traiter.",
    deliverables: [
      "Benchmark concurrentiel",
      "Analyse des performances digitales",
      "Feuille de route priorisée",
    ],
    action: { type: "demande", label: "Soumettre une demande" },
    upsells: ["gestion-comm", "strategie"],
  },
  {
    id: "branding",
    icon: "fingerprint",
    name: "Développement de marque personnelle",
    tagline: "Une image reconnaissable, cohérente partout",
    description:
      "Construction ou clarification de votre marque personnelle : positionnement, ton, identité visuelle légère, pour être identifiable sur tous vos canaux.",
    deliverables: [
      "Positionnement et messages clés",
      "Ligne de ton éditoriale",
      "Recommandations visuelles",
    ],
    action: { type: "demande", label: "Soumettre une demande" },
    upsells: ["contenus", "site-internet"],
  },
  {
    id: "ia",
    icon: "sparkle",
    name: "Intégration de solutions IA",
    tagline: "L'intelligence artificielle mise au service de votre activité",
    description:
      "Sélection et mise en place d'outils d'intelligence artificielle adaptés à vos besoins : assistance client, production de contenu, automatisation de tâches répétitives.",
    deliverables: [
      "Diagnostic de vos besoins",
      "Choix et paramétrage des outils",
      "Prise en main par vos équipes",
    ],
    action: { type: "renseigner", label: "Se renseigner" },
    upsells: ["site-internet", "strategie"],
  },
  {
    id: "contenus",
    icon: "notepad",
    name: "Production de contenus digitaux",
    tagline: "Des contenus prêts à diffuser, sans effort de votre part",
    description:
      "Rédaction, visuels et formats courts produits selon votre ligne éditoriale, livrés prêts à publier sur vos canaux.",
    deliverables: [
      "Articles et publications rédigés",
      "Visuels adaptés à chaque canal",
      "Calendrier de diffusion",
    ],
    action: { type: "demande", label: "Soumettre une demande" },
    upsells: ["gestion-comm", "branding"],
  },
  {
    id: "strategie",
    icon: "compass",
    name: "Accompagnement stratégique",
    tagline: "Pour les projets innovants qui veulent aller vite et juste",
    description:
      "Conseil stratégique sur mesure pour vos projets : cadrage, arbitrages, structuration, incluant si besoin la formation de vos équipes aux outils numériques.",
    deliverables: [
      "Cadrage stratégique du projet",
      "Recommandations d'arbitrage",
      "Formation des équipes concernées",
    ],
    action: { type: "renseigner", label: "Se renseigner" },
    upsells: ["audit", "ia"],
  },
];

export const servicesEn: Service[] = [
  {
    id: "site-internet",
    flagship: true,
    icon: "globe",
    name: "Professional website",
    tagline: "Your showcase, designed to convert",
    description:
      "Design and launch of a custom website, structured to showcase your business, reassure visitors, and generate contact requests.",
    deliverables: [
      "Site structure and copywriting tailored to your offer",
      "Responsive design, consistent with your identity",
      "Contact form and request tracking",
    ],
    action: { type: "commander", label: "Order your website" },
    secondaryAction: { type: "demande", label: "Request a quote" },
    upsells: ["gestion-comm", "ia"],
  },
  {
    id: "gestion-comm",
    flagship: true,
    icon: "megaphone",
    name: "Communication management",
    tagline: "Your communication handled end to end",
    description:
      "Ongoing management of your communication: editorial direction, content, distribution, and performance tracking, so you stay visible without spending your days on it.",
    deliverables: [
      "Monthly editorial calendar",
      "Content production and publishing",
      "Performance tracking and adjustments",
    ],
    action: { type: "commander", label: "Hand us your communication" },
    secondaryAction: { type: "demande", label: "Request a quote" },
    upsells: ["contenus", "branding"],
  },
  {
    id: "audit",
    icon: "magnifying-glass",
    name: "Digital presence audit",
    tagline: "A clear assessment before any decision",
    description:
      "Analysis of your online presence and direct competitors, to identify what's working, what's holding you back, and the priorities to address.",
    deliverables: [
      "Competitive benchmark",
      "Digital performance analysis",
      "Prioritized roadmap",
    ],
    action: { type: "demande", label: "Submit a request" },
    upsells: ["gestion-comm", "strategie"],
  },
  {
    id: "branding",
    icon: "fingerprint",
    name: "Personal brand development",
    tagline: "A recognizable image, consistent everywhere",
    description:
      "Building or clarifying your personal brand: positioning, tone, and a light visual identity, so you're recognizable across every channel.",
    deliverables: [
      "Positioning and key messages",
      "Editorial tone of voice",
      "Visual recommendations",
    ],
    action: { type: "demande", label: "Submit a request" },
    upsells: ["contenus", "site-internet"],
  },
  {
    id: "ia",
    icon: "sparkle",
    name: "AI solution integration",
    tagline: "Artificial intelligence put to work for your business",
    description:
      "Selection and setup of AI tools suited to your needs: customer support, content production, automation of repetitive tasks.",
    deliverables: [
      "Needs assessment",
      "Tool selection and configuration",
      "Hands-on training for your team",
    ],
    action: { type: "renseigner", label: "Learn more" },
    upsells: ["site-internet", "strategie"],
  },
  {
    id: "contenus",
    icon: "notepad",
    name: "Digital content production",
    tagline: "Content ready to publish, with no effort on your part",
    description:
      "Writing, visuals, and short-form content produced to your editorial line, delivered ready to publish on your channels.",
    deliverables: [
      "Written articles and posts",
      "Visuals adapted to each channel",
      "Publishing calendar",
    ],
    action: { type: "demande", label: "Submit a request" },
    upsells: ["gestion-comm", "branding"],
  },
  {
    id: "strategie",
    icon: "compass",
    name: "Strategic advisory",
    tagline: "For ambitious projects that need to move fast and right",
    description:
      "Tailored strategic advice for your projects: scoping, trade-offs, structuring, including team training on digital tools if needed.",
    deliverables: [
      "Strategic project scoping",
      "Decision-making recommendations",
      "Training for relevant teams",
    ],
    action: { type: "renseigner", label: "Learn more" },
    upsells: ["audit", "ia"],
  },
];

export function getServiceById(id: string): Service | undefined {
  return services.find((s) => s.id === id);
}

export function getServicesByLocale(locale: Locale): Service[] {
  return locale === "en" ? servicesEn : services;
}

export function getServiceByIdLocalized(
  id: string,
  locale: Locale
): Service | undefined {
  return getServicesByLocale(locale).find((s) => s.id === id);
}
