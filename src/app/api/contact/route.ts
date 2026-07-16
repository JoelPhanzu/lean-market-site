import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { getServiceById } from "@/lib/services";
import { CONTACT_EMAIL } from "@/lib/contact";
import {
  visitorEmailHtml,
  visitorEmailText,
  ownerNotificationHtml,
  ownerNotificationText,
} from "@/lib/emailTemplates";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FROM_ADDRESS = "Lean Market <contact@mail.lean-market.com>";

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
    return NextResponse.json(
      { error: "Les fichiers joints dépassent la taille autorisée (20 Mo au total)." },
      { status: 413 }
    );
  }

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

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
    return NextResponse.json(
      { error: "Merci de renseigner un nom et un email valides." },
      { status: 400 }
    );
  }

  const uploads = FILE_FIELDS.map((field) => formData.get(field)).filter(
    isValidUpload
  );

  let totalBytes = 0;
  for (const file of uploads) {
    if (!ALLOWED_FILE_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: `Le format du fichier "${file.name}" n'est pas accepté.` },
        { status: 400 }
      );
    }
    if (file.size > MAX_FILE_BYTES) {
      return NextResponse.json(
        { error: `Le fichier "${file.name}" dépasse 8 Mo.` },
        { status: 400 }
      );
    }
    totalBytes += file.size;
  }
  if (totalBytes > MAX_TOTAL_BYTES) {
    return NextResponse.json(
      { error: "Les fichiers joints dépassent la taille autorisée (20 Mo au total)." },
      { status: 413 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set.");
    return NextResponse.json(
      { error: "L'envoi d'email n'est pas encore configuré. Merci de nous écrire directement." },
      { status: 500 }
    );
  }

  const resend = new Resend(apiKey);

  const services = serviceIds
    .map((id) => getServiceById(id))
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
        subject: "Votre demande chez Lean Market",
        html: visitorEmailHtml({ name: trimmedName, services }),
        text: visitorEmailText({ name: trimmedName, services }),
        replyTo: CONTACT_EMAIL,
      }),
      resend.emails.send({
        from: FROM_ADDRESS,
        to: CONTACT_EMAIL,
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
    return NextResponse.json(
      { error: "L'envoi de l'email a échoué. Merci de réessayer dans un instant." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
