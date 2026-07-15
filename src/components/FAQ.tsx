"use client";

import { useState } from "react";
import { CaretDown } from "@phosphor-icons/react/dist/ssr";

const faqs = [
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
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-fg sm:text-4xl">
          Questions fréquentes
        </h2>

        <div className="mt-10 divide-y divide-border border-t border-border">
          {faqs.map((item, i) => {
            const open = openIndex === i;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : i)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-display text-base font-medium tracking-[-0.01em] text-fg">
                    {item.q}
                  </span>
                  <CaretDown
                    size={18}
                    weight="bold"
                    className={`shrink-0 text-fg-muted transition-transform duration-300 ${
                      open ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 text-sm leading-relaxed text-fg-muted">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
