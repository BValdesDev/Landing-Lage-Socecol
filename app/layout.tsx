import type { Metadata } from "next";
import { Source_Serif_4, Inter } from "next/font/google";
import { SITE } from "@/lib/content";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.name,
    template: `%s | ${SITE.shortName}`,
  },
  description: SITE.description,
  keywords: [
    "SOCECOL",
    "Sociedad de Ecología de Chile",
    "ecología",
    "biodiversidad",
    "conservación",
    "ciencia ambiental",
    "reuniones anuales",
  ],
  authors: [{ name: "Sociedad de Ecología de Chile" }],
  creator: "Sociedad de Ecología de Chile",
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.name,
    description: SITE.description,
    images: [
      {
        url: SITE.logoPath,
        width: 800,
        height: 346,
        alt: "Logo SOCECOL - Sociedad de Ecología de Chile",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.name,
    description: SITE.description,
    images: [SITE.logoPath],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: SITE.url,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${inter.variable} ${sourceSerif.variable} min-h-screen bg-socecol-cream font-sans antialiased text-socecol-bark`}
      >
        {children}
      </body>
    </html>
  );
}
