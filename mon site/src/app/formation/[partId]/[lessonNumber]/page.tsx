"use client";

import { use, useState, useEffect } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ChevronRight, ArrowLeft, ArrowRight, Lightbulb, AlertTriangle,
  Bookmark, BookmarkCheck, StickyNote, CheckCircle2, Clock, BookOpen
} from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { LessonQuiz } from "@/components/LessonQuiz";
import { Footer } from "@/components/Footer";
import { getPart, getLesson } from "@/data/course";
import { LessonHeroVisual } from "@/components/HeroVisual";

function parseContent(content: string) {
  const lines = content.split("\n");
  const elements: { type: string; text: string }[] = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    if (trimmed.startsWith("## ")) {
      elements.push({ type: "h2", text: trimmed.slice(3) });
    } else if (trimmed.startsWith("**") && trimmed.endsWith("**")) {
      elements.push({ type: "bold", text: trimmed.slice(2, -2) });
    } else if (trimmed.startsWith("- ")) {
      elements.push({ type: "li", text: trimmed.slice(2) });
    } else {
      elements.push({ type: "p", text: trimmed });
    }
  }
  return elements;
}

function renderContent(content: string) {
  const elements = parseContent(content);
  return elements.map((el, i) => {
    switch (el.type) {
      case "h2":
        return <h2 key={i} className="font-[family-name:var(--font-family-heading)] text-xl sm:text-2xl font-bold mt-8 mb-4 gradient-text">{el.text}</h2>;
      case "bold":
        return <p key={i} className="text-white font-semibold mb-2">{el.text}</p>;
      case "li":
        return (
          <div key={i} className="flex items-start gap-2 mb-2 ml-4">
            <span className="text-neon-blue mt-1.5 shrink-0">•</span>
            <span className="text-slate-300 leading-relaxed" dangerouslySetInnerHTML={{ __html: formatInlineText(el.text) }} />
          </div>
        );
      default:
        return <p key={i} className="text-slate-300 leading-relaxed mb-3" dangerouslySetInnerHTML={{ __html: formatInlineText(el.text) }} />;
    }
  });
}

