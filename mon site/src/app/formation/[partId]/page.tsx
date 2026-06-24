"use client";

import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BookOpen, Clock, ChevronRight, ArrowLeft, Play, CheckCircle2
} from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Footer } from "@/components/Footer";
import { getPart, getAllParts } from "@/data/course";
import { SectionVisual } from "@/components/HeroVisual";

export default function PartPage({ params }: { params: Promise<{ partId: string }> }) {
  const { partId } = use(params);
  const part = getPart(parseInt(partId));

  if (!part) return notFound();

  const allParts = getAllParts();

  return (
    <div className="pt-20">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center gap-2 text-sm text-text-secondary">
          <Link href="/formation" className="hover:text-white transition-colors">Formation</Link>
          <ChevronRight size={14} />
          <span className="text-white">{part.title}</span>
        </div>
      </div>

      {/* Hero */}
      <section className="py-8 relative">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection animation="slide-left">
              <Link href="/formation" className="inline-flex items-center gap-2 text-text-secondary hover:text-white text-sm mb-4 transition-colors">
                <ArrowLeft size={16} /> Retour aux modules
              </Link>

              <div className="flex items-center gap-3 mb-4">
                <div className="text-3xl font-bold gradient-text font-[family-name:var(--font-family-heading)]">
                  Module {String(part.id).padStart(2, "0")}
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: `${part.color}20`, color: part.color }}>
                  {part.difficulty}
                </span>
              </div>

              <h1 className="font-[family-name:var(--font-family-heading)] text-3xl sm:text-4xl font-bold mb-3">
                {part.emoji} {part.title}
              </h1>

              <p className="text-text-secondary text-lg mb-6">{part.description}</p>

              <div className="flex gap-6 text-sm text-text-secondary">
                <span className="flex items-center gap-1"><BookOpen size={14} className="text-neon-blue" /> 15 leçons</span>
                <span className="flex items-center gap-1"><Clock size={14} className="text-neon-purple" /> {part.estimatedTime}</span>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="slide-right" delay={200}>
              <SectionVisual
                title={part.title}
                subtitle={`Module ${String(part.id).padStart(2, "0")} • ${part.difficulty}`}
                items={[
                  { label: "Leçons", value: "15" },
                  { label: "Durée", value: part.estimatedTime },
                  { label: "Niveau", value: part.difficulty },
                  { label: "Quiz", value: "15" },
                ]}
              />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Lessons List */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-8">
            <h2 className="font-[family-name:var(--font-family-heading)] text-2xl font-bold">
              Leçons du module
            </h2>
            <div className="progress-bar h-2 mt-4">
              <div className="progress-fill" style={{ width: "0%" }} />
            </div>
            <p className="text-text-secondary text-sm mt-2">0/15 leçons complétées</p>
          </AnimatedSection>

          <div className="space-y-3">
            {part.lessons.map((lesson, i) => (
              <AnimatedSection key={lesson.id} delay={i * 40}>
                <Link
                  href={`/formation/${part.id}/${lesson.lessonNumber}`}
                  className="flex items-center gap-4 p-4 glass-card group"
                >
                  {/* Number */}
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-sm font-bold text-text-secondary group-hover:bg-gradient-to-br group-hover:from-neon-blue group-hover:to-neon-purple group-hover:text-white transition-all shrink-0">
                    {String(lesson.lessonNumber).padStart(2, "0")}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-sm sm:text-base group-hover:text-neon-blue transition-colors truncate">
                      {lesson.title}
                    </h3>
                    <p className="text-text-secondary text-xs sm:text-sm truncate">{lesson.subtitle}</p>
                  </div>

                  {/* Duration */}
                  <div className="hidden sm:flex items-center gap-2 text-text-secondary text-sm shrink-0">
                    <Play size={12} />
                    {lesson.duration}
                  </div>

                  {/* Status */}
                  <div className="shrink-0">
                    <CheckCircle2 size={20} className="text-white/10" />
                  </div>

                  <ChevronRight size={16} className="text-text-secondary group-hover:text-neon-blue transition-colors shrink-0" />
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Navigate between parts */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row gap-4 justify-between">
            {part.id > 1 && (
              <Link
                href={`/formation/${part.id - 1}`}
                className="glass-card p-4 flex items-center gap-3 group flex-1"
              >
                <ArrowLeft size={16} className="text-text-secondary group-hover:text-neon-blue" />
                <div>
                  <div className="text-xs text-text-secondary">Module précédent</div>
                  <div className="text-sm font-medium group-hover:text-neon-blue transition-colors">
                    {allParts[part.id - 2]?.title}
                  </div>
                </div>
              </Link>
            )}
            {part.id < 7 && (
              <Link
                href={`/formation/${part.id + 1}`}
                className="glass-card p-4 flex items-center justify-end gap-3 group flex-1 text-right"
              >
                <div>
                  <div className="text-xs text-text-secondary">Module suivant</div>
                  <div className="text-sm font-medium group-hover:text-neon-blue transition-colors">
                    {allParts[part.id]?.title}
                  </div>
                </div>
                <ChevronRight size={16} className="text-text-secondary group-hover:text-neon-blue" />
              </Link>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
