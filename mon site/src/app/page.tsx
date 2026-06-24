"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BookOpen, PenTool, Users, TrendingUp, Megaphone, Mail, Rocket,
  ChevronDown, ChevronRight, Star, CheckCircle, ArrowRight, Sparkles, Target, Zap, Clock
} from "lucide-react";
import { AnimatedSection, AnimatedCounter } from "@/components/AnimatedSection";
import { Footer } from "@/components/Footer";
import { getAllParts } from "@/data/course";
import { HomeHeroVisual } from "@/components/HeroVisual";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const iconMap: Record<string, React.ComponentType<any>> = {
  BookOpen, PenTool, Users, TrendingUp, Megaphone, Mail, Rocket,
};

const testimonials = [
  { name: "Sarah M.", role: "E-commerce", result: "De 0 à 8 500€/mois en 6 mois", quote: "Cette formation a complètement transformé ma vision du business en ligne. Les modules sont clairs, pratiques et directement applicables.", rating: 5 },
  { name: "Thomas L.", role: "Coach en ligne", result: "12 000€ générés en 3 mois", quote: "Le module sur les tunnels de vente m'a permis de structurer mon offre et d'automatiser mes ventes. Résultat : plus de revenus avec moins d'effort.", rating: 5 },
  { name: "Amina K.", role: "Freelance", result: "Clientèle doublée en 4 mois", quote: "J'ai enfin compris comment utiliser les réseaux sociaux pour attirer des clients de qualité. Le personal branding est devenu mon arme secrète.", rating: 5 },
  { name: "Lucas D.", role: "Infoproducteur", result: "Premier lancement à 15 000€", quote: "Les stratégies d'email marketing m'ont permis de réussir mon premier lancement. La méthode Jeff Walker expliquée simplement, c'est gold.", rating: 4 },
];

const faqs = [
  { q: "Cette formation est-elle vraiment gratuite ?", a: "Oui, à 100%. Tous les modules, leçons et ressources sont accessibles gratuitement. Notre mission est de démocratiser l'accès aux connaissances en vente digitale." },
  { q: "Ai-je besoin de compétences techniques ?", a: "Non. La formation est conçue pour les débutants complets. Nous partons de zéro et progressons étape par étape. Si vous savez utiliser Internet, vous pouvez suivre cette formation." },
  { q: "Combien de temps faut-il pour compléter la formation ?", a: "La formation complète représente environ 77 heures de contenu. Nous recommandons de suivre 2-3 leçons par jour, soit environ 5-6 semaines pour tout compléter." },
  { q: "Les stratégies sont-elles applicables en francophonie ?", a: "Absolument. Toutes les stratégies sont adaptées au marché francophone (France, Belgique, Suisse, Canada, Afrique francophone) tout en étant applicables à l'international." },
  { q: "Y a-t-il un accompagnement personnalisé ?", a: "La formation est en auto-apprentissage, mais notre communauté active vous permet de poser vos questions et d'obtenir des réponses d'autres entrepreneurs." },
];

