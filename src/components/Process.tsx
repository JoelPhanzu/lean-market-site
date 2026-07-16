"use client";

import { motion, useReducedMotion } from "motion/react";
import { useLanguage } from "./LanguageContext";
import { content } from "@/lib/content";

export function Process() {
  const reduce = useReducedMotion();
  const { locale } = useLanguage();
  const t = content[locale].process;

  return (
    <section id="methode" className="bg-navy-deep py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/70">
            {t.paragraph}
          </p>
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {t.steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-white/15 pt-5"
            >
              <span className="font-display text-sm font-semibold tracking-[-0.01em] text-gold">
                {step.number}
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold tracking-[-0.01em] text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                {step.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
