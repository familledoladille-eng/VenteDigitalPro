"use client";

import Link from "next/link";
import {
  BookOpen, PenTool, Users, TrendingUp, Megaphone, Mail, Rocket,
  Clock, ChevronRight, ArrowRight
} from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Footer } from "@/components/Footer";
import { getAllParts } from "@/data/course";
import { SectionVisual } from "@/components/HeroVisual";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const iconMap: Record<string, React.ComponentType<any>> = {
  BookOpen, PenTool, Users, TrendingUp, Megaphone, Mail, Rocket,
};

export default function FormationPage() {
  const parts = getAllParts();

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-16 relative">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection animation="slide-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-blue/10 text-neon-blue text-sm mb-4">
                <BookOpen size={14} /> Formation complète
              </div>
              <h1 className="font-[family-name:var(--font-family-heading)] text-4xl sm:text-5xl font-bold mb-4">
                Votre parcours vers le <span className="gradient-text">succès digital</span>
              </h1>
              <p className="text-text-secondary text-lg mb-6">
                7 modules progressifs, 105 leçons pratiques, des quiz interactifs et des conseils d&apos;experts.
                Tout ce dont vous avez besoin pour maîtriser la vente digitale.
              </p>
              <div className="flex gap-6 text-sm text-text-secondary">
                <span className="flex items-center gap-1"><BookOpen size={14} className="text-neon-blue" /> 105 leçons</span>
                <span className="flex items-center gap-1"><Clock size={14} className="text-neon-purple" /> ~77h de contenu</span>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="slide-right" delay={200}>
              <SectionVisual
                title="Formation complète"
                subtitle="Accès illimité"
                items={[
                  { label: "Leçons", value: "105" },
                  { label: "Heures", value: "~77h" },
                  { label: "Quiz", value: "105+" },
                  { label: "Prix", value: "0€" },
                ]}
              />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Modules List */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {parts.map((part, i) => {
              const IconComp = iconMap[part.icon] || BookOpen;
              return (
                <AnimatedSection key={part.id} delay={i * 80}>
                  <Link
                    href={`/formation/${part.id}`}
                    className="block glass-card p-6 group"
                  >
                    <div className="flex items-start gap-5">
                      {/* Number */}
                      <div className="hidden sm:flex w-14 h-14 rounded-2xl items-center justify-center shrink-0 text-2xl font-bold gradient-text font-[family-name:var(--font-family-heading)] bg-gradient-to-br from-neon-blue/5 to-neon-purple/5">
                        {String(part.id).padStart(2, "0")}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${part.color}15` }}>
                            <IconComp size={18} style={{ color: part.color }} />
                          </div>
                          <h3 className="font-[family-name:var(--font-family-heading)] font-semibold text-lg group-hover:text-neon-blue transition-colors">
                            {part.emoji} {part.title}
                          </h3>
                          <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: `${part.color}20`, color: part.color }}>
                            {part.difficulty}
                          </span>
                        </div>

                        <p className="text-text-secondary text-sm mb-4">{part.description}</p>

                        <div className="flex items-center justify-between flex-wrap gap-3">
                          <div className="flex gap-4 text-xs text-text-secondary">
                            <span className="flex items-center gap-1"><BookOpen size={12} /> 15 leçons</span>
                            <span className="flex items-center gap-1"><Clock size={12} /> {part.estimatedTime}</span>
                          </div>

                          <span className="text-neon-blue text-sm flex items-center gap-1 group-hover:gap-2 transition-all font-medium">
                            Commencer <ArrowRight size={14} />
                          </span>
                        </div>

                        <div className="progress-bar h-1.5 mt-3">
                          <div className="progress-fill" style={{ width: "0%" }} />
                        </div>
                      </div>
                    </div>
                  </Link>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
