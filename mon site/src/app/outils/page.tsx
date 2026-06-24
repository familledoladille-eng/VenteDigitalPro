"use client";

import {
  Package, GitCompare, Cpu, Layers, FileText, ArrowRight, Star, ExternalLink
} from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Footer } from "@/components/Footer";
import { tools } from "@/data/course";
import { SectionVisual } from "@/components/HeroVisual";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const iconMap: Record<string, React.ComponentType<any>> = {
  Package, GitCompare, Cpu, Layers, FileText,
};

const recommendedTools = [
  { name: "Systeme.io", category: "Plateforme tout-en-un", price: "Gratuit → 97€/mois", rating: 4.8, desc: "Tunnels de vente, email marketing, formations en ligne." },
  { name: "Canva", category: "Design graphique", price: "Gratuit → 12€/mois", rating: 4.9, desc: "Créez des visuels professionnels sans compétences design." },
  { name: "ChatGPT", category: "Intelligence artificielle", price: "Gratuit → 20$/mois", rating: 4.7, desc: "Rédaction de contenu, idéation, automatisation." },
  { name: "Stripe", category: "Paiement en ligne", price: "2.9% + 0.25€/transaction", rating: 4.8, desc: "Solution de paiement fiable et facile à intégrer." },
  { name: "Notion", category: "Organisation", price: "Gratuit → 10€/mois", rating: 4.7, desc: "Organisez vos projets, notes et bases de données." },
  { name: "Mailchimp", category: "Email marketing", price: "Gratuit → 13$/mois", rating: 4.5, desc: "Envoyez des newsletters et créez des automatisations email." },
];

export default function OutilsPage() {
  return (
    <div className="pt-20">
      <section className="py-16 relative">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection animation="slide-left">
              <h1 className="font-[family-name:var(--font-family-heading)] text-4xl sm:text-5xl font-bold mb-4">
                Boîte à <span className="gradient-text">outils</span>
              </h1>
              <p className="text-text-secondary text-lg">
                Tous les outils dont vous avez besoin pour construire, lancer et scaler votre business digital.
              </p>
            </AnimatedSection>
            <AnimatedSection animation="slide-right" delay={200}>
              <SectionVisual
                title="Outils & Stacks"
                subtitle="Sélection experte"
                items={[
                  { label: "Outils", value: "30+" },
                  { label: "Gratuits", value: "12" },
                  { label: "Catégories", value: "5" },
                  { label: "MAJ", value: "2024" },
                ]}
              />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-8">
            <h2 className="font-[family-name:var(--font-family-heading)] text-2xl font-bold">📂 Guides & Ressources</h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {tools.map((tool, i) => {
              const IconComp = iconMap[tool.icon] || Package;
              return (
                <AnimatedSection key={tool.id} delay={i * 80}>
                  <div className="glass-card p-6 h-full group cursor-pointer">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-blue/10 to-neon-purple/10 flex items-center justify-center mb-4">
                      <IconComp size={24} className="text-neon-blue" />
                    </div>
                    <h3 className="font-[family-name:var(--font-family-heading)] font-semibold mb-2 group-hover:text-neon-blue transition-colors">
                      {tool.title}
                    </h3>
                    <p className="text-text-secondary text-sm leading-relaxed mb-4">{tool.description}</p>
                    <span className="text-neon-blue text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                      Consulter <ArrowRight size={14} />
                    </span>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>

          {/* Recommended Tools */}
          <AnimatedSection className="mb-8">
            <h2 className="font-[family-name:var(--font-family-heading)] text-2xl font-bold">⭐ Outils recommandés</h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendedTools.map((tool, i) => (
              <AnimatedSection key={i} delay={i * 60}>
                <div className="glass-card p-6 h-full">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-neon-blue/10 text-neon-blue">{tool.category}</span>
                    <div className="flex items-center gap-1 text-yellow-400">
                      <Star size={12} fill="currentColor" />
                      <span className="text-xs">{tool.rating}</span>
                    </div>
                  </div>
                  <h3 className="font-[family-name:var(--font-family-heading)] font-semibold text-lg mb-1">{tool.name}</h3>
                  <p className="text-text-secondary text-sm mb-3">{tool.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-neon-purple font-medium">{tool.price}</span>
                    <span className="text-text-secondary hover:text-neon-blue cursor-pointer transition-colors">
                      <ExternalLink size={14} />
                    </span>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
