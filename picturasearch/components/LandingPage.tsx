"use client";
import React, { useEffect, useState } from "react";
import SearchSection from "./SearchSection";

const STEPS = [
  {
    num: "01",
    title: "Foto hochladen",
    desc: "Lade ein Foto des Produkts hoch — Handybild, Screenshot oder Produktfoto.",
    icon: (
      <svg width="28" height="28" fill="none" stroke="#9fef00" strokeWidth="1.8" viewBox="0 0 24 24">
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
        <circle cx="12" cy="13" r="4" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "KI erkennt das Produkt",
    desc: "Unser Machine-Learning-Modell analysiert das Bild und extrahiert Produktmerkmale.",
    icon: (
      <svg width="28" height="28" fill="none" stroke="#9fef00" strokeWidth="1.8" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Beste Preise finden",
    desc: "Wir durchsuchen eBay, Amazon, Google Shopping und mehr — und zeigen dir die besten Deals.",
    icon: (
      <svg width="28" height="28" fill="none" stroke="#9fef00" strokeWidth="1.8" viewBox="0 0 24 24">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
];

const STATS = [
  { value: "10M+",  label: "Artikel durchsucht" },
  { value: "4",     label: "Plattformen gleichzeitig" },
  { value: "98%",   label: "Erkennungsgenauigkeit" },
  { value: "< 3s",  label: "Durchschnittliche Suche" },
];

const FEATURES = [
  {
    title: "Visuelles Suchen",
    desc: "Keine Keywords nötig — lade einfach ein Foto hoch. KI macht den Rest.",
    icon: "🔍",
  },
  {
    title: "Multi-Plattform",
    desc: "eBay, Amazon, Google Shopping und Kleinanzeigen auf einen Klick.",
    icon: "🌐",
  },
  {
    title: "Preisvergleich",
    desc: "Sieh sofort, wo dasselbe Produkt günstiger ist.",
    icon: "💰",
  },
  {
    title: "Sofort-Ergebnisse",
    desc: "Unter 3 Sekunden — kein Warten, keine Frustration.",
    icon: "⚡",
  },
  {
    title: "Mobile-optimiert",
    desc: "Fotografiere direkt mit dem Handy und suche sofort.",
    icon: "📱",
  },
  {
    title: "Datenschutz",
    desc: "Bilder werden nicht gespeichert. Deine Daten gehören dir.",
    icon: "🔒",
  },
];

export default function LandingPage() {
  const [visible, setVisible] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);

  useEffect(() => {
    setVisible(true);
    const onScroll = () => setNavScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-full bg-[#0b121f] text-white overflow-hidden">
      {/* ─── NAV ─── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between transition-all duration-300 ${
          navScrolled ? "bg-[#0b121f]/95 backdrop-blur border-b border-[rgba(159,239,0,0.12)]" : ""
        }`}
      >
        <span className="font-bold text-xl tracking-tight">
          <span className="gradient-text">pictura</span>
          <span className="text-white">Search</span>
        </span>
        <div className="hidden md:flex items-center gap-6 text-sm text-[#8892a4]">
          <button onClick={() => scrollTo("how")} className="hover:text-white transition-colors">Wie es funktioniert</button>
          <button onClick={() => scrollTo("search")} className="hover:text-white transition-colors">Demo</button>
          <button onClick={() => scrollTo("features")} className="hover:text-white transition-colors">Features</button>
        </div>
        <button onClick={() => scrollTo("search")} className="btn-neon px-4 py-2 rounded-xl text-sm">
          Jetzt testen →
        </button>
      </nav>

      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex items-center grid-bg pt-20">
        {/* Glow orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#9fef00] opacity-5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-[#00d4ff] opacity-5 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 py-20 w-full grid md:grid-cols-2 gap-16 items-center">
          {/* Left copy */}
          <div className={visible ? "animate-fadeInLeft" : "opacity-0"}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[rgba(159,239,0,0.3)] bg-[rgba(159,239,0,0.06)] text-xs text-[#9fef00] font-mono tracking-wider mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#9fef00] animate-pulse inline-block" />
              KI-GESTÜTZTE BILDSUCHE
            </div>

            <h1 className="text-6xl md:text-7xl font-black leading-[1.05] mb-6">
              <span className="block text-white">Foto hoch.</span>
              <span className="block gradient-text">Preis gefunden.</span>
            </h1>

            <p className="text-[#8892a4] text-xl leading-relaxed mb-10 max-w-md">
              Keine langen Suchen mehr. Lade ein Bild hoch — unsere KI erkennt das Produkt und findet dir die besten Preise auf eBay, Amazon & Co.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollTo("search")}
                className="btn-neon px-7 py-4 rounded-2xl text-lg animate-glow-pulse"
              >
                Kostenlos ausprobieren
              </button>
              <button
                onClick={() => scrollTo("how")}
                className="btn-outline-neon px-7 py-4 rounded-2xl text-lg"
              >
                Wie es funktioniert
              </button>
            </div>

            <div className="flex items-center gap-6 mt-10 text-sm text-[#4a5568]">
              <span className="flex items-center gap-1.5">
                <span className="text-[#9fef00]">✓</span> Kein Konto nötig
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-[#9fef00]">✓</span> Kostenlos
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-[#9fef00]">✓</span> Sofortergebnis
              </span>
            </div>
          </div>

          {/* Right: animated demo card */}
          <div className={`${visible ? "animate-fadeInRight" : "opacity-0"} animate-float`}>
            <div className="relative rounded-3xl border border-[rgba(159,239,0,0.2)] bg-[#111827] p-6 shadow-2xl">
              {/* Fake browser bar */}
              <div className="flex items-center gap-2 mb-5">
                <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <span className="w-3 h-3 rounded-full bg-[#28c840]" />
                <span className="flex-1 bg-[#0d1829] rounded-lg px-3 py-1 text-xs text-[#4a5568] ml-3 font-mono">
                  picturasearch.app/search?q=nike+air+max
                </span>
              </div>

              {/* Scan demo */}
              <div className="scan-overlay rounded-2xl overflow-hidden bg-[#0d1829] aspect-video flex items-center justify-center mb-4">
                <div className="text-center">
                  <div className="text-5xl mb-3">👟</div>
                  <p className="text-[#9fef00] font-mono text-sm animate-pulse">Analysiere Bild...</p>
                </div>
              </div>

              {/* Fake result rows */}
              <div className="space-y-2">
                {[
                  { shop: "eBay", price: "€89,99", label: "Nike Air Max 90 — Gebraucht" },
                  { shop: "Amazon", price: "€119,00", label: "Nike Air Max 90 — Neu" },
                  { shop: "Google", price: "€94,95", label: "Nike Air Max 90 — Sale" },
                ].map((r, i) => (
                  <div key={i} className="flex items-center gap-3 bg-[#0d1829] rounded-xl px-3 py-2.5">
                    <span className="text-xs text-[#4a5568] w-14 shrink-0">{r.shop}</span>
                    <span className="text-white text-xs flex-1">{r.label}</span>
                    <span className="text-[#9fef00] font-bold text-sm">{r.price}</span>
                  </div>
                ))}
              </div>

              {/* Neon glow accent */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-[#9fef00] opacity-10 blur-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* ─── STATS ─── */}
      <section className="border-y border-[rgba(159,239,0,0.1)] bg-[#0d1420] py-14">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS.map((s, i) => (
            <div key={i} className={`animate-fadeInUp delay-${(i + 1) * 100}`}>
              <div className="text-4xl font-black gradient-text mb-1">{s.value}</div>
              <div className="text-[#8892a4] text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section id="how" className="py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-mono tracking-widest text-[#9fef00] uppercase mb-3 block">Ablauf</span>
            <h2 className="text-4xl md:text-5xl font-bold">In 3 Schritten zum Bestpreis</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {STEPS.map((step, i) => (
              <div
                key={i}
                className={`card-hover neon-border bg-[#111827] rounded-2xl p-8 animate-fadeInUp delay-${(i + 1) * 200}`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[rgba(159,239,0,0.08)] flex items-center justify-center">
                    {step.icon}
                  </div>
                  <span className="text-5xl font-black text-[rgba(159,239,0,0.12)] font-mono">
                    {step.num}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-[#8892a4] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── LIVE SEARCH ─── */}
      <div className="bg-[#0d1420]">
        <SearchSection />
      </div>

      {/* ─── FEATURES ─── */}
      <section id="features" className="py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-mono tracking-widest text-[#9fef00] uppercase mb-3 block">Warum picturaSearch</span>
            <h2 className="text-4xl md:text-5xl font-bold">Alles was du brauchst</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f, i) => (
              <div
                key={i}
                className={`card-hover bg-[#111827] rounded-2xl p-6 border border-[rgba(159,239,0,0.08)] animate-fadeInUp delay-${(i % 3 + 1) * 100}`}
              >
                <span className="text-3xl mb-4 block">{f.icon}</span>
                <h3 className="text-lg font-bold mb-2">{f.title}</h3>
                <p className="text-[#8892a4] text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ─── */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="neon-border bg-[#0d1829] rounded-3xl py-16 px-8 relative overflow-hidden">
            <div className="absolute inset-0 grid-bg opacity-30" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-black mb-4">
                Bereit den besten Preis zu finden?
              </h2>
              <p className="text-[#8892a4] text-xl mb-10">
                Kein Konto. Keine Kreditkarte. Einfach loslegen.
              </p>
              <button
                onClick={() => scrollTo("search")}
                className="btn-neon px-10 py-5 rounded-2xl text-xl font-black animate-glow-pulse"
              >
                Jetzt kostenlos starten →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="border-t border-[rgba(159,239,0,0.1)] py-10 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-bold text-lg">
            <span className="gradient-text">pictura</span>
            <span className="text-white">Search</span>
          </span>
          <p className="text-[#4a5568] text-sm">
            KI-gestützte Produktsuche · {new Date().getFullYear()}
          </p>
          <div className="flex gap-4 text-sm text-[#4a5568]">
            <span>eBay</span>
            <span>Amazon</span>
            <span>Google Shopping</span>
            <span>Kleinanzeigen</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
