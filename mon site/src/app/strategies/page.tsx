"use client";

import {
  Heart, RotateCcw, Gift, Zap, Globe, Anchor, RefreshCw, Clock, Eye, RotateCw, ArrowRight,
  Lightbulb
} from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Footer } from "@/components/Footer";
import { strategies } from "@/data/course";
import { SectionVisual } from "@/components/HeroVisual";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const iconMap: Record<string, React.ComponentType<any>> = {
  Heart, RotateCcw, Gift, Zap, Globe, Anchor, RefreshCw, Clock, Eye, RotateCw,
};

export default function StrategiesPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-16 relative">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection animation="slide-left">
              <h1 className="font-[family-name:var(--font-family-heading)] text-4xl sm:text-5xl font-bold mb-4">
                Stratégies <span className="gradient-text">éprouvées</span>
              </h1>
              <p className="text-text-secondary text-lg">
                10 stratégies de croissance testées et validées par les meilleurs entrepreneurs digitaux. Appliquez-les à votre business dès aujourd&apos;hui.
              </p>
            </AnimatedSection>
            <AnimatedSection animation="slide-right" delay={200}>
              <SectionVisual
                title="10 stratégies"
                subtitle="Croissance prouvée"
                items={[
                  { label: "Taux réussite", value: "87%" },
                  { label: "ROI moyen", value: "340%" },
                  { label: "Temps", value: "30j" },
                  { label: "Difficulté", value: "Moyen" },
                ]}
              />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Strategies Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {strategies.map((strategy, i) => {
              const IconComp = iconMap[strategy.icon] || Zap;
              return (
                <AnimatedSection key={strategy.id} delay={i * 80}>
                  <div className="glass-card p-6 h-full group cursor-pointer">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-blue/10 to-neon-purple/10 flex items-center justify-center shrink-0">
                        <IconComp size={24} className="text-neon-blue" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-bold gradient-text font-[family-name:var(--font-family-heading)]">
                            #{String(strategy.id).padStart(2, "0")}
                          </span>
                        </div>
                        <h3 className="font-[family-name:var(--font-family-heading)] font-semibold text-lg mb-2 group-hover:text-neon-blue transition-colors">
                          {strategy.title}
                        </h3>
                        <p className="text-text-secondary text-sm leading-relaxed">{strategy.description}</p>
                        <div className="mt-4 flex items-center gap-1 text-neon-blue text-sm font-medium group-hover:gap-2 transition-all">
                          Explorer <ArrowRight size={14} />
                        </div>
                      </div>
                    </div>
                  </div>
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
