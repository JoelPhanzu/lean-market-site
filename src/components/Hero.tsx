"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { CTAButton } from "./CTAButton";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-bg pt-14 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:px-8">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-navy dark:text-gold">
            Agence de transformation numérique
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-fg sm:text-5xl lg:text-[3.4rem]">
            Votre visibilité numérique,{" "}
            <span className="text-navy dark:text-gold">construite par des experts.</span>
          </h1>
          <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-fg-muted sm:text-lg">
            Lean Market conçoit votre site, gère votre communication et
            renforce votre image de marque professionnelle.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CTAButton serviceId="site-internet" variant="primary" size="lg">
              Commander votre site internet
            </CTAButton>
            <CTAButton serviceId="gestion-comm" variant="primary-alt" size="lg">
              Nous gérons votre comm
            </CTAButton>
          </div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src="https://picsum.photos/seed/lean-market-strategy-desk/1000/1250"
              alt="Séance de travail stratégique chez Lean Market"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/70 via-navy-deep/10 to-transparent" />
            <div
              aria-hidden
              className="absolute -bottom-1 -right-1 h-28 w-28 bg-gold sm:h-36 sm:w-36"
              style={{ clipPath: "polygon(100% 0, 0% 100%, 100% 100%)" }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
