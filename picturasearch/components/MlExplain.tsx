import React from "react";

type Props = {};

function MlExplain({}: Props) {
  return (
    <section className="relative overflow-hidden text-white">
      <div
        className="absolute inset-0 bg-black/10 pointer-events-none"
        aria-hidden="true"
      ></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32">
        {/* HEADING */}
        <div className="mb-16">
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-tight">
            <span className="block text-white">AI-Powered Image</span>
            <span className="block bg-linear-to-r from-[#9fef00] via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Classification Engine
            </span>
          </h2>
          <p className="mt-6 text-lg text-slate-300 max-w-prose leading-relaxed">
            picturaSearch uses a deep learning convolutional neural network
            (CNN) trained on millions of product images. Upload a photo and our
            classifier instantly analyzes it, then searches eBay and other
            platforms to find identical or similar products—in milliseconds.
          </p>
        </div>

        {/* FEATURES GRID */}
        <div className="mt-16 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          <div className="p-8 bg-white/6 rounded-2xl border border-white/10 hover:border-[#9fef00]/30 transition group cursor-default">
            <div className="w-12 h-12 rounded-lg bg-linear-to-br from-[#9fef00]/20 to-emerald-500/10 flex items-center justify-center mb-4 group-hover:from-[#9fef00]/30 transition">
              <svg
                className="w-6 h-6 text-[#9fef00]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h3 className="font-bold text-white text-lg">
              Neural Network Analysis
            </h3>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              Our CNN extracts 4,096 feature vectors—capturing objects,
              textures, colors, and patterns in milliseconds.
            </p>
          </div>
          <div className="p-8 bg-white/6 rounded-2xl border border-white/10 hover:border-[#9fef00]/30 transition group cursor-default">
            <div className="w-12 h-12 rounded-lg bg-linear-to-br from-[#9fef00]/20 to-emerald-500/10 flex items-center justify-center mb-4 group-hover:from-[#9fef00]/30 transition">
              <svg
                className="w-6 h-6 text-[#9fef00]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 19l-7-7 7-7m0 0l7 7-7 7m7-7H3"
                />
              </svg>
            </div>
            <h3 className="font-bold text-white text-lg">
              Vector Similarity Search
            </h3>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              We compare your embedding against product vectors using cosine
              similarity—returning best matches instantly.
            </p>
          </div>
          <div className="p-8 bg-white/6 rounded-2xl border border-white/10 hover:border-[#9fef00]/30 transition group cursor-default">
            <div className="w-12 h-12 rounded-lg bg-linear-to-br from-[#9fef00]/20 to-emerald-500/10 flex items-center justify-center mb-4 group-hover:from-[#9fef00]/30 transition">
              <svg
                className="w-6 h-6 text-[#9fef00]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <h3 className="font-bold text-white text-lg">
              Lightning‑Fast Results
            </h3>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              Get ranked matches from eBay in under 500ms—no endless scrolling,
              just results.
            </p>
          </div>
        </div>

        {/* WHY IT'S FASTER */}
        <div className="mt-24 p-10 bg-gradient-to-r from-[#9fef00]/10 via-emerald-500/10 to-cyan-500/10 rounded-3xl border border-[#9fef00]/20">
          <h3 className="text-3xl font-bold text-white mb-6">
            Why It's 100x Faster Than Manual Search
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <div className="text-2xl font-bold text-[#9fef00]">⏱️</div>
              <div>
                <div className="font-semibold text-white">
                  Millisecond Search Time
                </div>
                <div className="text-sm text-slate-300 mt-1">
                  Instead of 10+ minutes manually searching, get results in
                  under 500ms.
                </div>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-2xl font-bold text-[#9fef00]">🎯</div>
              <div>
                <div className="font-semibold text-white">High Accuracy</div>
                <div className="text-sm text-slate-300 mt-1">
                  Trained on millions of products—matching is highly reliable.
                </div>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-2xl font-bold text-[#9fef00]">🔍</div>
              <div>
                <div className="font-semibold text-white">
                  No Manual Scrolling
                </div>
                <div className="text-sm text-slate-300 mt-1">
                  AI finds visually similar products automatically—not keyword
                  matching.
                </div>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-2xl font-bold text-[#9fef00]">📊</div>
              <div>
                <div className="font-semibold text-white">
                  Smarter Than Keywords
                </div>
                <div className="text-sm text-slate-300 mt-1">
                  Works even if you don't know the product name—just upload.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* UNDER THE HOOD (distinct layout) */}
      </div>
    </section>
  );
}

export default MlExplain;
