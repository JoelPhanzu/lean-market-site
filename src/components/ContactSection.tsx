"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import {
  X,
  EnvelopeSimple,
  WhatsappLogo,
  CircleNotch,
  Paperclip,
} from "@phosphor-icons/react/dist/ssr";
import { getServicesByLocale, getServiceByIdLocalized } from "@/lib/services";
import { CONTACT_EMAIL, WHATSAPP_DISPLAY, whatsappLink } from "@/lib/contact";
import { trackPixelEvent } from "@/lib/facebookPixel";
import { useSelection } from "./SelectionContext";
import { useLanguage } from "./LanguageContext";
import { content } from "@/lib/content";

type Status = "idle" | "submitting" | "error" | "sent";
type ContactContent = (typeof content)["fr"]["contact"];

const MAX_FILE_BYTES = 8 * 1024 * 1024; // 8MB
const PDF_TYPES = ["application/pdf"];
const DOCUMENT_TYPES = [
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/zip",
];

function formatBytes(bytes: number, unit: string) {
  return `${(bytes / (1024 * 1024)).toFixed(1)} ${unit}`;
}

function FileField({
  id,
  label,
  hint,
  accept,
  allowedTypes,
  file,
  onChange,
  onError,
  t,
}: {
  id: string;
  label: string;
  hint: string;
  accept: string;
  allowedTypes: string[];
  file: File | null;
  onChange: (file: File | null) => void;
  onError: (message: string) => void;
  t: ContactContent;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0] ?? null;
    if (!selected) {
      onChange(null);
      return;
    }
    if (!allowedTypes.includes(selected.type)) {
      onError(t.fileFormatError(selected.name));
      e.target.value = "";
      return;
    }
    if (selected.size > MAX_FILE_BYTES) {
      onError(t.fileSizeError(selected.name));
      e.target.value = "";
      return;
    }
    onChange(selected);
  }

  function handleRemove() {
    onChange(null);
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-fg">
        {label} <span className="text-fg-muted">{t.optional}</span>
      </label>
      {file ? (
        <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm text-fg">
          <span className="flex min-w-0 items-center gap-2">
            <Paperclip size={16} className="shrink-0 text-fg-muted" />
            <span className="truncate">{file.name}</span>
            <span className="shrink-0 text-xs text-fg-muted">
              {formatBytes(file.size, t.bytesUnit)}
            </span>
          </span>
          <button
            type="button"
            onClick={handleRemove}
            aria-label={`${t.removeFile} ${file.name}`}
            className="shrink-0 text-fg-muted hover:text-fg"
          >
            <X size={14} weight="bold" />
          </button>
        </div>
      ) : (
        <input
          ref={inputRef}
          id={id}
          type="file"
          accept={accept}
          onChange={handleFileChange}
          className="rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm text-fg-muted file:mr-3 file:rounded-full file:border-0 file:bg-gold-soft file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-fg hover:file:brightness-95"
        />
      )}
      <p className="text-xs text-fg-muted">{hint}</p>
    </div>
  );
}

