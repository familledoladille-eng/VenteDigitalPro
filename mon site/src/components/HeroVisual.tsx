"use client";

import { BookOpen, TrendingUp, Users, Zap, Target, Clock } from "lucide-react";

export function HomeHeroVisual() {
  return (
    <div className="relative">
      {/* Glow background */}
      <div className="absolute -inset-10 bg-gradient-to-br from-neon-blue/10 via-transparent to-neon-purple/10 blur-3xl rounded-full" />
      
      <div className="relative glass-card p-6 sm:p-8">
        {/* Mini dashboard mockup */}
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-text-secondary">Votre progression</div>
              <div className="text-xl font-bold font-[family-name:var(--font-family-heading)] gradient-text">VenteDigitale.Pro</div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center">
              <Zap size={18} className="text-white" />
            </div>
          </div>

          {/* Progress ring mockup */}
          <div className="flex items-center gap-6">
            <div className="relative w-24 h-24">
              <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8"/>
                <circle cx="50" cy="50" r="42" fill="none" stroke="url(#gradHero)" strokeWidth="8" strokeLinecap="round" strokeDasharray="264" strokeDashoffset="66"/>
                <defs>
                  <linearGradient id="gradHero" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00D4FF"/>
                    <stop offset="100%" stopColor="#7C3AED"/>
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-bold">7</span>
                <span className="text-[10px] text-text-secondary">modules</span>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-neon-blue"/> 105 leçons</div>
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-neon-purple"/> ~77h de contenu</div>
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-400"/> 100% gratuit</div>
            </div>
          </div>

          {/* Mini module cards */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { icon: BookOpen, label: "Fondamentaux", color: "#00D4FF" },
              { icon: Target, label: "Copywriting", color: "#10B981" },
              { icon: Users, label: "Social", color: "#EF4444" },
              { icon: TrendingUp, label: "Funnels", color: "#F59E0B" },
              { icon: Zap, label: "Ads", color: "#8B5CF6" },
              { icon: Clock, label: "Email", color: "#EC4899" },
            ].map((m, i) => (
              <div key={i} className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-2.5 text-center">
                <m.icon size={16} style={{ color: m.color }} className="mx-auto mb-1" />
                <div className="text-[10px] text-text-secondary leading-tight">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function LessonHeroVisual({ partId, lessonNumber }: { partId: number; lessonNumber: number }) {
  const icons = [BookOpen, Target, Users, TrendingUp, Zap, Clock, TrendingUp];
  const Icon = icons[(partId - 1) % icons.length];
  const colors = ["#00D4FF", "#10B981", "#EF4444", "#F59E0B", "#8B5CF6", "#EC4899", "#14B8A6"];
  const color = colors[(partId - 1) % colors.length];

  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${color}18` }}>
          <Icon size={20} style={{ color }} />
        </div>
        <div>
          <div className="text-xs text-text-secondary">Module {partId} • Leçon {lessonNumber}</div>
          <div className="text-sm font-semibold text-white">Mode lecture</div>
        </div>
      </div>
      <div className="space-y-2 text-xs text-text-secondary">
        <div className="flex items-center justify-between bg-white/[0.03] rounded-lg px-3 py-2">
          <span>Temps estimé</span>
          <span className="text-white">~12 min</span>
        </div>
        <div className="flex items-center justify-between bg-white/[0.03] rounded-lg px-3 py-2">
          <span>Quiz inclus</span>
          <span className="text-white">✓ Oui</span>
        </div>
        <div className="flex items-center justify-between bg-white/[0.03] rounded-lg px-3 py-2">
          <span>Notes perso</span>
          <span className="text-white">Disponible</span>
        </div>
      </div>
    </div>
  );
}

export function SectionVisual({ title, subtitle, items }: { title: string; subtitle: string; items: { label: string; value: string }[] }) {
  return (
    <div className="glass-card p-6">
      <div className="text-sm text-text-secondary mb-1">{subtitle}</div>
      <div className="text-xl font-bold font-[family-name:var(--font-family-heading)] gradient-text mb-4">{title}</div>
      <div className="grid grid-cols-2 gap-3">
        {items.map((it, i) => (
          <div key={i} className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3">
            <div className="text-lg font-bold text-white">{it.value}</div>
            <div className="text-[11px] text-text-secondary">{it.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
