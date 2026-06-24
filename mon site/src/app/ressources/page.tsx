"use client";

import {
  Download, FileText, CheckSquare, BookOpen, ExternalLink, Star
} from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Footer } from "@/components/Footer";

const templates = [
  { name: "Template Page de Vente", format: "PDF", size: "2.4 MB", icon: "📄" },
  { name: "Séquence Email de Bienvenue (5 emails)", format: "DOCX", size: "1.1 MB", icon: "📧" },
  { name: "Calendrier Éditorial 30 jours", format: "XLSX", size: "890 KB", icon: "📅" },
  { name: "Checklist Lancement Digital", format: "PDF", size: "1.5 MB", icon: "✅" },
  { name: "Template Persona Client", format: "PDF", size: "980 KB", icon: "👤" },
  { name: "Script Webinaire de Vente", format: "DOCX", size: "1.8 MB", icon: "🎬" },
];

const checklists = [
  { module: "Module 1", title: "Checklist Fondamentaux", items: ["Étude de marché réalisée", "Niche identifiée", "Persona créé", "USP définie", "Roadmap établie"] },
  { module: "Module 2", title: "Checklist Copywriting", items: ["Page de vente rédigée", "5 titres testés", "Séquence email créée", "CTA optimisés", "Blog lancé"] },
  { module: "Module 3", title: "Checklist Réseaux Sociaux", items: ["2 plateformes choisies", "Bio optimisée", "Calendrier de publication", "10 premiers posts", "Analytics configuré"] },
];

const books = [
  { title: "Influence et Manipulation", author: "Robert Cialdini", category: "Psychologie de la vente" },
  { title: "Dotcom Secrets", author: "Russell Brunson", category: "Tunnels de vente" },
  { title: "Building a StoryBrand", author: "Donald Miller", category: "Storytelling" },
  { title: "The Lean Startup", author: "Eric Ries", category: "Entrepreneuriat" },
  { title: "Launch", author: "Jeff Walker", category: "Lancements" },
  { title: "Contagious", author: "Jonah Berger", category: "Viralité" },
];

export default function RessourcesPage() {
  return (
    <div className="pt-20">
      <section className="py-16 relative">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center max-w-3xl mx-auto">
            <h1 className="font-[family-name:var(--font-family-heading)] text-4xl sm:text-5xl font-bold mb-4">
              <span className="gradient-text">Ressources</span>
            </h1>
            <p className="text-text-secondary text-lg">
              Templates, checklists, bibliographie et liens utiles pour compléter votre formation.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Templates */}
      <section className="py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-8">
            <h2 className="font-[family-name:var(--font-family-heading)] text-2xl font-bold flex items-center gap-2">
              <Download size={24} className="text-neon-blue" /> Templates téléchargeables
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
            {templates.map((t, i) => (
              <AnimatedSection key={i} delay={i * 60}>
                <div className="glass-card p-5 group cursor-pointer">
                  <div className="text-2xl mb-3">{t.icon}</div>
                  <h3 className="font-[family-name:var(--font-family-heading)] font-semibold text-sm mb-2 group-hover:text-neon-blue transition-colors">
                    {t.name}
                  </h3>
                  <div className="flex items-center justify-between text-xs text-text-secondary">
                    <span>{t.format} • {t.size}</span>
                    <Download size={14} className="text-neon-blue" />
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Checklists */}
          <AnimatedSection className="mb-8">
            <h2 className="font-[family-name:var(--font-family-heading)] text-2xl font-bold flex items-center gap-2">
              <CheckSquare size={24} className="text-neon-blue" /> Checklists par module
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {checklists.map((cl, i) => (
              <AnimatedSection key={i} delay={i * 80}>
                <div className="glass-card p-5">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-neon-blue/10 text-neon-blue mb-2 inline-block">{cl.module}</span>
                  <h3 className="font-[family-name:var(--font-family-heading)] font-semibold mb-3">{cl.title}</h3>
                  <ul className="space-y-2">
                    {cl.items.map((item, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-text-secondary">
                        <div className="w-4 h-4 rounded border border-white/20 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Bibliography */}
          <AnimatedSection className="mb-8">
            <h2 className="font-[family-name:var(--font-family-heading)] text-2xl font-bold flex items-center gap-2">
              <BookOpen size={24} className="text-neon-blue" /> Bibliographie recommandée
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {books.map((book, i) => (
              <AnimatedSection key={i} delay={i * 60}>
                <div className="glass-card p-5 group cursor-pointer">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-neon-purple/10 text-neon-purple mb-2 inline-block">{book.category}</span>
                  <h3 className="font-[family-name:var(--font-family-heading)] font-semibold mb-1 group-hover:text-neon-blue transition-colors">
                    {book.title}
                  </h3>
                  <p className="text-text-secondary text-sm">par {book.author}</p>
                  <div className="flex items-center gap-1 mt-2 text-yellow-400">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} size={10} fill="currentColor" />
                    ))}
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