export function ContactSection() {
  const { selectedIds, toggleService } = useSelection();
  const { locale } = useLanguage();
  const t = content[locale].contact;
  const services = getServicesByLocale(locale);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState(""); // honeypot
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const [sitePresentationFile, setSitePresentationFile] = useState<File | null>(null);
  const [brandingFile, setBrandingFile] = useState<File | null>(null);
  const [contentSamplesFile, setContentSamplesFile] = useState<File | null>(null);
  const [auditUrl, setAuditUrl] = useState("");
  const [socialWebsite, setSocialWebsite] = useState("");
  const [socialInstagram, setSocialInstagram] = useState("");
  const [socialFacebook, setSocialFacebook] = useState("");
  const [socialLinkedin, setSocialLinkedin] = useState("");
  const [socialOther, setSocialOther] = useState("");

  const showSiteUpload = selectedIds.includes("site-internet");
  const showSocialLinks = selectedIds.includes("gestion-comm");
  const showBrandingUpload = selectedIds.includes("branding");
  const showContentUpload = selectedIds.includes("contenus");
  const showAuditUrl = selectedIds.includes("audit");

  function handleFileError(message: string) {
    setStatus("error");
    setErrorMessage(message);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setStatus("error");
      setErrorMessage(t.missingFields);
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const body = new FormData();
      body.set("name", name);
      body.set("email", email);
      body.set("phone", phone);
      body.set("message", message);
      body.set("company", company);
      body.set("locale", locale);
      selectedIds.forEach((id) => body.append("serviceIds", id));
      if (showAuditUrl && auditUrl.trim()) body.set("auditUrl", auditUrl);
      if (showSocialLinks) {
        if (socialWebsite.trim()) body.set("socialWebsite", socialWebsite);
        if (socialInstagram.trim()) body.set("socialInstagram", socialInstagram);
        if (socialFacebook.trim()) body.set("socialFacebook", socialFacebook);
        if (socialLinkedin.trim()) body.set("socialLinkedin", socialLinkedin);
        if (socialOther.trim()) body.set("socialOther", socialOther);
      }
      if (showSiteUpload && sitePresentationFile) {
        body.set("sitePresentationFile", sitePresentationFile);
      }
      if (showBrandingUpload && brandingFile) {
        body.set("brandingFile", brandingFile);
      }
      if (showContentUpload && contentSamplesFile) {
        body.set("contentSamplesFile", contentSamplesFile);
      }

      const res = await fetch("/api/contact", {
        method: "POST",
        body,
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        setStatus("error");
        setErrorMessage(data?.error ?? t.genericError);
        return;
      }

      setStatus("sent");
      trackPixelEvent("Lead", {
        content_name: "Formulaire de contact",
        content_category: selectedIds.join(", ") || "aucun service sélectionné",
      });
    } catch {
      setStatus("error");
      setErrorMessage(t.networkError);
    }
  }

  return (
    <section id="contact" className="bg-bg py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-navy dark:text-gold">
          {t.eyebrow}
        </p>
        <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold tracking-[-0.02em] text-fg sm:text-4xl">
          {t.title}
        </h2>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.75fr] lg:gap-12">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-border bg-surface p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-sm font-medium text-fg">
                  {t.nameLabel}
                </label>
                <input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  type="text"
                  autoComplete="name"
                  className="rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-muted/70 focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/30 dark:focus:border-gold dark:focus:ring-gold/30"
                  placeholder={t.namePlaceholder}
                />
                {status === "error" && !name.trim() && (
                  <p className="text-xs text-rose-600 dark:text-rose-400">
                    {t.required}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-sm font-medium text-fg">
                  {t.emailLabel}
                </label>
                <input
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  autoComplete="email"
                  className="rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-muted/70 focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/30 dark:focus:border-gold dark:focus:ring-gold/30"
                  placeholder={t.emailPlaceholder}
                />
                {status === "error" && !email.trim() && (
                  <p className="text-xs text-rose-600 dark:text-rose-400">
                    {t.required}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label htmlFor="phone" className="text-sm font-medium text-fg">
                  {t.phoneLabel} <span className="text-fg-muted">{t.optional}</span>
                </label>
                <input
                  id="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  type="tel"
                  autoComplete="tel"
                  className="rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-muted/70 focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/30 dark:focus:border-gold dark:focus:ring-gold/30"
                  placeholder={t.phonePlaceholder}
                />
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label htmlFor="message" className="text-sm font-medium text-fg">
                  {t.messageLabel} <span className="text-fg-muted">{t.optional}</span>
                </label>
                <textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  className="resize-none rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-muted/70 focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/30 dark:focus:border-gold dark:focus:ring-gold/30"
                  placeholder={t.messagePlaceholder}
                />
              </div>
            </div>

            <div className="mt-6">
              <p className="text-sm font-medium text-fg">
                {t.servicesLabel}
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {services.map((s) => (
                  <label
                    key={s.id}
                    className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-border px-3 py-2.5 text-sm text-fg-muted has-[:checked]:border-navy has-[:checked]:text-fg dark:has-[:checked]:border-gold"
                  >
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(s.id)}
                      onChange={() => toggleService(s.id)}
                      className="mt-0.5 accent-navy dark:accent-gold"
                    />
                    {s.name}
                  </label>
                ))}
              </div>
            </div>

            {(showSiteUpload ||
              showSocialLinks ||
              showBrandingUpload ||
              showContentUpload ||
              showAuditUrl) && (
              <div className="mt-6 grid gap-5 rounded-xl border border-border bg-bg/50 p-4 sm:grid-cols-2 sm:p-5">
                {showSiteUpload && (
                  <div className="sm:col-span-2">
                    <FileField
                      id="sitePresentationFile"
                      label={t.sitePresentationLabel}
                      hint={t.sitePresentationHint}
                      accept="application/pdf"
                      allowedTypes={PDF_TYPES}
                      file={sitePresentationFile}
                      onChange={setSitePresentationFile}
                      onError={handleFileError}
                      t={t}
                    />
                  </div>
                )}

                {showAuditUrl && (
                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <label htmlFor="auditUrl" className="text-sm font-medium text-fg">
                      {t.auditUrlLabel} <span className="text-fg-muted">{t.optional}</span>
                    </label>
                    <input
                      id="auditUrl"
                      value={auditUrl}
                      onChange={(e) => setAuditUrl(e.target.value)}
                      type="url"
                      className="rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-muted/70 focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/30 dark:focus:border-gold dark:focus:ring-gold/30"
                      placeholder={t.auditUrlPlaceholder}
                    />
                  </div>
                )}

                {showBrandingUpload && (
                  <div className="sm:col-span-2">
                    <FileField
                      id="brandingFile"
                      label={t.brandingLabel}
                      hint={t.brandingHint}
                      accept="application/pdf,image/png,image/jpeg,image/webp,.doc,.docx,.zip"
                      allowedTypes={DOCUMENT_TYPES}
                      file={brandingFile}
                      onChange={setBrandingFile}
                      onError={handleFileError}
                      t={t}
                    />
                  </div>
                )}

                {showContentUpload && (
                  <div className="sm:col-span-2">
                    <FileField
                      id="contentSamplesFile"
                      label={t.contentSamplesLabel}
                      hint={t.contentSamplesHint}
                      accept="application/pdf,image/png,image/jpeg,image/webp,.doc,.docx,.zip"
                      allowedTypes={DOCUMENT_TYPES}
                      file={contentSamplesFile}
                      onChange={setContentSamplesFile}
                      onError={handleFileError}
                      t={t}
                    />
                  </div>
                )}

                {showSocialLinks && (
                  <>
                    <p className="text-sm font-medium text-fg sm:col-span-2">
                      {t.socialTitle} <span className="text-fg-muted">{t.optional}</span>
                    </p>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="socialWebsite" className="text-xs font-medium text-fg-muted">
                        {t.socialWebsiteLabel}
                      </label>
                      <input
                        id="socialWebsite"
                        value={socialWebsite}
                        onChange={(e) => setSocialWebsite(e.target.value)}
                        type="url"
                        className="rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-muted/70 focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/30 dark:focus:border-gold dark:focus:ring-gold/30"
                        placeholder={t.socialWebsitePlaceholder}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="socialInstagram" className="text-xs font-medium text-fg-muted">
                        {t.socialInstagramLabel}
                      </label>
                      <input
                        id="socialInstagram"
                        value={socialInstagram}
                        onChange={(e) => setSocialInstagram(e.target.value)}
                        type="text"
                        className="rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-muted/70 focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/30 dark:focus:border-gold dark:focus:ring-gold/30"
                        placeholder={t.socialInstagramPlaceholder}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="socialFacebook" className="text-xs font-medium text-fg-muted">
                        {t.socialFacebookLabel}
                      </label>
                      <input
                        id="socialFacebook"
                        value={socialFacebook}
                        onChange={(e) => setSocialFacebook(e.target.value)}
                        type="text"
                        className="rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-muted/70 focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/30 dark:focus:border-gold dark:focus:ring-gold/30"
                        placeholder={t.socialFacebookPlaceholder}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="socialLinkedin" className="text-xs font-medium text-fg-muted">
                        {t.socialLinkedinLabel}
                      </label>
                      <input
                        id="socialLinkedin"
                        value={socialLinkedin}
                        onChange={(e) => setSocialLinkedin(e.target.value)}
                        type="text"
                        className="rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-muted/70 focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/30 dark:focus:border-gold dark:focus:ring-gold/30"
                        placeholder={t.socialLinkedinPlaceholder}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5 sm:col-span-2">
                      <label htmlFor="socialOther" className="text-xs font-medium text-fg-muted">
                        {t.socialOtherLabel}
                      </label>
                      <input
                        id="socialOther"
                        value={socialOther}
                        onChange={(e) => setSocialOther(e.target.value)}
                        type="text"
                        className="rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-muted/70 focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/30 dark:focus:border-gold dark:focus:ring-gold/30"
                        placeholder={t.socialOtherPlaceholder}
                      />
                    </div>
                  </>
                )}
              </div>
            )}

            <input
              type="text"
              name="company"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute left-[-9999px] h-0 w-0 opacity-0"
            />

            <button
              type="submit"
              disabled={status === "submitting"}
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-medium text-navy-deep transition-transform duration-200 hover:brightness-95 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
            >
              {status === "submitting" && (
                <CircleNotch size={16} weight="bold" className="animate-spin" />
              )}
              {status === "submitting" ? t.submitting : t.submit}
            </button>

            {status === "sent" && (
              <p className="mt-4 text-sm text-fg-muted">
                {t.sentMessage}
              </p>
            )}
            {status === "error" && (
              <p className="mt-4 text-sm text-rose-600 dark:text-rose-400">
                {errorMessage}
              </p>
            )}
          </form>

          <div className="flex flex-col gap-6">
            <div className="rounded-2xl border border-border bg-surface p-6">
              <p className="text-sm font-medium text-fg">{t.selectionTitle}</p>
              {selectedIds.length === 0 ? (
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                  {t.noSelection}{" "}
                  <a href="#services" className="text-navy underline underline-offset-2 dark:text-gold">{t.noSelectionLink}</a> {t.noSelectionEnd}
                </p>
              ) : (
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedIds.map((id) => {
                    const s = getServiceByIdLocalized(id, locale);
                    if (!s) return null;
                    return (
                      <span
                        key={id}
                        className="inline-flex items-center gap-1.5 rounded-full bg-gold-soft px-3 py-1.5 text-xs font-medium text-fg"
                      >
                        {s.name}
                        <button
                          type="button"
                          onClick={() => toggleService(id)}
                          aria-label={`${t.removeService} ${s.name}`}
                          className="text-fg-muted hover:text-fg"
                        >
                          <X size={12} weight="bold" />
                        </button>
                      </span>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="rounded-2xl bg-navy-deep p-6 text-white">
              <p className="text-sm font-medium">{t.reachDirectly}</p>
              <div className="mt-4 flex flex-col gap-3 text-sm text-white/80">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="flex items-center gap-2.5 hover:text-white"
                >
                  <EnvelopeSimple size={18} />
                  {CONTACT_EMAIL}
                </a>
                <a
                  href={whatsappLink(content[locale].whatsapp.prefillMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-white"
                >
                  <WhatsappLogo size={18} weight="fill" />
                  {WHATSAPP_DISPLAY}
                </a>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-white/60">
                {t.personalReply}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
