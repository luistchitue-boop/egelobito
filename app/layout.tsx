import type { Metadata } from "next";
import { SiteHeader } from "./components/site-header";
import { SiteFooter } from "./components/site-footer";
import { siteUrl } from "./site-url";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Complexo Escolar Privado Gustave Eiffel",
  description: "Complexo Escolar Privado Gustave Eiffel, no Lobito, Angola. Conheça a escola, a aprendizagem e as informações de admissão.",
  applicationName: "Complexo Escolar Privado Gustave Eiffel",
  robots: {
    index: true,
    follow: true,
  },
};

const schoolStructuredData = {
  "@context": "https://schema.org",
  "@type": "School",
  name: "Complexo Escolar Privado Gustave Eiffel",
  url: siteUrl,
  description: "Complexo Escolar Privado Gustave Eiffel, no Lobito, Angola.",
  telephone: "+244946751154",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua de Sá de Bandeira 23",
    addressLocality: "Lobito",
    addressCountry: "AO",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-AO">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schoolStructuredData).replace(/</g, "\\u003c") }}
        />
        <SiteHeader />{children}<SiteFooter />
      </body>
    </html>
  );
}