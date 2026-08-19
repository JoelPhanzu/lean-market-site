/**
 * Pixel Meta (Facebook) — utilitaires partagés.
 *
 * L'ID du pixel vient de `NEXT_PUBLIC_FACEBOOK_PIXEL_ID`. Tant que la variable
 * n'est pas définie, le pixel n'est pas chargé du tout et `trackPixelEvent`
 * ne fait rien : le site tourne normalement en local sans configuration.
 */

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export const FACEBOOK_PIXEL_ID = process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID ?? "";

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
