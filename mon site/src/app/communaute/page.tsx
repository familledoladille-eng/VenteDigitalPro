"use client";

import {
  Users, MessageCircle, Trophy, HelpCircle, Heart, Star, Clock
} from "lucide-react";
import { AnimatedSection, AnimatedCounter } from "@/components/AnimatedSection";
import { Footer } from "@/components/Footer";

const forumTopics = [
  { title: "Comment j'ai atteint 5K€/mois en 4 mois", author: "Alex M.", replies: 42, category: "Success Story", time: "il y a 2h" },
  { title: "Quel outil pour créer ses tunnels de vente ?", author: "Léa B.", replies: 28, category: "Outils", time: "il y a 5h" },
  { title: "Retour d'expérience sur Facebook Ads", author: "Omar H.", replies: 35, category: "Publicité", time: "il y a 8h" },
  { title: "Stratégie TikTok pour les débutants", author: "Julie R.", replies: 19, category: "Réseaux sociaux", time: "il y a 1j" },
  { title: "Comment structurer son offre de coaching ?", author: "Marc D.", replies: 24, category: "Monétisation", time: "il y a 1j" },
  { title: "Template de séquence email de vente", author: "Sarah K.", replies: 56, category: "Email Marketing", time: "il y a 2j" },
];

const challenges = [
  { title: "Challenge 30 jours — Lancement digital", desc: "Lancez votre premier produit digital en 30 jours avec un plan d'action jour par jour.", participants: 234, icon: "🚀" },
  { title: "Challenge contenu — 1 post par jour", desc: "Publiez du contenu quotidiennement pendant 30 jours et mesurez votre croissance.", participants: 189, icon: "📱" },
  { title: "Challenge email — 1000 abonnés", desc: "Construisez une liste de 1000 abonnés email en utilisant les techniques de la formation.", participants: 156, icon: "📧" },
];

export default function CommunautePage() {
  return (
    <div className="pt-20">
      <section className="py-16 relative">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center max-w-3xl mx-auto">
            <h1 className="font-[family-name:var(--font-family-heading)] text-4xl sm:text-5xl font-bold mb-4">
              La <span className="gradient-text">communauté</span>
            </h1>
            <p className="text-text-secondary text-lg mb-8">
              Rejoignez des milliers d&apos;entrepreneurs qui partagent leurs expériences, s&apos;entraident et grandissent ensemble.
            </p>

            <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
              {[
                { icon: Users, value: 2847, label: "Membres" },
                { icon: MessageCircle, value: 1253, label: "Discussions" },
                { icon: Trophy, value: 456, label: "Success stories" },
              ].map((stat, i) => (
                <div key={i} className="glass-card p-4 text-center">
                  <stat.icon size={20} className="text-neon-blue mx-auto mb-2" />
                  <div className="text-xl font-bold gradient-text font-[family-name:var(--font-family-heading)]">
                    <AnimatedCounter target={stat.value} />
                  </div>
                  <div className="text-xs text-text-secondary">{stat.label}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Forum */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-8">
            <h2 className="font-[family-name:var(--font-family-heading)] text-2xl font-bold flex items-center gap-2">
              <MessageCircle size={24} className="text-neon-blue" />
              Discussions récentes
            </h2>
          </AnimatedSection>

          <div className="space-y-3">
            {forumTopics.map((topic, i) => (
              <AnimatedSection key={i} delay={i * 60}>
                <div className="glass-card p-4 group cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 flex items-center justify-center text-sm font-bold gradient-text shrink-0">
                      {topic.author.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-sm group-hover:text-neon-blue transition-colors truncate">
                        {topic.title}
                      </h3>
                      <div className="flex items-center gap-3 text-xs text-text-secondary mt-1 flex-wrap">
                        <span>{topic.author}</span>
                        <span className="px-2 py-0.5 rounded-full bg-white/5">{topic.category}</span>
                        <span className="flex items-center gap-1"><Clock size={10} /> {topic.time}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-text-secondary text-sm shrink-0">
                      <MessageCircle size={14} />
                      {topic.replies}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Challenges */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-8">
            <h2 className="font-[family-name:var(--font-family-heading)] text-2xl font-bold flex items-center gap-2">
              <Trophy size={24} className="text-neon-blue" />
              Challenges mensuels
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {challenges.map((ch, i) => (
              <AnimatedSection key={i} delay={i * 80}>
                <div className="glass-card p-6 h-full group cursor-pointer">
                  <div className="text-3xl mb-3">{ch.icon}</div>
                  <h3 className="font-[family-name:var(--font-family-heading)] font-semibold mb-2 group-hover:text-neon-blue transition-colors">
                    {ch.title}
                  </h3>
                  <p className="text-text-secondary text-sm mb-4">{ch.desc}</p>
                  <div className="flex items-center gap-2 text-xs text-text-secondary">
                    <Users size={12} />
                    {ch.participants} participants
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-8">
            <h2 className="font-[family-name:var(--font-family-heading)] text-2xl font-bold flex items-center gap-2">
              <HelpCircle size={24} className="text-neon-blue" />
              FAQ Communautaire
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { q: "Comment rejoindre la communauté ?", a: "Commencez simplement la formation ! Vous ferez partie de la communauté automatiquement." },
              { q: "Puis-je partager mes résultats ?", a: "Bien sûr ! Nous adorons les success stories. Elles inspirent les autres membres." },
              { q: "Y a-t-il du mentorat ?", a: "Les membres expérimentés guident les débutants. C'est le pouvoir de l'entraide." },
              { q: "Les échanges sont-ils modérés ?", a: "Oui, nous maintenons une communauté bienveillante et constructive." },
            ].map((faq, i) => (
              <AnimatedSection key={i} delay={i * 60}>
                <div className="glass-card p-5">
                  <div className="flex items-start gap-2 mb-2">
                    <Heart size={14} className="text-neon-blue mt-1 shrink-0" />
                    <h4 className="font-medium text-sm">{faq.q}</h4>
                  </div>
                  <p className="text-text-secondary text-sm ml-6">{faq.a}</p>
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
