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

export function getServiceById(id: string): Service | undefined {
  return services.find((s) => s.id === id);
}
