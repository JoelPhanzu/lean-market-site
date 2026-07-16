import type { Locale } from "@/components/LanguageContext";

export const content = {
  fr: {
    nav: {
      links: [
        { href: "#services", label: "Services" },
        { href: "#methode", label: "Méthode" },
        { href: "#approche", label: "Approche" },
        { href: "#faq", label: "FAQ" },
      ],
      cta: "Démarrer un projet",
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
    },
    hero: {
      eyebrow: "Agence de transformation numérique",
      titleStart: "Votre visibilité numérique,",
      titleHighlight: "construite par des experts.",
      paragraph:
        "Lean Market conçoit votre site, gère votre communication et renforce votre image de marque professionnelle.",
      ctaPrimary: "Commander votre site internet",
      ctaSecondary: "Nous gérons votre comm",
      imageAlt: "Membre de l'équipe Lean Market lors d'une session de formation",
    },
    valueStrip: [
      {
        title: "Un diagnostic avant toute action",
        text: "Chaque mission démarre par une analyse de votre situation réelle, pas par un catalogue de prestations.",
      },
      {
        title: "Des délais annoncés et tenus",
        text: "Un calendrier fixé dès le départ, avec des points d'étape réguliers sur l'avancement.",
      },
      {
        title: "Un seul interlocuteur",
        text: "La même personne suit votre dossier du premier échange à la livraison.",
      },
    ],
    services: {
      eyebrow: "Nos services",
      title: "Chaque offre, avec ses livrables et son prochain pas",
      paragraph:
        "Choisissez une offre, consultez le détail et ajoutez les services complémentaires qui vous intéressent avant de nous transmettre votre demande.",
      flagshipBadge: "Offre phare",
      pairsWith: "Complète bien avec",
      showLess: "Réduire",
      showMore: "En savoir plus",
    },
    process: {
      title: "Une méthode simple, du premier échange à la livraison",
      paragraph:
        "Quatre étapes, sans détour, pour garder le contrôle sur votre projet à chaque instant.",
      steps: [
        {
          number: "01",
          title: "Échanger",
          text: "Un premier échange pour comprendre votre activité, votre marché et vos objectifs.",
        },
        {
          number: "02",
          title: "Diagnostiquer",
          text: "Audit de votre présence actuelle et repérage des priorités à traiter en premier.",
        },
        {
          number: "03",
          title: "Construire",
          text: "Mise en œuvre du plan retenu, avec des points d'étape réguliers à chaque avancée.",
        },
        {
          number: "04",
          title: "Livrer et transmettre",
          text: "Livraison, prise en main par vos équipes et recommandations pour la suite.",
        },
      ],
    },
    approach: {
      title: "Pourquoi les dirigeants nous confient leur visibilité",
      imageAlt:
        "Remise de certificats lors d'une formation à laquelle Lean Market a pris part",
      points: [
        {
          title: "Une stratégie avant un catalogue",
          text: "Chaque recommandation part de votre situation réelle, jamais d'une offre standard appliquée par défaut.",
        },
        {
          title: "Un accompagnement humain",
          text: "Vous échangez avec la même personne du premier échange à la livraison, pas avec un ticket de support.",
        },
        {
          title: "L'IA utilisée à bon escient",
          text: "Nous l'intégrons seulement quand elle répond à un besoin concret, jamais pour l'effet d'annonce.",
        },
        {
          title: "Des coûts et délais annoncés",
          text: "Un devis clair avant de démarrer, avec un calendrier que nous tenons.",
        },
      ],
    },
    faq: {
      title: "Questions fréquentes",
      items: [
        {
          q: "Combien de temps faut-il pour obtenir mon site internet ?",
          a: "Comptez généralement deux à quatre semaines entre le premier échange et la mise en ligne, selon la complexité du contenu et la rapidité des retours de votre part.",
        },
        {
          q: "Puis-je vous confier uniquement ma communication, sans refaire mon site ?",
          a: "Oui. La gestion de communication est une offre indépendante, elle ne nécessite pas de passer par la création d'un nouveau site.",
        },
        {
          q: "Travaillez-vous avec des indépendants et des auteurs, ou uniquement des entreprises ?",
          a: "Les deux. Nous accompagnons aussi bien des entrepreneurs et auteurs individuels que des PME et organisations.",
        },
        {
          q: "Comment se déroule le paiement ?",
          a: "Un devis détaillé vous est transmis avant tout démarrage. Le paiement s'effectue généralement en deux temps : un acompte au lancement, le solde à la livraison.",
        },
        {
          q: "Que se passe-t-il après la livraison de mon site ?",
          a: "Nous vous transmettons les accès et une prise en main. Un suivi ou une gestion continue peuvent être mis en place si vous le souhaitez, via l'offre de gestion de communication.",
        },
      ],
    },
    contact: {
      eyebrow: "Nous contacter",
      title: "Discutons de votre projet",
      nameLabel: "Nom complet",
      namePlaceholder: "Votre nom",
      emailLabel: "Email",
      emailPlaceholder: "vous@exemple.com",
      phoneLabel: "Téléphone",
      phonePlaceholder: "+243 800 000 000",
      messageLabel: "Votre message",
      messagePlaceholder: "Décrivez brièvement votre projet ou votre besoin.",
      optional: "(facultatif)",
      required: "Ce champ est requis.",
      missingFields: "Merci de renseigner votre nom et votre email.",
      genericError: "Une erreur est survenue. Merci de réessayer.",
      networkError:
        "Impossible d'envoyer votre demande pour le moment. Vérifiez votre connexion et réessayez.",
      servicesLabel: "Services qui vous intéressent",
      sitePresentationLabel: "Présentation de votre entreprise (PDF)",
      sitePresentationHint:
        "Un PDF qui présente votre activité nous aide à cadrer votre site plus vite.",
      auditUrlLabel: "Site web à auditer",
      auditUrlPlaceholder: "https://votre-site.com",
      brandingLabel: "Éléments de marque existants",
      brandingHint:
        "Logo, charte graphique ou tout document qui donne une idée de votre identité actuelle.",
      contentSamplesLabel: "Exemples de contenus existants",
      contentSamplesHint:
        "Articles, visuels ou charte éditoriale déjà en place, si vous en avez.",
      socialTitle: "Vos réseaux",
      socialWebsiteLabel: "Site web actuel",
      socialWebsitePlaceholder: "https://votre-site.com",
      socialInstagramLabel: "Instagram",
      socialInstagramPlaceholder: "@votre_compte",
      socialFacebookLabel: "Facebook",
      socialFacebookPlaceholder: "facebook.com/votre-page",
      socialLinkedinLabel: "LinkedIn",
      socialLinkedinPlaceholder: "linkedin.com/company/...",
      socialOtherLabel: "Autre lien",
      socialOtherPlaceholder: "TikTok, X, YouTube...",
      submit: "Envoyer ma demande",
      submitting: "Envoi en cours",
      sentMessage:
        "Votre demande a bien été envoyée. Vous allez recevoir un email avec le détail des services sélectionnés et nos coordonnées pour convenir d'un échange téléphonique.",
      selectionTitle: "Votre sélection",
      noSelection: "Aucun service sélectionné pour l'instant. Parcourez notre",
      noSelectionLink: "catalogue de services",
      noSelectionEnd: "pour en ajouter.",
      removeService: "Retirer",
      reachDirectly: "Nous joindre directement",
      personalReply: "Nous répondons personnellement à chaque demande.",
      fileFormatError: (name: string) => `Le format de "${name}" n'est pas accepté.`,
      fileSizeError: (name: string) => `"${name}" dépasse la taille maximale de 8 Mo.`,
      removeFile: "Retirer",
      bytesUnit: "Mo",
    },
    footer: {
      description:
        "Agence de transformation numérique et cabinet de conseil en stratégie digitale.",
      servicesTitle: "Services",
      servicesLinks: [
        { label: "Site internet", href: "#services" },
        { label: "Gestion de communication", href: "#services" },
        { label: "Audit numérique", href: "#services" },
        { label: "Branding personnel", href: "#services" },
      ],
      agencyTitle: "Agence",
      agencyLinks: [
        { label: "Notre méthode", href: "#methode" },
        { label: "Notre approche", href: "#approche" },
        { label: "Questions fréquentes", href: "#faq" },
        { label: "Nous contacter", href: "#contact" },
      ],
      rights: "Tous droits réservés.",
    },
    whatsapp: {
      ariaLabel: "Écrire à Lean Market sur WhatsApp",
      prefillMessage:
        "Bonjour Lean Market, je souhaite en savoir plus sur vos services.",
    },
  },
  en: {
    nav: {
      links: [
        { href: "#services", label: "Services" },
        { href: "#methode", label: "Method" },
        { href: "#approche", label: "Approach" },
        { href: "#faq", label: "FAQ" },
      ],
      cta: "Start a project",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    hero: {
      eyebrow: "Digital transformation agency",
      titleStart: "Your digital visibility,",
      titleHighlight: "built by experts.",
      paragraph:
        "Lean Market designs your website, manages your communication, and strengthens your professional brand image.",
      ctaPrimary: "Order your website",
      ctaSecondary: "We manage your comms",
      imageAlt: "Lean Market team member during a training session",
    },
    valueStrip: [
      {
        title: "A diagnosis before any action",
        text: "Every engagement starts with an analysis of your actual situation, not a catalog of services.",
      },
      {
        title: "Deadlines set and kept",
        text: "A schedule set from day one, with regular check-ins on progress.",
      },
      {
        title: "A single point of contact",
        text: "The same person follows your project from the first conversation to delivery.",
      },
    ],
    services: {
      eyebrow: "Our services",
      title: "Every offer, with its deliverables and next step",
      paragraph:
        "Choose an offer, review the details, and add any complementary services you're interested in before sending us your request.",
      flagshipBadge: "Flagship offer",
      pairsWith: "Pairs well with",
      showLess: "Show less",
      showMore: "Learn more",
    },
    process: {
      title: "A simple method, from first contact to delivery",
      paragraph:
        "Four straightforward steps, so you stay in control of your project at every stage.",
      steps: [
        {
          number: "01",
          title: "Talk",
          text: "A first conversation to understand your business, your market, and your goals.",
        },
        {
          number: "02",
          title: "Assess",
          text: "An audit of your current presence, identifying the priorities to tackle first.",
        },
        {
          number: "03",
          title: "Build",
          text: "Implementation of the chosen plan, with regular check-ins at every milestone.",
        },
        {
          number: "04",
          title: "Deliver and hand over",
          text: "Delivery, hands-on training for your team, and recommendations for what's next.",
        },
      ],
    },
    approach: {
      title: "Why business leaders trust us with their visibility",
      imageAlt:
        "Certificate ceremony at a training session Lean Market took part in",
      points: [
        {
          title: "Strategy before a catalog",
          text: "Every recommendation starts from your actual situation, never a standard offer applied by default.",
        },
        {
          title: "A human touch",
          text: "You work with the same person from the first conversation to delivery, not a support ticket.",
        },
        {
          title: "AI used wisely",
          text: "We only bring it in when it serves a real need, never for the sake of appearances.",
        },
        {
          title: "Clear costs and deadlines",
          text: "A clear quote before we start, with a schedule we stick to.",
        },
      ],
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        {
          q: "How long does it take to get my website?",
          a: "Generally two to four weeks between the first conversation and launch, depending on content complexity and how quickly you provide feedback.",
        },
        {
          q: "Can I hand you just my communication, without redoing my website?",
          a: "Yes. Communication management is a standalone offer and doesn't require building a new website first.",
        },
        {
          q: "Do you work with freelancers and authors, or only companies?",
          a: "Both. We support individual entrepreneurs and authors as well as SMEs and organizations.",
        },
        {
          q: "How does payment work?",
          a: "A detailed quote is sent before any work begins. Payment is generally split in two: a deposit at launch, the balance on delivery.",
        },
        {
          q: "What happens after my website is delivered?",
          a: "We hand over access and walk you through everything. Ongoing follow-up or management can be arranged if you'd like, through our communication management offer.",
        },
      ],
    },
    contact: {
      eyebrow: "Contact us",
      title: "Let's talk about your project",
      nameLabel: "Full name",
      namePlaceholder: "Your name",
      emailLabel: "Email",
      emailPlaceholder: "you@example.com",
      phoneLabel: "Phone",
      phonePlaceholder: "+243 800 000 000",
      messageLabel: "Your message",
      messagePlaceholder: "Briefly describe your project or need.",
      optional: "(optional)",
      required: "This field is required.",
      missingFields: "Please enter your name and email.",
      genericError: "Something went wrong. Please try again.",
      networkError:
        "We couldn't send your request right now. Check your connection and try again.",
      servicesLabel: "Services you're interested in",
      sitePresentationLabel: "Company presentation (PDF)",
      sitePresentationHint:
        "A PDF presenting your business helps us scope your website faster.",
      auditUrlLabel: "Website to audit",
      auditUrlPlaceholder: "https://your-site.com",
      brandingLabel: "Existing brand assets",
      brandingHint:
        "Logo, brand guidelines, or any document that reflects your current identity.",
      contentSamplesLabel: "Existing content samples",
      contentSamplesHint:
        "Articles, visuals, or an editorial style guide you already have, if any.",
      socialTitle: "Your social channels",
      socialWebsiteLabel: "Current website",
      socialWebsitePlaceholder: "https://your-site.com",
      socialInstagramLabel: "Instagram",
      socialInstagramPlaceholder: "@your_handle",
      socialFacebookLabel: "Facebook",
      socialFacebookPlaceholder: "facebook.com/your-page",
      socialLinkedinLabel: "LinkedIn",
      socialLinkedinPlaceholder: "linkedin.com/company/...",
      socialOtherLabel: "Other link",
      socialOtherPlaceholder: "TikTok, X, YouTube...",
      submit: "Send my request",
      submitting: "Sending",
      sentMessage:
        "Your request has been sent. You'll receive an email with the details of the selected services and our contact info to arrange a call.",
      selectionTitle: "Your selection",
      noSelection: "No service selected yet. Browse our",
      noSelectionLink: "service catalog",
      noSelectionEnd: "to add one.",
      removeService: "Remove",
      reachDirectly: "Reach us directly",
      personalReply: "We personally respond to every request.",
      fileFormatError: (name: string) => `The format of "${name}" is not accepted.`,
      fileSizeError: (name: string) => `"${name}" exceeds the maximum size of 8 MB.`,
      removeFile: "Remove",
      bytesUnit: "MB",
    },
    footer: {
      description:
        "Digital transformation agency and digital strategy consulting firm.",
      servicesTitle: "Services",
      servicesLinks: [
        { label: "Website", href: "#services" },
        { label: "Communication management", href: "#services" },
        { label: "Digital audit", href: "#services" },
        { label: "Personal branding", href: "#services" },
      ],
      agencyTitle: "Agency",
      agencyLinks: [
        { label: "Our method", href: "#methode" },
        { label: "Our approach", href: "#approche" },
        { label: "FAQ", href: "#faq" },
        { label: "Contact us", href: "#contact" },
      ],
      rights: "All rights reserved.",
    },
    whatsapp: {
      ariaLabel: "Message Lean Market on WhatsApp",
      prefillMessage: "Hello Lean Market, I'd like to learn more about your services.",
    },
  },
} satisfies Record<Locale, unknown>;

export function getContent(locale: Locale) {
  return content[locale];
}