function formatInlineText(text: string): string {
  return text.replace(/\*\*(.+?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>');
}

export default function LessonPage({ params }: { params: Promise<{ partId: string; lessonNumber: string }> }) {
  const { partId, lessonNumber } = use(params);
  const pid = parseInt(partId);
  const ln = parseInt(lessonNumber);
  const part = getPart(pid);
  const lesson = getLesson(pid, ln);

  const [completed, setCompleted] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [notes, setNotes] = useState("");

  const storageKey = `lesson-${pid}-${ln}`;

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const data = JSON.parse(saved);
        setCompleted(data.completed || false);
        setBookmarked(data.bookmarked || false);
        setNotes(data.notes || "");
      }
    } catch { /* ignore */ }
  }, [storageKey]);

  const saveState = (updates: Record<string, unknown>) => {
    try {
      const saved = localStorage.getItem(storageKey);
      const data = saved ? JSON.parse(saved) : {};
      const newData = { ...data, ...updates };
      localStorage.setItem(storageKey, JSON.stringify(newData));
    } catch { /* ignore */ }
  };

  const toggleComplete = () => {
    const newVal = !completed;
    setCompleted(newVal);
    saveState({ completed: newVal });
  };

  const toggleBookmark = () => {
    const newVal = !bookmarked;
    setBookmarked(newVal);
    saveState({ bookmarked: newVal });
  };

  const saveNotes = (val: string) => {
    setNotes(val);
    saveState({ notes: val });
  };

  if (!part || !lesson) return notFound();

  const prevLesson = ln > 1 ? getLesson(pid, ln - 1) : null;
  const nextLesson = ln < 15 ? getLesson(pid, ln + 1) : null;
  const progress = Math.round((ln / 15) * 100);

  return (
    <div className="pt-20">
      {/* Breadcrumb */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center gap-2 text-sm text-text-secondary flex-wrap">
          <Link href="/formation" className="hover:text-white transition-colors">Formation</Link>
          <ChevronRight size={14} />
          <Link href={`/formation/${pid}`} className="hover:text-white transition-colors">{part.title}</Link>
          <ChevronRight size={14} />
          <span className="text-white">Leçon {ln}</span>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid lg:grid-cols-[1fr_280px] gap-8">
          {/* Main Content */}
          <div className="min-w-0">
            {/* Header */}
            <AnimatedSection>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-sm font-medium gradient-text font-[family-name:var(--font-family-heading)]">
                  Module {pid} • Leçon {String(ln).padStart(2, "0")}/15
                </span>
                <span className="text-xs text-text-secondary flex items-center gap-1">
                  <Clock size={12} /> {lesson.duration}
                </span>
              </div>

              <h1 className="font-[family-name:var(--font-family-heading)] text-2xl sm:text-3xl font-bold mb-2">
                {lesson.title}
              </h1>
              <p className="text-text-secondary text-lg mb-6">{lesson.subtitle}</p>

              {/* Progress */}
              <div className="flex items-center gap-3 mb-6">
                <div className="progress-bar h-2 flex-1">
                  <div className="progress-fill" style={{ width: `${progress}%` }} />
                </div>
                <span className="text-sm text-text-secondary">{progress}%</span>
              </div>
            </AnimatedSection>

            {/* Lesson snapshot */}
            <AnimatedSection delay={100} className="mb-8">
              <LessonHeroVisual partId={pid} lessonNumber={ln} />
            </AnimatedSection>

            {/* Actions Bar */}
            <AnimatedSection delay={150} className="mb-8">
              <div className="flex items-center gap-3 flex-wrap">
                <button
                  onClick={toggleComplete}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm transition-all ${
                    completed
                      ? "bg-green-500/10 text-green-400 border border-green-500/20"
                      : "bg-white/5 text-text-secondary border border-white/10 hover:border-green-500/30"
                  }`}
                >
                  <CheckCircle2 size={16} />
                  {completed ? "Complété ✓" : "Marquer comme terminé"}
                </button>

                <button
                  onClick={toggleBookmark}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm transition-all ${
                    bookmarked
                      ? "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
                      : "bg-white/5 text-text-secondary border border-white/10 hover:border-yellow-500/30"
                  }`}
                >
                  {bookmarked ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
                  {bookmarked ? "Sauvegardé" : "Sauvegarder"}
                </button>

                <button
                  onClick={() => setShowNotes(!showNotes)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm bg-white/5 text-text-secondary border border-white/10 hover:border-neon-blue/30 transition-all"
                >
                  <StickyNote size={16} />
                  Notes
                </button>
              </div>

              {/* Notes Section */}
              {showNotes && (
                <div className="mt-4 glass-card p-4">
                  <label className="text-sm font-medium text-text-secondary mb-2 block">Vos notes personnelles :</label>
                  <textarea
                    value={notes}
                    onChange={(e) => saveNotes(e.target.value)}
                    className="w-full h-32 bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-white placeholder-white/20 resize-none focus:outline-none focus:border-neon-blue/30"
                    placeholder="Prenez des notes sur cette leçon..."
                  />
                </div>
              )}
            </AnimatedSection>

            {/* Lesson Content */}
            <AnimatedSection delay={200}>
              <div className="lesson-content">
                {renderContent(lesson.content)}
              </div>
            </AnimatedSection>

            {/* Illustration */}
            <AnimatedSection delay={250} className="my-8">
              <div className="glass-card p-8 text-center">
                <div className="w-full h-48 rounded-xl bg-gradient-to-br from-neon-blue/5 to-neon-purple/5 flex items-center justify-center mb-4 grid-bg">
                  <div className="text-6xl animate-float">
                    {pid === 1 ? "💡" : pid === 2 ? "✍️" : pid === 3 ? "📱" : pid === 4 ? "🎯" : pid === 5 ? "📢" : pid === 6 ? "📧" : "🚀"}
                  </div>
                </div>
                <p className="text-text-secondary text-sm italic">Illustration conceptuelle — {lesson.title}</p>
              </div>
            </AnimatedSection>

            {/* Pro Tip */}
            <AnimatedSection delay={300} className="my-8">
              <div className="glass-card p-6 border-l-4 border-neon-blue">
                <div className="flex items-center gap-2 mb-3">
                  <Lightbulb size={20} className="text-neon-blue" />
                  <h3 className="font-[family-name:var(--font-family-heading)] font-semibold text-neon-blue">💡 Astuce Pro</h3>
                </div>
                <p className="text-slate-300 leading-relaxed text-sm">{lesson.proTip}</p>
              </div>
            </AnimatedSection>

            {/* Common Mistake */}
            <AnimatedSection delay={350} className="my-8">
              <div className="glass-card p-6 border-l-4 border-red-500">
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle size={20} className="text-red-400" />
                  <h3 className="font-[family-name:var(--font-family-heading)] font-semibold text-red-400">⚠️ Erreur à éviter</h3>
                </div>
                <p className="text-slate-300 leading-relaxed text-sm">{lesson.mistake}</p>
              </div>
            </AnimatedSection>

            {/* Stats visual */}
            <AnimatedSection delay={380} className="my-8">
              <div className="glass-card p-6">
                <h3 className="font-[family-name:var(--font-family-heading)] font-semibold mb-4">📊 Statistiques clés</h3>
                <div className="space-y-4">
                  {[
                    { label: "Taux d'adoption de cette stratégie", value: 72 },
                    { label: "Augmentation moyenne des revenus", value: 58 },
                    { label: "Satisfaction des apprenants", value: 94 },
                  ].map((stat, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-text-secondary">{stat.label}</span>
                        <span className="text-white font-medium">{stat.value}%</span>
                      </div>
                      <div className="progress-bar h-2">
                        <div className="progress-fill" style={{ width: `${stat.value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            {/* Quiz */}
            <AnimatedSection delay={400} className="my-8">
              <h3 className="font-[family-name:var(--font-family-heading)] text-xl font-bold mb-4 flex items-center gap-2">
                🧠 Testez vos connaissances
              </h3>
              <LessonQuiz questions={lesson.quiz} />
            </AnimatedSection>

            {/* Navigation */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between mt-12">
              {prevLesson ? (
                <Link
                  href={`/formation/${pid}/${ln - 1}`}
                  className="glass-card p-4 flex items-center gap-3 group flex-1"
                >
                  <ArrowLeft size={16} className="text-text-secondary group-hover:text-neon-blue shrink-0" />
                  <div>
                    <div className="text-xs text-text-secondary">Leçon précédente</div>
                    <div className="text-sm font-medium group-hover:text-neon-blue transition-colors">{prevLesson.title}</div>
                  </div>
                </Link>
              ) : (
                <Link
                  href={`/formation/${pid}`}
                  className="glass-card p-4 flex items-center gap-3 group flex-1"
                >
                  <ArrowLeft size={16} className="text-text-secondary group-hover:text-neon-blue shrink-0" />
                  <div>
                    <div className="text-xs text-text-secondary">Retour</div>
                    <div className="text-sm font-medium group-hover:text-neon-blue transition-colors">Sommaire du module</div>
                  </div>
                </Link>
              )}

              {nextLesson ? (
                <Link
                  href={`/formation/${pid}/${ln + 1}`}
                  className="glass-card p-4 flex items-center justify-end gap-3 group flex-1 text-right"
                >
                  <div>
                    <div className="text-xs text-text-secondary">Leçon suivante</div>
                    <div className="text-sm font-medium group-hover:text-neon-blue transition-colors">{nextLesson.title}</div>
                  </div>
                  <ArrowRight size={16} className="text-text-secondary group-hover:text-neon-blue shrink-0" />
                </Link>
              ) : pid < 7 ? (
                <Link
                  href={`/formation/${pid + 1}`}
                  className="glass-card p-4 flex items-center justify-end gap-3 group flex-1 text-right"
                >
                  <div>
                    <div className="text-xs text-text-secondary">Module suivant</div>
                    <div className="text-sm font-medium group-hover:text-neon-blue transition-colors">Module {pid + 1}</div>
                  </div>
                  <ArrowRight size={16} className="text-text-secondary group-hover:text-neon-blue shrink-0" />
                </Link>
              ) : (
                <div className="flex-1" />
              )}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-4">
              {/* Module overview */}
              <div className="glass-card p-4">
                <h4 className="font-[family-name:var(--font-family-heading)] font-semibold text-sm mb-3">
                  {part.emoji} {part.title}
                </h4>
                <div className="space-y-1 max-h-80 overflow-y-auto pr-1">
                  {part.lessons.map((l) => (
                    <Link
                      key={l.id}
                      href={`/formation/${pid}/${l.lessonNumber}`}
                      className={`flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs transition-all ${
                        l.lessonNumber === ln
                          ? "bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 text-white"
                          : "text-text-secondary hover:text-white hover:bg-white/5"
                      }`}
                    >
                      <span className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-bold shrink-0 ${
                        l.lessonNumber === ln ? "bg-gradient-to-br from-neon-blue to-neon-purple text-white" : "bg-white/5"
                      }`}>
                        {l.lessonNumber}
                      </span>
                      <span className="truncate">{l.title}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Quick stats */}
              <div className="glass-card p-4">
                <h4 className="font-[family-name:var(--font-family-heading)] font-semibold text-sm mb-3 flex items-center gap-2">
                  <BookOpen size={14} className="text-neon-blue" />
                  Progression
                </h4>
                <div className="progress-bar h-2 mb-2">
                  <div className="progress-fill" style={{ width: `${progress}%` }} />
                </div>
                <p className="text-text-secondary text-xs">{ln}/15 leçons</p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <Footer />
    </div>
  );
}
