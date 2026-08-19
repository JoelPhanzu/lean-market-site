/**
 * Pixel Meta (Facebook) — utilitaires partagés.
 *
 * L'ID est en dur ci-dessous, et c'est volontaire : un ID de pixel n'est pas un
 * secret (il est visible dans le code source de tout site qui en utilise un).
 * Le mettre ici garantit que le pixel fonctionne quel que soit l'endroit où le
 * build tourne — machine locale, Hostinger, CI — sans configuration préalable.
 *
 * `NEXT_PUBLIC_FACEBOOK_PIXEL_ID` reste prioritaire si elle est définie, pour
 * pouvoir viser un autre pixel (recette, second compte) sans toucher au code.
 */

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

/** Pixel du compte Meta de Lean Market. */
const DEFAULT_PIXEL_ID = "1589396589303518";

// `||` et non `??` : une variable définie mais vide doit retomber sur le défaut,
// sinon un `.env` incomplet sur l'hébergeur désactiverait le pixel en silence.
export const FACEBOOK_PIXEL_ID =
  process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID?.trim() || DEFAULT_PIXEL_ID;

/** Événements standards Meta utilisés sur le site. */
export type PixelEvent = "Lead" | "Contact" | "ViewContent";

/**
 * Envoie un événement au pixel. Sans risque si le pixel n'est pas configuré,
 * pas encore chargé, ou bloqué par un bloqueur de publicités.
 */
export function trackPixelEvent(
  event: PixelEvent,
  params?: Record<string, unknown>,
) {
  if (!FACEBOOK_PIXEL_ID) return;
  window.fbq?.("track", event, params);
}
