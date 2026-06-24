"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  BookOpen, Trophy, Clock, Target, Flame, Star,
  Award, Bookmark, ChevronRight, Sparkles
} from "lucide-react";
import { AnimatedSection, AnimatedCounter } from "@/components/AnimatedSection";
import { Footer } from "@/components/Footer";
import { getAllParts } from "@/data/course";

interface ProgressData {
  completed: boolean;
  bookmarked: boolean;
  notes: string;
}

const badges = [
  { name: "Premier Pas", desc: "Compléter votre première leçon", emoji: "👣", unlocked: false },
  { name: "Étudiant Assidu", desc: "Compléter 10 leçons", emoji: "📚", unlocked: false },
  { name: "Expert Module 1", desc: "Compléter le Module 1", emoji: "🏆", unlocked: false },
  { name: "Quiz Master", desc: "Obtenir 100% à un quiz", emoji: "🧠", unlocked: false },
  { name: "Bookworm", desc: "Sauvegarder 5 leçons", emoji: "🔖", unlocked: false },
  { name: "Note Taker", desc: "Prendre des notes sur 3 leçons", emoji: "📝", unlocked: false },
  { name: "Halfway There", desc: "Compléter 50% de la formation", emoji: "⭐", unlocked: false },
  { name: "Digital Master", desc: "Compléter toute la formation", emoji: "👑", unlocked: false },
];

