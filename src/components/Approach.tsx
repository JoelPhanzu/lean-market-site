import Image from "next/image";
import {
  Target,
  HandHeart,
  Robot,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";

const points = [
  {
    icon: Target,
    title: "Une stratégie avant un catalogue",
    text: "Chaque recommandation part de votre situation réelle, jamais d'une offre standard appliquée par défaut.",
  },
  {
    icon: HandHeart,
    title: "Un accompagnement humain",
    text: "Vous échangez avec la même personne du premier échange à la livraison, pas avec un ticket de support.",
  },
  {
    icon: Robot,
    title: "L'IA utilisée à bon escient",
    text: "Nous l'intégrons seulement quand elle répond à un besoin concret, jamais pour l'effet d'annonce.",
  },
  {
    icon: ShieldCheck,
    title: "Des coûts et délais annoncés",
    text: "Un devis clair avant de démarrer, avec un calendrier que nous tenons.",
  },
];

export function Approach() {
  return (
    <section id="approche" className="bg-bg py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative order-2 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border lg:order-1">
            <Image
              src="/photos/approach-team-training.jpg"
              alt="Remise de certificats lors d'une formation à laquelle Lean Market a pris part"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-fg sm:text-4xl">
              Pourquoi les dirigeants nous confient leur visibilité
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {points.map((p) => (
                <div key={p.title}>
                  <p.icon size={22} className="text-navy dark:text-gold" />
                  <h3 className="mt-3 font-display text-base font-semibold tracking-[-0.01em] text-fg">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
                    {p.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
