import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import { THEME_INIT_SCRIPT } from "@/components/ThemeContext";
import { FacebookPixel } from "@/components/FacebookPixel";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

/**
 * Domaine de production. Sert de valeur par défaut pour que les métadonnées de
 * partage (og:url, og:image) soient correctes même si `NEXT_PUBLIC_SITE_URL`
 * n'est pas définie sur l'hébergeur — sans quoi le site en ligne s'annonce
 * comme `localhost` et aucun aperçu ne s'affiche sur Facebook ou WhatsApp.
 */
const PRODUCTION_URL = "https://lean-market.com";

// `||` et non `??` : une variable définie mais vide doit retomber sur le défaut.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  (process.env.NODE_ENV === "development"
    ? "http://localhost:3000"
    : PRODUCTION_URL);
const title = "Lean Market | Agence de transformation numérique";
const description =
  "Lean Market accompagne entrepreneurs, dirigeants et organisations dans leur visibilité, leur communication et leur croissance : sites internet, communication, branding personnel et intégration de l'IA.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  icons: {
    icon: "/icon.png",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title,
    description,
    siteName: "Lean Market",
    url: siteUrl,
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${inter.variable} ${interTight.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-fg">
        {children}
        <FacebookPixel />
      </body>
    </html>
  );
}
