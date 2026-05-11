"use client";
import React, { useState, useRef } from "react";

interface EbayItem {
  id: string;
  title: string;
  price: number | null;
  currency: string;
  image: string | null;
  url: string;
  seller: string | null;
  condition: string | null;
}

const PLATFORMS = [
  { id: "ebay",    label: "eBay",            color: "#e53238" },
  { id: "amazon",  label: "Amazon",          color: "#ff9900" },
  { id: "google",  label: "Google Shopping", color: "#4285f4" },
  { id: "kleinanzeigen", label: "Kleinanzeigen", color: "#9fef00" },
];

function buildExternalUrl(platform: string, query: string): string {
  const q = encodeURIComponent(query);
  switch (platform) {
    case "amazon":  return `https://www.amazon.de/s?k=${q}`;
    case "google":  return `https://www.google.com/search?tbm=shop&q=${q}`;
    case "kleinanzeigen": return `https://www.kleinanzeigen.de/s-anzeigen/${q}/k0`;
    default:        return "";
  }
}

export default function SearchSection() {
  const [query, setQuery] = useState("");
  const [activePlatform, setActivePlatform] = useState("ebay");
  const [items, setItems] = useState<EbayItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => setImagePreview(ev.target?.result as string);
    reader.readAsDataURL(file);

    setAnalyzing(true);
    setQuery("");

    try {
      const form = new FormData();
      form.append("image", file);
      const res = await fetch("/api/analyze-image", { method: "POST", body: form });
      const data = await res.json();
      if (data.query) {
        setQuery(data.query);
      } else {
        setQuery(file.name.replace(/\.[^.]+$/, "").replace(/[-_]/g, " "));
      }
    } catch {
      setQuery(file.name.replace(/\.[^.]+$/, "").replace(/[-_]/g, " "));
    } finally {
      setAnalyzing(false);
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setSearched(true);
    setError(null);
    setItems([]);

    if (activePlatform !== "ebay") {
      window.open(buildExternalUrl(activePlatform, query), "_blank", "noopener");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`/api/ebay-search?q=${encodeURIComponent(query)}&limit=20`);
      const data = await res.json();
      if (data.error && data.items.length === 0) {
        setError(data.error);
      } else {
        setItems(data.items ?? []);
      }
    } catch {
      setError("Verbindungsfehler. Bitte versuche es erneut.");
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price: number | null, currency: string) => {
    if (price === null) return "Preis auf Anfrage";
    return new Intl.NumberFormat("de-DE", { style: "currency", currency }).format(price);
  };

  return (
    <section id="search" className="w-full py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10 animate-fadeInUp">
          <span className="text-xs font-mono tracking-widest text-[#9fef00] uppercase mb-3 block">
            Live Demo
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Jetzt direkt suchen
          </h2>
          <p className="text-[#8892a4] text-lg">
            Tippe ein Stichwort oder lade ein Bild hoch — wir suchen für dich.
          </p>
        </div>

        {/* Platform Selector */}
        <div className="flex flex-wrap gap-2 justify-center mb-6 animate-fadeInUp delay-100">
          {PLATFORMS.map((p) => (
            <button
              key={p.id}
              onClick={() => setActivePlatform(p.id)}
              className={`platform-pill font-medium ${activePlatform === p.id ? "active" : "text-[#8892a4]"}`}
              style={activePlatform === p.id ? { borderColor: p.color, color: p.color, background: `${p.color}15` } : {}}
            >
              <span
                className="w-2 h-2 rounded-full inline-block"
                style={{ background: p.color }}
              />
              {p.label}
            </button>
          ))}
        </div>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="animate-fadeInUp delay-200">
          <div className="search-input-glow flex items-center bg-[#111827] rounded-2xl border border-[rgba(159,239,0,0.25)] overflow-hidden transition-all duration-300">
            {/* Image Upload Button */}
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              title="Bild hochladen"
              className="flex-shrink-0 px-4 py-4 text-[#9fef00] hover:bg-[rgba(159,239,0,0.08)] transition-colors"
            >
              <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            </button>
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />

            {/* Text Input */}
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={analyzing ? "KI analysiert Bild..." : "z.B. iPhone 15 Pro Max, Nike Air Max 90, LEGO Technic..."}
              className="flex-1 bg-transparent text-white placeholder-[#4a5568] text-base py-4 px-2 outline-none"
            />

            {/* Search Button */}
            <button
              type="submit"
              disabled={loading || analyzing || !query.trim()}
              className="flex-shrink-0 btn-neon px-6 py-4 text-base font-bold tracking-wide disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {loading ? (
                <svg className="animate-spin" width="20" height="20" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
              ) : (
                "Suchen"
              )}
            </button>
          </div>

          {/* Image Preview */}
          {imagePreview && (
            <div className="mt-3 flex items-center gap-3 text-sm text-[#8892a4]">
              <img src={imagePreview} alt="Vorschau" className="w-10 h-10 rounded-lg object-cover border border-[rgba(159,239,0,0.3)]" />
              {analyzing ? (
                <span className="flex items-center gap-2 text-[#9fef00]">
                  <svg className="animate-spin" width="14" height="14" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  KI analysiert Bild...
                </span>
              ) : (
                <span>Produkt erkannt — <strong className="text-white">{query}</strong></span>
              )}
              <button type="button" onClick={() => { setImagePreview(null); setQuery(""); setAnalyzing(false); }} className="text-[#9fef00] hover:underline ml-auto">
                Entfernen
              </button>
            </div>
          )}
        </form>

        {/* Results */}
        {searched && !loading && (
          <div className="mt-10">
            {error ? (
              <div className="text-center py-16">
                <div className="text-4xl mb-4">⚠️</div>
                <p className="text-[#8892a4] text-lg mb-2">{error}</p>
                {error.includes("credentials") && (
                  <p className="text-sm text-[#4a5568]">
                    Trage <code className="text-[#9fef00]">EBAY_APP_ID</code> und <code className="text-[#9fef00]">EBAY_CERT_ID</code> in deine <code className="text-[#9fef00]">.env.local</code> ein.
                  </p>
                )}
              </div>
            ) : items.length === 0 ? (
              <div className="text-center py-16 text-[#8892a4]">
                Keine Ergebnisse für &quot;{query}&quot; gefunden.
              </div>
            ) : (
              <>
                <p className="text-[#8892a4] text-sm mb-6">
                  <span className="text-[#9fef00] font-bold">{items.length}</span> Ergebnisse auf eBay für &quot;{query}&quot;
                </p>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {items.map((item, i) => (
                    <a
                      key={item.id ?? i}
                      href={item.url as string}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="result-card p-3 flex flex-col group"
                    >
                      <div className="w-full aspect-square bg-[#0d1829] rounded-lg overflow-hidden mb-3 flex items-center justify-center">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.title as string}
                            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <svg className="text-[#2d3748]" width="40" height="40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <rect x="3" y="3" width="18" height="18" rx="2" />
                            <circle cx="8.5" cy="8.5" r="1.5" />
                            <polyline points="21 15 16 10 5 21" />
                          </svg>
                        )}
                      </div>
                      <p className="text-white text-xs font-medium leading-tight line-clamp-2 mb-2 flex-1">
                        {item.title as string}
                      </p>
                      <div className="mt-auto">
                        <p className="text-[#9fef00] font-bold text-sm">
                          {formatPrice(item.price, item.currency)}
                        </p>
                        {item.condition && (
                          <p className="text-[#4a5568] text-xs mt-0.5">{item.condition as string}</p>
                        )}
                      </div>
                    </a>
                  ))}
                </div>

                {/* External Links */}
                <div className="mt-8 pt-6 border-t border-[rgba(159,239,0,0.1)]">
                  <p className="text-[#8892a4] text-sm mb-4 text-center">Auch auf anderen Plattformen suchen:</p>
                  <div className="flex flex-wrap gap-3 justify-center">
                    {PLATFORMS.filter((p) => p.id !== "ebay").map((p) => (
                      <a
                        key={p.id}
                        href={buildExternalUrl(p.id, query)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="platform-pill text-[#8892a4] hover:text-white"
                        style={{ borderColor: `${p.color}40` }}
                      >
                        <span className="w-2 h-2 rounded-full inline-block" style={{ background: p.color }} />
                        Auf {p.label} suchen
                      </a>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
