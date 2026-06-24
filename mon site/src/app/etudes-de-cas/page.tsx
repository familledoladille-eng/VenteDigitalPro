"use client";

import {
  Award, TrendingUp, Tv, Calendar, AlertTriangle, ArrowRight
} from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Footer } from "@/components/Footer";
import { caseStudies } from "@/data/course";
import { SectionVisual } from "@/components/HeroVisual";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const iconMap: Record<string, React.ComponentType<any>> = {
  Award, TrendingUp, Tv, Calendar, AlertTriangle,
};

const detailedCases = [
  {
    name: "Marie Dupont",
    business: "Coaching fitness en ligne",
    before: "0€/mois",
    after: "8 500€/mois",
    timeline: "6 mois",
    strategy: "Contenu Instagram + Tunnel de vente Systeme.io",
    keyLessons: ["Cohérence de publication (1 post/jour)", "Lead magnet gratuit (programme 7 jours)", "Séquence email de vente en 5 emails"],
  },
  {
    name: "Karim Benali",
    business: "Formation développement web",
    before: "2 000€/mois (freelance)",
    after: "15 000€/mois",
    timeline: "8 mois",
    strategy: "YouTube + Email Marketing + Lancement orchestré",
    keyLessons: ["1 vidéo YouTube longue par semaine", "Newsletter avec du contenu premium", "Lancement en 3 phases (teasing, ouverture, clôture)"],
  },
  {
    name: "Sophie Martin",
    business: "E-commerce bijoux artisanaux",
    before: "500€/mois",
    after: "12 000€/mois",
    timeline: "10 mois",
    strategy: "TikTok + Facebook Ads + Retargeting",
    keyLessons: ["Vidéos behind-the-scenes sur TikTok", "Retargeting Facebook sur les visiteurs du site", "Upsell systématique sur chaque commande"],
  },
];

export default function EtudesDeCasPage() {
  return (
    <div className="pt-20">
      <section className="py-16 relative">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection animation="slide-left">
              <h1 className="font-[family-name:var(--font-family-heading)] text-4xl sm:text-5xl font-bold mb-4">
                Études de <span className="gradient-text">cas</span>
              </h1>
              <p className="text-text-secondary text-lg">
                Des histoires réelles d&apos;entrepreneurs qui ont appliqué ces stratégies et obtenu des résultats concrets.
              </p>
            </AnimatedSection>
            <AnimatedSection animation="slide-right" delay={200}>
              <SectionVisual
                title="Cas réels"
                subtitle="Inspirez-vous"
                items={[
                  { label: "Études", value: "5" },
                  { label: "CA analysé", value: "1M€+" },
                  { label: "Secteurs", value: "8" },
                  { label: "ROI moy.", value: "420%" },
                ]}
              />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {caseStudies.map((cs, i) => {
              const IconComp = iconMap[cs.icon] || Award;
              return (
                <AnimatedSection key={cs.id} delay={i * 80}>
                  <div className="glass-card p-6 h-full group cursor-pointer">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-blue/10 to-neon-purple/10 flex items-center justify-center mb-4">
                      <IconComp size={24} className="text-neon-blue" />
                    </div>
                    <h3 className="font-[family-name:var(--font-family-heading)] font-semibold mb-2 group-hover:text-neon-blue transition-colors">
                      {cs.title}
                    </h3>
                    <p className="text-text-secondary text-sm leading-relaxed mb-4">{cs.description}</p>
                    <span className="text-neon-blue text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                      Lire l&apos;étude <ArrowRight size={14} />
                    </span>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>

          {/* Detailed Cases */}
          <AnimatedSection className="mb-8">
            <h2 className="font-[family-name:var(--font-family-heading)] text-2xl font-bold">🔍 Cas détaillés</h2>
          </AnimatedSection>

          <div className="space-y-6">
            {detailedCases.map((c, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <div className="glass-card p-6">
                  <div className="grid md:grid-cols-[1fr_auto] gap-6">
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 flex items-center justify-center text-sm font-bold gradient-text">
                          {c.name.charAt(0)}
                        </div>
                        <div>
                          <h3 className="font-[family-name:var(--font-family-heading)] font-semibold">{c.name}</h3>
                          <p className="text-text-secondary text-sm">{c.business}</p>
                        </div>
                      </div>

                      <p className="text-text-secondary text-sm mb-3">
                        <strong className="text-white">Stratégie :</strong> {c.strategy}
                      </p>

                      <div className="mb-3">
                        <p className="text-text-secondary text-sm font-medium mb-1">Leçons clés :</p>
                        <ul className="space-y-1">
                          {c.keyLessons.map((lesson, j) => (
                            <li key={j} className="flex items-start gap-2 text-sm text-text-secondary">
                              <span className="text-neon-blue mt-1">•</span>
                              {lesson}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="flex md:flex-col gap-4 items-center justify-center text-center">
                      <div className="glass-card p-3 min-w-[100px]">
                        <div className="text-xs text-text-secondary mb-1">Avant</div>
                        <div className="text-lg font-bold text-red-400">{c.before}</div>
                      </div>
                      <div className="text-neon-blue">
                        <ArrowRight size={20} className="md:rotate-90" />
                      </div>
                      <div className="glass-card p-3 min-w-[100px]">
                        <div className="text-xs text-text-secondary mb-1">Après</div>
                        <div className="text-lg font-bold text-green-400">{c.after}</div>
                      </div>
                      <div className="text-xs text-text-secondary">en {c.timeline}</div>
                    </div>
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