export default function HomePage() {
  const parts = getAllParts();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="relative">
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute top-20 left-10 w-96 h-96 bg-neon-blue/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-neon-purple/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Text */}
            <AnimatedSection animation="slide-left">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-text-secondary">
                  <Sparkles size={14} className="text-neon-blue" />
                  Formation 100% gratuite • 7 Modules • 105 Leçons
                </div>

                <h1 className="font-[family-name:var(--font-family-heading)] text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                  Maîtrisez la{" "}
                  <span className="gradient-text">Vente Digitale</span>
                </h1>

                <p className="text-lg text-text-secondary max-w-lg leading-relaxed">
                  La formation complète et gratuite pour lancer votre business en ligne.
                  Du débutant au professionnel, à votre rythme.
                </p>

                <div className="flex flex-wrap gap-4">
                  <Link href="/formation" className="btn-primary text-lg py-3 px-8">
                    Commencer la formation
                    <ArrowRight size={20} />
                  </Link>
                  <Link
                    href="/parcours"
                    className="inline-flex items-center gap-2 px-8 py-3 rounded-xl border border-white/10 text-white hover:bg-white/5 transition-all font-semibold"
                  >
                    Mon parcours
                  </Link>
                </div>

                {/* Stats mini */}
                <div className="flex gap-8 pt-4">
                  {[
                    { value: "7", label: "Modules" },
                    { value: "105", label: "Leçons" },
                    { value: "77h", label: "De contenu" },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <div className="text-2xl font-bold gradient-text font-[family-name:var(--font-family-heading)]">{stat.value}</div>
                      <div className="text-xs text-text-secondary">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            {/* Right - Visual */}
            <AnimatedSection animation="slide-right" delay={200}>
              <HomeHeroVisual />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-dark-secondary/30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-[family-name:var(--font-family-heading)] text-3xl sm:text-4xl font-bold mb-4">
              Pourquoi la <span className="gradient-text">Vente Digitale</span> ?
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Les chiffres parlent d&apos;eux-mêmes. Le digital est l&apos;avenir du commerce.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: 87, suffix: "%", label: "des entreprises qui réussissent ont une stratégie digitale", icon: Target },
              { value: 8, suffix: ".1T$", label: "prévision du e-commerce mondial d'ici 2026", icon: TrendingUp },
              { value: 4200, suffix: "%", label: "ROI moyen de l'email marketing", icon: Mail },
              { value: 73, suffix: "%", label: "des millennials préfèrent acheter en ligne", icon: Users },
            ].map((stat, i) => (
              <AnimatedSection key={i} delay={i * 100} className="glass-card p-6 text-center">
                <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-neon-blue/10 to-neon-purple/10 flex items-center justify-center">
                  <stat.icon size={24} className="text-neon-blue" />
                </div>
                <div className="text-3xl font-bold gradient-text font-[family-name:var(--font-family-heading)] mb-2">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-text-secondary text-sm">{stat.label}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* MODULES SECTION */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-[family-name:var(--font-family-heading)] text-3xl sm:text-4xl font-bold mb-4">
              <span className="gradient-text">7 Modules</span> pour devenir expert
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Un parcours progressif et structuré, du débutant complet au professionnel de la vente digitale.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {parts.map((part, i) => {
              const IconComp = iconMap[part.icon] || BookOpen;
              return (
                <AnimatedSection key={part.id} delay={i * 80}>
                  <Link href={`/formation/${part.id}`} className="block glass-card p-6 h-full group">
                    <div className="flex items-start gap-4 mb-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                        style={{ background: `${part.color}15` }}
                      >
                        <IconComp size={24} style={{ color: part.color }} />
                      </div>
                      <div>
                        <span className="text-xs font-medium px-2 py-0.5 rounded-full" style={{ background: `${part.color}20`, color: part.color }}>
                          {part.difficulty}
                        </span>
                      </div>
                    </div>

                    <h3 className="font-[family-name:var(--font-family-heading)] font-semibold text-lg mb-2 group-hover:text-neon-blue transition-colors">
                      {part.emoji} {part.title}
                    </h3>

                    <p className="text-text-secondary text-sm mb-4 line-clamp-2">{part.description}</p>

                    <div className="flex items-center justify-between text-xs text-text-secondary mb-3">
                      <span className="flex items-center gap-1"><BookOpen size={12} /> 15 leçons</span>
                      <span className="flex items-center gap-1"><Clock size={12} /> {part.estimatedTime}</span>
                    </div>

                    <div className="progress-bar h-1.5 mb-3">
                      <div className="progress-fill" style={{ width: "0%" }} />
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-text-secondary">0% complété</span>
                      <span className="text-neon-blue text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                        Accéder <ChevronRight size={14} />
                      </span>
                    </div>
                  </Link>
                </AnimatedSection>
              );
            })}

            {/* CTA Card */}
            <AnimatedSection delay={600}>
              <Link href="/parcours" className="block glass-card p-6 h-full gradient-border group flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 flex items-center justify-center mb-4">
                  <Sparkles size={28} className="text-neon-blue" />
                </div>
                <h3 className="font-[family-name:var(--font-family-heading)] font-semibold text-lg mb-2">Mon Parcours</h3>
                <p className="text-text-secondary text-sm mb-4">Suivez votre progression et débloquez des badges</p>
                <span className="btn-primary text-sm py-2 px-6">
                  Voir mon dashboard
                </span>
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-dark-secondary/30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-[family-name:var(--font-family-heading)] text-3xl sm:text-4xl font-bold mb-4">
              Ils ont <span className="gradient-text">transformé</span> leur business
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Des résultats concrets obtenus par des entrepreneurs comme vous.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <div className="glass-card p-6">
                  <div className="flex items-center gap-4 mb-4">
                    {/* Avatar silhouette */}
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 flex items-center justify-center text-lg font-bold gradient-text">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold">{t.name}</div>
                      <div className="text-text-secondary text-sm">{t.role}</div>
                    </div>
                    <div className="ml-auto flex gap-0.5">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star key={j} size={14} className="text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-text-secondary text-sm leading-relaxed mb-3">&ldquo;{t.quote}&rdquo;</p>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle size={14} className="text-green-400" />
                    <span className="text-green-400 font-medium">{t.result}</span>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-[family-name:var(--font-family-heading)] text-3xl sm:text-4xl font-bold mb-4">
              Questions <span className="gradient-text">fréquentes</span>
            </h2>
          </AnimatedSection>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <AnimatedSection key={i} delay={i * 50}>
                <div className="glass-card overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <span className="font-medium pr-4">{faq.q}</span>
                    <ChevronDown
                      size={20}
                      className={`shrink-0 text-text-secondary transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`}
                    />
                  </button>
                  <div className={`accordion-content ${openFaq === i ? "open" : ""}`}>
                    <div className="px-5 pb-5 text-text-secondary text-sm leading-relaxed">
                      {faq.a}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-blue/5 to-transparent" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <div className="glass-card p-12 gradient-border">
              <Zap size={40} className="text-neon-blue mx-auto mb-6" />
              <h2 className="font-[family-name:var(--font-family-heading)] text-3xl sm:text-4xl font-bold mb-4">
                Prêt à transformer votre <span className="gradient-text">avenir</span> ?
              </h2>
              <p className="text-text-secondary max-w-lg mx-auto mb-8">
                Rejoignez des milliers d&apos;entrepreneurs qui ont déjà commencé leur parcours vers le succès digital.
              </p>
              <Link href="/formation" className="btn-primary text-lg py-4 px-10 inline-flex">
                Commencer maintenant — C&apos;est gratuit
                <ArrowRight size={20} />
              </Link>
              <p className="text-text-secondary text-sm mt-4">
                Pas de carte bancaire requise • Accès immédiat • 100% gratuit
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  );
}