export default function ParcoursPage() {
  const parts = getAllParts();
  const [progress, setProgress] = useState<Record<string, ProgressData>>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const data: Record<string, ProgressData> = {};
    for (let p = 1; p <= 7; p++) {
      for (let l = 1; l <= 15; l++) {
        const key = `lesson-${p}-${l}`;
        try {
          const saved = localStorage.getItem(key);
          if (saved) {
            data[key] = JSON.parse(saved);
          }
        } catch { /* ignore */ }
      }
    }
    setProgress(data);
    setLoaded(true);
  }, []);

  const totalCompleted = Object.values(progress).filter(p => p.completed).length;
  const totalBookmarked = Object.values(progress).filter(p => p.bookmarked).length;
  const totalWithNotes = Object.values(progress).filter(p => p.notes && p.notes.length > 0).length;
  const overallProgress = Math.round((totalCompleted / 105) * 100);

  const getPartProgress = (partId: number) => {
    let completed = 0;
    for (let l = 1; l <= 15; l++) {
      const key = `lesson-${partId}-${l}`;
      if (progress[key]?.completed) completed++;
    }
    return completed;
  };

  // Calculate badges
  const earnedBadges = badges.map(badge => ({
    ...badge,
    unlocked:
      badge.name === "Premier Pas" ? totalCompleted >= 1 :
      badge.name === "Étudiant Assidu" ? totalCompleted >= 10 :
      badge.name === "Expert Module 1" ? getPartProgress(1) === 15 :
      badge.name === "Bookworm" ? totalBookmarked >= 5 :
      badge.name === "Note Taker" ? totalWithNotes >= 3 :
      badge.name === "Halfway There" ? totalCompleted >= 53 :
      badge.name === "Digital Master" ? totalCompleted >= 105 :
      false,
  }));

  const unlockedCount = earnedBadges.filter(b => b.unlocked).length;

  return (
    <div className="pt-20">
      <section className="py-16 relative">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="font-[family-name:var(--font-family-heading)] text-4xl sm:text-5xl font-bold mb-4">
              Mon <span className="gradient-text">Parcours</span>
            </h1>
            <p className="text-text-secondary text-lg">
              Suivez votre progression, débloquez des badges et devenez un expert de la vente digitale.
            </p>
          </AnimatedSection>

          {/* Global Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
            {[
              { icon: BookOpen, value: totalCompleted, label: "Leçons complétées", suffix: "/105" },
              { icon: Target, value: overallProgress, label: "Progression", suffix: "%" },
              { icon: Trophy, value: unlockedCount, label: "Badges", suffix: `/${badges.length}` },
              { icon: Bookmark, value: totalBookmarked, label: "Favoris", suffix: "" },
            ].map((stat, i) => (
              <AnimatedSection key={i} delay={i * 80}>
                <div className="glass-card p-5 text-center">
                  <stat.icon size={24} className="text-neon-blue mx-auto mb-3" />
                  <div className="text-2xl font-bold gradient-text font-[family-name:var(--font-family-heading)]">
                    {loaded ? `${stat.value}${stat.suffix}` : "..."}
                  </div>
                  <div className="text-xs text-text-secondary mt-1">{stat.label}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Overall Progress Bar */}
          <AnimatedSection className="mb-12">
            <div className="glass-card p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-[family-name:var(--font-family-heading)] font-semibold flex items-center gap-2">
                  <Flame size={18} className="text-neon-blue" /> Progression globale
                </h3>
                <span className="text-sm text-text-secondary">{totalCompleted}/105 leçons</span>
              </div>
              <div className="progress-bar h-4">
                <div className="progress-fill" style={{ width: loaded ? `${overallProgress}%` : "0%" }} />
              </div>
              <p className="text-text-secondary text-sm mt-2">
                {overallProgress === 0
                  ? "Commencez votre première leçon pour lancer votre parcours !"
                  : overallProgress < 25
                  ? "Bon début ! Continuez sur votre lancée. 💪"
                  : overallProgress < 50
                  ? "Vous progressez bien ! Gardez le rythme. 🔥"
                  : overallProgress < 75
                  ? "Plus de la moitié ! Vous êtes sur la bonne voie. ⭐"
                  : overallProgress < 100
                  ? "Presque terminé ! La ligne d'arrivée est en vue. 🏆"
                  : "Félicitations ! Vous êtes un expert de la vente digitale ! 👑"}
              </p>
            </div>
          </AnimatedSection>

          {/* Modules Progress */}
          <AnimatedSection className="mb-8">
            <h2 className="font-[family-name:var(--font-family-heading)] text-2xl font-bold mb-6 flex items-center gap-2">
              <BookOpen size={24} className="text-neon-blue" /> Modules
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
            {parts.map((part, i) => {
              const partCompleted = getPartProgress(part.id);
              const partPercent = Math.round((partCompleted / 15) * 100);

              return (
                <AnimatedSection key={part.id} delay={i * 60}>
                  <Link href={`/formation/${part.id}`} className="block glass-card p-5 group">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-[family-name:var(--font-family-heading)] font-semibold text-sm group-hover:text-neon-blue transition-colors">
                        {part.emoji} {part.title}
                      </h3>
                      <span className="text-xs text-text-secondary">{partCompleted}/15</span>
                    </div>
                    <div className="progress-bar h-2 mb-2">
                      <div className="progress-fill" style={{ width: loaded ? `${partPercent}%` : "0%" }} />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-text-secondary">{partPercent}% complété</span>
                      <ChevronRight size={14} className="text-text-secondary group-hover:text-neon-blue transition-colors" />
                    </div>
                  </Link>
                </AnimatedSection>
              );
            })}
          </div>

          {/* Badges */}
          <AnimatedSection className="mb-8">
            <h2 className="font-[family-name:var(--font-family-heading)] text-2xl font-bold mb-6 flex items-center gap-2">
              <Award size={24} className="text-neon-blue" /> Badges & Achievements
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
            {earnedBadges.map((badge, i) => (
              <AnimatedSection key={i} delay={i * 50}>
                <div className={`glass-card p-4 text-center ${badge.unlocked ? "gradient-border" : "opacity-50"}`}>
                  <div className={`text-3xl mb-2 ${badge.unlocked ? "" : "grayscale"}`}>{badge.emoji}</div>
                  <h4 className="font-[family-name:var(--font-family-heading)] font-semibold text-sm mb-1">{badge.name}</h4>
                  <p className="text-text-secondary text-xs">{badge.desc}</p>
                  {badge.unlocked && (
                    <div className="mt-2 text-xs text-green-400 flex items-center justify-center gap-1">
                      <Sparkles size={10} /> Débloqué !
                    </div>
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Next Steps */}
          <AnimatedSection>
            <div className="glass-card p-8 text-center gradient-border">
              <Star size={32} className="text-neon-blue mx-auto mb-4" />
              <h3 className="font-[family-name:var(--font-family-heading)] text-xl font-bold mb-2">
                Prochaine étape recommandée
              </h3>
              <p className="text-text-secondary mb-6">
                {totalCompleted === 0
                  ? "Commencez par le Module 1 — Les fondamentaux de la vente digitale"
                  : "Continuez votre parcours là où vous vous êtes arrêté"}
              </p>
              <Link href="/formation/1/1" className="btn-primary inline-flex">
                {totalCompleted === 0 ? "Commencer la formation" : "Continuer"}
                <ChevronRight size={16} />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  );
}
