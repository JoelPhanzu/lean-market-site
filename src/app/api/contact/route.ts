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

type ContactPayload = {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  serviceIds?: string[];
  company?: string; // honeypot
};

export async function POST(req: NextRequest) {
  let body: ContactPayload;
  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  const { name, email, phone, message, serviceIds, company } = body;

  if (typeof company === "string" && company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  if (!name?.trim() || !email?.trim() || !EMAIL_RE.test(email.trim())) {
    return NextResponse.json(
      { error: "Merci de renseigner un nom et un email valides." },
      { status: 400 }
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

  const services = (serviceIds ?? [])
    .map((id) => getServiceById(id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedPhone = phone?.trim() || undefined;
  const trimmedMessage = message?.trim() || undefined;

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
        }),
        text: ownerNotificationText({
          name: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone,
          message: trimmedMessage,
          services,
        }),
        replyTo: trimmedEmail,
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
