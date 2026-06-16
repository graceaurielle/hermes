import type { Metadata } from "next";
import { Istok_Web, Niramit } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import Toaster from "@/components/ui/toaster";

const istok = Istok_Web({
  variable: "--font-istok",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const niramit = Niramit({
  variable: "--font-niramit",
  subsets: ["latin"],
  weight: ["700"],
});

export const metadata: Metadata = {
  title: "Hermès — Espace Call Center",
  description: "Console d'accueil du centre d'appels Hermès.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${istok.variable} ${niramit.variable}`}>
      <body>
        <Providers>
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
