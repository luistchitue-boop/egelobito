import type { Metadata } from "next";
import { SiteHeader } from "./components/site-header";
import { SiteFooter } from "./components/site-footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Complexo Escolar Privado Gustave Eiffel",
  description: "Uma escola para aprender, crescer e construir o futuro.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt">
      <body><SiteHeader />{children}<SiteFooter /></body>
    </html>
  );
}