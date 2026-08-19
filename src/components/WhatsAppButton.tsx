"use client";

import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { motion, useReducedMotion } from "motion/react";
import { whatsappLink } from "@/lib/contact";
import { trackPixelEvent } from "@/lib/facebookPixel";
import { useLanguage } from "./LanguageContext";
import { content } from "@/lib/content";

export function WhatsAppButton() {
  const reduce = useReducedMotion();
  const { locale } = useLanguage();
  const t = content[locale].whatsapp;

  return (
    <motion.a
      href={whatsappLink(t.prefillMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.ariaLabel}
      onClick={() => trackPixelEvent("Contact", { content_name: "Bouton WhatsApp" })}
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:bottom-7 sm:right-7"
    >
      <WhatsappLogo size={30} weight="fill" />
    </motion.a>
  );
}
