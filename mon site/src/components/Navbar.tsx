"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, BookOpen, BarChart3, Wrench, Users, Lightbulb, FolderOpen } from "lucide-react";

const navLinks = [
  { href: "/formation", label: "Formation", icon: BookOpen },
  { href: "/strategies", label: "Stratégies", icon: Lightbulb },
  { href: "/outils", label: "Outils", icon: Wrench },
  { href: "/etudes-de-cas", label: "Études de cas", icon: FolderOpen },
  { href: "/communaute", label: "Communauté", icon: Users },
  { href: "/parcours", label: "Mon Parcours", icon: BarChart3 },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "glass shadow-lg" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center text-white font-bold text-sm font-[family-name:var(--font-family-heading)]">
                VD
              </div>
              <span className="font-[family-name:var(--font-family-heading)] font-bold text-lg">
                <span className="gradient-text">Vente</span>
                <span className="text-white">Digitale</span>
                <span className="text-neon-blue">.Pro</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-text-secondary hover:text-white hover:bg-white/5 transition-all duration-200"
                >
                  <link.icon size={16} />
                  {link.label}
                </Link>
              ))}
            </div>

            {/* CTA + Mobile Menu */}
            <div className="flex items-center gap-3">
              <Link href="/formation" className="hidden sm:inline-flex btn-primary text-sm py-2 px-5">
                Commencer
              </Link>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-white/5 transition-colors"
                aria-label="Toggle menu"
              >
                {menuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`mobile-menu fixed top-0 right-0 bottom-0 w-80 max-w-full z-50 bg-dark-primary/95 backdrop-blur-xl border-l border-white/5 ${
          menuOpen ? "open" : ""
        }`}
      >
        <div className="p-6">
          <div className="flex justify-end mb-8">
            <button onClick={() => setMenuOpen(false)} className="p-2 rounded-lg hover:bg-white/5">
              <X size={24} />
            </button>
          </div>
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-secondary hover:text-white hover:bg-white/5 transition-all"
              >
                <link.icon size={20} />
                <span className="text-lg">{link.label}</span>
              </Link>
            ))}
            <Link
              href="/formation"
              onClick={() => setMenuOpen(false)}
              className="btn-primary text-center mt-4 justify-center"
            >
              Commencer la formation
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </>
  );
}
