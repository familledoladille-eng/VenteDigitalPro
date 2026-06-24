import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "VenteDigitale.Pro — Formation Complète en Vente Digitale",
  description: "La formation gratuite et complète pour maîtriser la vente digitale. 7 modules, 105 leçons, 100% gratuit.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body className="antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
