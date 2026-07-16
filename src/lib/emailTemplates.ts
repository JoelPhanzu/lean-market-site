import type { Service } from "./services";
import { WHATSAPP_DISPLAY, whatsappLink } from "./contact";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const NAVY = "#0d356c";
const NAVY_DEEP = "#081f42";
const GOLD = "#f0b400";
const TEXT_MUTED = "#55647c";
const BORDER = "#e1e5ec";

function shell(title: string, bodyHtml: string) {
  return `<!doctype html>
<html lang="fr">
  <body style="margin:0;padding:0;background-color:#f7f8fa;font-family:Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f7f8fa;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid ${BORDER};">
            <tr>
              <td style="background-color:${NAVY_DEEP};padding:24px 32px;">
                <span style="color:#ffffff;font-size:18px;font-weight:700;letter-spacing:-0.01em;">Lean Market</span>
              </td>
            </tr>
            <tr>
              <td style="padding:32px;">
                <h1 style="margin:0 0 16px;color:${NAVY};font-size:20px;line-height:1.3;">${title}</h1>
                ${bodyHtml}
              </td>
            </tr>
            <tr>
              <td style="padding:20px 32px;border-top:1px solid ${BORDER};">
                <p style="margin:0;color:${TEXT_MUTED};font-size:12px;line-height:1.5;">
                  Lean Market, agence de transformation numerique.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function serviceCardHtml(service: Service) {
  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:12px;border:1px solid ${BORDER};border-radius:12px;">
      <tr>
        <td style="padding:16px 18px;">
          <p style="margin:0 0 4px;color:${NAVY};font-size:15px;font-weight:600;">${service.name}</p>
          <p style="margin:0 0 8px;color:${TEXT_MUTED};font-size:13px;font-style:italic;">${service.tagline}</p>
          <p style="margin:0;color:#0b1d33;font-size:13px;line-height:1.6;">${service.description}</p>
        </td>
      </tr>
    </table>`;
}

function whatsappButtonHtml() {
  const link = whatsappLink(
    "Bonjour Lean Market, je viens de faire une demande sur votre site."
  );
  return `
    <table role="presentation" cellpadding="0" cellspacing="0" style="margin:20px 0;">
      <tr>
        <td style="border-radius:999px;background-color:#25D366;">
          <a href="${link}" style="display:inline-block;padding:12px 22px;color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;border-radius:999px;">
            Nous écrire sur WhatsApp
          </a>
        </td>
      </tr>
    </table>`;
}

export function visitorEmailHtml({
  name,
  services,
}: {
  name: string;
  services: Service[];
}) {
  const safeName = escapeHtml(name);
  const intro =
    services.length > 0
      ? `Merci pour votre demande, ${safeName}. Voici le détail du ou des services qui vous intéressent :`
      : `Merci pour votre message, ${safeName}. Nous l'avons bien reçu.`;

  const servicesHtml = services.map(serviceCardHtml).join("");

  const body = `
    <p style="margin:0 0 20px;color:#0b1d33;font-size:14px;line-height:1.6;">${intro}</p>
    ${servicesHtml}
    <p style="margin:20px 0 8px;color:#0b1d33;font-size:14px;line-height:1.6;">
      Nous vous proposons un court échange téléphonique, au moment qui vous arrange le mieux, pour préciser votre besoin et répondre à vos questions.
    </p>
    <p style="margin:0 0 4px;color:#0b1d33;font-size:14px;line-height:1.6;">
      Le plus simple : écrivez-nous directement sur WhatsApp au <strong>${WHATSAPP_DISPLAY}</strong> pour convenir d'un horaire, ou répondez tout simplement à cet email.
    </p>
    ${whatsappButtonHtml()}
    <p style="margin:24px 0 0;color:${TEXT_MUTED};font-size:13px;line-height:1.6;">
      A bientôt,<br />L'équipe Lean Market
    </p>
  `;

  return shell("Votre demande a bien été reçue", body);
}

export function visitorEmailText({
  name,
  services,
}: {
  name: string;
  services: Service[];
}) {
  const lines = [
    services.length > 0
      ? `Merci pour votre demande, ${name}. Voici le detail du ou des services qui vous interessent :`
      : `Merci pour votre message, ${name}. Nous l'avons bien recu.`,
    "",
    ...services.flatMap((s) => [`- ${s.name} : ${s.description}`, ""]),
    "Nous vous proposons un court echange telephonique, au moment qui vous arrange le mieux.",
    `Ecrivez-nous directement sur WhatsApp au ${WHATSAPP_DISPLAY}, ou repondez a cet email.`,
    "",
    "A bientot,",
    "L'equipe Lean Market",
  ];
  return lines.join("\n");
}

type SocialLinks = Partial<
  Record<"website" | "instagram" | "facebook" | "linkedin" | "other", string>
>;

