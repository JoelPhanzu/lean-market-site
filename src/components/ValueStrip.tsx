import { Compass, ClockCountdown, UserFocus } from "@phosphor-icons/react/dist/ssr";

const items = [
  {
    icon: Compass,
    title: "Un diagnostic avant toute action",
    text: "Chaque mission démarre par une analyse de votre situation réelle, pas par un catalogue de prestations.",
  },
  {
    icon: ClockCountdown,
    title: "Des délais annoncés et tenus",
    text: "Un calendrier fixé dès le départ, avec des points d'étape réguliers sur l'avancement.",
  },
  {
    icon: UserFocus,
    title: "Un seul interlocuteur",
    text: "La même personne suit votre dossier du premier échange à la livraison.",
  },
];

export function ValueStrip() {
  return (
    <section className="border-y border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-3 sm:gap-6">
          {items.map((item) => (
            <div key={item.title} className="flex gap-3.5">
              <item.icon
                size={22}
                weight="regular"
                className="mt-0.5 shrink-0 text-navy dark:text-gold"
              />
              <div>
                <p className="text-sm font-semibold text-fg">{item.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-fg-muted">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
