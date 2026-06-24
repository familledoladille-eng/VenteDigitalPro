import Link from "next/link";
import { BookOpen, Mail, MessageCircle, Send, Globe } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-dark-secondary/50 border-t border-white/5 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center text-white font-bold text-sm">
                VD
              </div>
              <span className="font-[family-name:var(--font-family-heading)] font-bold text-lg">
                <span className="gradient-text">Vente</span>
                <span className="text-white">Digitale</span>
                <span className="text-neon-blue">.Pro</span>
              </span>
            </Link>
            <p className="text-text-secondary text-sm leading-relaxed">
              La formation complète et gratuite pour maîtriser la vente digitale et lancer votre business en ligne.
            </p>
            <div className="flex gap-3 mt-4">
              {[Globe, Send, MessageCircle, Mail].map((Icon, i) => (
                <button key={i} className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-text-secondary hover:text-neon-blue hover:bg-white/10 transition-all">
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>

          {/* Formation */}
          <div>
            <h4 className="font-[family-name:var(--font-family-heading)] font-semibold mb-4 text-white flex items-center gap-2">
              <BookOpen size={16} className="text-neon-blue" />
              Formation
            </h4>
            <ul className="space-y-2">
              {[
                { href: "/formation/1", label: "Fondamentaux" },
                { href: "/formation/2", label: "Copywriting" },
                { href: "/formation/3", label: "Réseaux sociaux" },
                { href: "/formation/4", label: "Tunnels de vente" },
                { href: "/formation/5", label: "Publicité" },
                { href: "/formation/6", label: "Email Marketing" },
                { href: "/formation/7", label: "Monétisation" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-text-secondary text-sm hover:text-neon-blue transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ressources */}
          <div>
            <h4 className="font-[family-name:var(--font-family-heading)] font-semibold mb-4 text-white">Ressources</h4>
            <ul className="space-y-2">
              {[
                { href: "/strategies", label: "Stratégies" },
                { href: "/outils", label: "Outils" },
                { href: "/etudes-de-cas", label: "Études de cas" },
                { href: "/communaute", label: "Communauté" },
                { href: "/ressources", label: "Templates" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-text-secondary text-sm hover:text-neon-blue transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Légal */}
          <div>
            <h4 className="font-[family-name:var(--font-family-heading)] font-semibold mb-4 text-white">Légal</h4>
            <ul className="space-y-2">
              {["Mentions légales", "Politique de confidentialité", "CGU", "Contact"].map((label) => (
                <li key={label}>
                  <span className="text-text-secondary text-sm hover:text-neon-blue transition-colors cursor-pointer">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 mt-12 pt-8 text-center">
          <p className="text-text-secondary text-sm">
            © 2024 VenteDigitale.Pro — Tous droits réservés. Fait avec 💙 pour les entrepreneurs.
          </p>
        </div>
      </div>
    </footer>
  );
}