const SOCIAL_LABELS: Record<keyof SocialLinks, string> = {
  website: "Site web",
  instagram: "Instagram",
  facebook: "Facebook",
  linkedin: "LinkedIn",
  other: "Autre lien",
};

export function ownerNotificationHtml({
  name,
  email,
  phone,
  message,
  services,
  auditUrl,
  socialLinks,
  attachmentNames,
}: {
  name: string;
  email: string;
  phone?: string;
  message?: string;
  services: Service[];
  auditUrl?: string;
  socialLinks?: SocialLinks;
  attachmentNames?: string[];
}) {
  const rows = [
    `<tr><td style="padding:4px 0;color:${TEXT_MUTED};font-size:13px;width:110px;">Nom</td><td style="padding:4px 0;color:#0b1d33;font-size:13px;">${escapeHtml(name)}</td></tr>`,
    `<tr><td style="padding:4px 0;color:${TEXT_MUTED};font-size:13px;">Email</td><td style="padding:4px 0;color:#0b1d33;font-size:13px;">${escapeHtml(email)}</td></tr>`,
    phone
      ? `<tr><td style="padding:4px 0;color:${TEXT_MUTED};font-size:13px;">Téléphone</td><td style="padding:4px 0;color:#0b1d33;font-size:13px;">${escapeHtml(phone)}</td></tr>`
      : "",
    `<tr><td style="padding:4px 0;color:${TEXT_MUTED};font-size:13px;vertical-align:top;">Services</td><td style="padding:4px 0;color:#0b1d33;font-size:13px;">${
      services.length > 0
        ? services.map((s) => s.name).join(", ")
        : "Aucun service précisé"
    }</td></tr>`,
    auditUrl
      ? `<tr><td style="padding:4px 0;color:${TEXT_MUTED};font-size:13px;">Site à auditer</td><td style="padding:4px 0;color:#0b1d33;font-size:13px;">${escapeHtml(auditUrl)}</td></tr>`
      : "",
  ].join("");

  const socialEntries = socialLinks
    ? (Object.entries(socialLinks).filter(([, v]) => v) as [keyof SocialLinks, string][])
    : [];

  const body = `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:16px;">
      ${rows}
    </table>
    ${
      socialEntries.length > 0
        ? `<p style="margin:0 0 4px;color:${TEXT_MUTED};font-size:13px;">Réseaux</p>
           <p style="margin:0 0 16px;color:#0b1d33;font-size:13px;line-height:1.8;">${socialEntries
             .map(([key, value]) => `${SOCIAL_LABELS[key]} : ${escapeHtml(value)}`)
             .join("<br />")}</p>`
        : ""
    }
    ${
      message
        ? `<p style="margin:0 0 4px;color:${TEXT_MUTED};font-size:13px;">Message</p>
           <p style="margin:0 0 16px;padding:14px;background-color:#f7f8fa;border-radius:10px;color:#0b1d33;font-size:13px;line-height:1.6;">${escapeHtml(message)}</p>`
        : ""
    }
    ${
      attachmentNames && attachmentNames.length > 0
        ? `<p style="margin:0 0 4px;color:${TEXT_MUTED};font-size:13px;">Pièces jointes</p>
           <p style="margin:0;color:#0b1d33;font-size:13px;line-height:1.8;">${attachmentNames
             .map((n) => escapeHtml(n))
             .join("<br />")}</p>`
        : ""
    }
  `;

  return shell("Nouvelle demande reçue via le site", body);
}

export function ownerNotificationText({
  name,
  email,
  phone,
  message,
  services,
  auditUrl,
  socialLinks,
  attachmentNames,
}: {
  name: string;
  email: string;
  phone?: string;
  message?: string;
  services: Service[];
  auditUrl?: string;
  socialLinks?: SocialLinks;
  attachmentNames?: string[];
}) {
  const socialEntries = socialLinks
    ? (Object.entries(socialLinks).filter(([, v]) => v) as [keyof SocialLinks, string][])
    : [];

  return [
    `Nom : ${name}`,
    `Email : ${email}`,
    phone ? `Telephone : ${phone}` : null,
    `Services : ${
      services.length > 0 ? services.map((s) => s.name).join(", ") : "Aucun service precise"
    }`,
    auditUrl ? `Site a auditer : ${auditUrl}` : null,
    "",
    socialEntries.length > 0
      ? `Reseaux :\n${socialEntries.map(([key, value]) => `- ${SOCIAL_LABELS[key]} : ${value}`).join("\n")}`
      : null,
    message ? `Message :\n${message}` : "(aucun message complementaire)",
    attachmentNames && attachmentNames.length > 0
      ? `Pieces jointes :\n${attachmentNames.map((n) => `- ${n}`).join("\n")}`
      : null,
  ]
    .filter((l) => l !== null)
    .join("\n");
}
