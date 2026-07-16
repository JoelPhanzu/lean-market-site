import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { getServiceById, getServiceByIdLocalized } from "@/lib/services";
import { CONTACT_EMAIL, CONTACT_EMAIL_CC } from "@/lib/contact";
import {
  visitorEmailHtml,
  visitorEmailText,
  visitorEmailSubject,
  ownerNotificationHtml,
  ownerNotificationText,
} from "@/lib/emailTemplates";
import type { Locale } from "@/components/LanguageContext";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FROM_ADDRESS = "Lean Market <contact@mail.lean-market.com>";

const ERRORS: Record<
  Locale,
  {
    tooLarge: string;
    invalidRequest: string;
    invalidNameEmail: string;
    fileType: (name: string) => string;
    fileSize: (name: string) => string;
    notConfigured: string;
    sendFailed: string;
  }
> = {
  fr: {
    tooLarge: "Les fichiers joints dépassent la taille autorisée (20 Mo au total).",
    invalidRequest: "Requête invalide.",
    invalidNameEmail: "Merci de renseigner un nom et un email valides.",
    fileType: (name) => `Le format du fichier "${name}" n'est pas accepté.`,
    fileSize: (name) => `Le fichier "${name}" dépasse 8 Mo.`,
    notConfigured: "L'envoi d'email n'est pas encore configuré. Merci de nous écrire directement.",
    sendFailed: "L'envoi de l'email a échoué. Merci de réessayer dans un instant.",
  },
  en: {
    tooLarge: "The attached files exceed the allowed size (20 MB total).",
    invalidRequest: "Invalid request.",
    invalidNameEmail: "Please provide a valid name and email.",
    fileType: (name) => `The format of "${name}" is not accepted.`,
    fileSize: (name) => `"${name}" exceeds the 8 MB limit.`,
    notConfigured: "Email sending isn't configured yet. Please write to us directly.",
    sendFailed: "Sending the email failed. Please try again in a moment.",
  },
};

const MAX_FILE_BYTES = 8 * 1024 * 1024; // 8MB per file
const MAX_TOTAL_BYTES = 20 * 1024 * 1024; // 20MB per submission
const ALLOWED_FILE_TYPES = new Set([
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/zip",
]);

const FILE_FIELDS = [
  "sitePresentationFile",
  "brandingFile",
  "contentSamplesFile",
] as const;

function isValidUpload(value: FormDataEntryValue | null): value is File {
  return value instanceof File && value.size > 0;
}

export async function POST(req: NextRequest) {
  const contentLength = Number(req.headers.get("content-length") ?? 0);
  if (contentLength > MAX_TOTAL_BYTES) {
    return NextResponse.json({ error: ERRORS.fr.tooLarge }, { status: 413 });
  }

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ error: ERRORS.fr.invalidRequest }, { status: 400 });
  }

  const localeField = formData.get("locale");
  const locale: Locale = localeField === "en" ? "en" : "fr";
  const errors = ERRORS[locale];

  const name = formData.get("name");
  const email = formData.get("email");
  const phone = formData.get("phone");
  const message = formData.get("message");
  const company = formData.get("company"); // honeypot
  const auditUrl = formData.get("auditUrl");
  const serviceIds = formData.getAll("serviceIds").map(String);
  const socialLinks = {
    website: formData.get("socialWebsite"),
    instagram: formData.get("socialInstagram"),
    facebook: formData.get("socialFacebook"),
    linkedin: formData.get("socialLinkedin"),
    other: formData.get("socialOther"),
  };

  if (typeof company === "string" && company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    !name.trim() ||
    !email.trim() ||
    !EMAIL_RE.test(email.trim())
  ) {
    return NextResponse.json({ error: errors.invalidNameEmail }, { status: 400 });
  }

  const uploads = FILE_FIELDS.map((field) => formData.get(field)).filter(
    isValidUpload
  );

  let totalBytes = 0;
  for (const file of uploads) {
    if (!ALLOWED_FILE_TYPES.has(file.type)) {
      return NextResponse.json({ error: errors.fileType(file.name) }, { status: 400 });
    }
    if (file.size > MAX_FILE_BYTES) {
      return NextResponse.json({ error: errors.fileSize(file.name) }, { status: 400 });
    }
    totalBytes += file.size;
  }
  if (totalBytes > MAX_TOTAL_BYTES) {
    return NextResponse.json({ error: errors.tooLarge }, { status: 413 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set.");
    return NextResponse.json({ error: errors.notConfigured }, { status: 500 });
  }

  const resend = new Resend(apiKey);

  const services = serviceIds
    .map((id) => getServiceById(id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const visitorServices = serviceIds
    .map((id) => getServiceByIdLocalized(id, locale))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedPhone = typeof phone === "string" ? phone.trim() || undefined : undefined;
  const trimmedMessage = typeof message === "string" ? message.trim() || undefined : undefined;
  const trimmedAuditUrl = typeof auditUrl === "string" ? auditUrl.trim() || undefined : undefined;
  const trimmedSocialLinks = Object.fromEntries(
    Object.entries(socialLinks)
      .map(([key, value]) => [key, typeof value === "string" ? value.trim() : ""])
      .filter(([, value]) => value !== "")
  ) as Partial<Record<"website" | "instagram" | "facebook" | "linkedin" | "other", string>>;

  const attachments = await Promise.all(
    uploads.map(async (file) => ({
      filename: file.name,
      content: Buffer.from(await file.arrayBuffer()),
      contentType: file.type || undefined,
    }))
  );

  try {
    await Promise.all([
      resend.emails.send({
        from: FROM_ADDRESS,
        to: trimmedEmail,
        subject: visitorEmailSubject(locale),
        html: visitorEmailHtml({ name: trimmedName, services: visitorServices, locale }),
        text: visitorEmailText({ name: trimmedName, services: visitorServices, locale }),
        replyTo: CONTACT_EMAIL,
      }),
      resend.emails.send({
        from: FROM_ADDRESS,
        to: CONTACT_EMAIL,
        cc: CONTACT_EMAIL_CC,
        subject: `Nouvelle demande via le site - ${trimmedName}`,
        html: ownerNotificationHtml({
          name: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone,
          message: trimmedMessage,
          services,
          auditUrl: trimmedAuditUrl,
          socialLinks: trimmedSocialLinks,
          attachmentNames: uploads.map((f) => f.name),
        }),
        text: ownerNotificationText({
          name: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone,
          message: trimmedMessage,
          services,
          auditUrl: trimmedAuditUrl,
          socialLinks: trimmedSocialLinks,
          attachmentNames: uploads.map((f) => f.name),
        }),
        replyTo: trimmedEmail,
        attachments: attachments.length > 0 ? attachments : undefined,
      }),
    ]);
  } catch (err) {
    console.error("Resend send failed", err);
    return NextResponse.json({ error: errors.sendFailed }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
