export const CONTACT_EMAIL = "contact@lean-market.com";
export const CONTACT_EMAIL_CC = "joelphanzu.mai@gmail.com";

export const WHATSAPP_NUMBER = "243819627475";
export const WHATSAPP_DISPLAY = "+243 819 627 475";

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
