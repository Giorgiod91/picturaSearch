"use client";
import React, { useState, useEffect } from "react";

type Props = {};

export default function LandingPage({}: Props) {
  // i will allow new vitiors to test the feature one time
  const [allowTest, setAllowTest] = useState(true);
  const [showPopup, setShowPopup] = useState(false);

  // Show popup after 2.5 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowPopup(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleUpload = async (file: File) => {
    // for safety so a user can test it only once
    if (allowTest == false) return;
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    const result = await response.json();
    console.log(result);
    setAllowTest(false);
  };
  return (
    <section className="relative overflow-hidden text-white">
      <div
        className="absolute inset-0 bg-black/2 pointer-events-none"
        aria-hidden="true"
      ></div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32">
        {/* BADGE */}
        <div className="mb-8 flex justify-start">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-[#9fef00]/30 rounded-full backdrop-blur-sm">
            <div className="w-2 h-2 bg-[#9fef00] rounded-full animate-pulse"></div>
            <span className="text-sm text-[#9fef00] font-medium">
              AI-powered visual search
            </span>
          </div>
        </div>

        {/* HERO */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7">
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-tight">
              <span className="block text-white">Find products</span>
              <span className="block bg-linear-to-r from-[#9fef00] via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                from images
              </span>
            </h1>
            <p className="mt-6 text-lg text-slate-300 max-w-prose leading-relaxed">
              Upload a photo and our advanced ML models instantly find matching
              products across the web. No browsing, no scrolling—just results.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="#"
                className="inline-flex items-center justify-center px-6 py-4 bg-[#9fef00] text-black font-semibold rounded-lg shadow-lg shadow-[#9fef00]/50 hover:shadow-xl hover:shadow-[#9fef00]/60 transform hover:-translate-y-1 transition duration-200 text-lg"
                aria-label="Try picturaSearch"
              >
                Try it now →
              </a>
              <a
                href="#features"
                className="inline-flex items-center justify-center px-6 py-4 border-2 border-white/30 text-white rounded-lg hover:bg-white/10 hover:border-white/50 transition duration-200 font-medium"
              >
                See how it works
              </a>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-linear-to-br from-[#9fef00]/20 to-emerald-500/10 rounded-lg group-hover:from-[#9fef00]/30 transition">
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
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">
                    Instant results
                  </div>
                  <div className="text-sm text-slate-400 mt-1">
                    Get matches in milliseconds.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-linear-to-br from-[#9fef00]/20 to-emerald-500/10 rounded-lg group-hover:from-[#9fef00]/30 transition">
                  <svg
                    className="w-6 h-6 text-[#9fef00]"
                    viewBox="0 0 24 24"
                    fill="none"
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
                <div>
                  <div className="text-sm font-semibold text-white">
                    AI-powered
                  </div>
                  <div className="text-sm text-slate-400 mt-1">
                    Advanced vision models at scale.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-linear-to-br from-[#9fef00]/20 to-emerald-500/10 rounded-lg group-hover:from-[#9fef00]/30 transition">
                  <svg
                    className="w-6 h-6 text-[#9fef00]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">
                    Privacy first
                  </div>
                  <div className="text-sm text-slate-400 mt-1">
                    Data stays encrypted & secure.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 flex justify-center md:justify-end">
            <div className="w-full max-w-[420px] space-y-4">
              {/* Floating Notification Popup */}
              {showPopup && (
                <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="bg-white rounded-2xl shadow-xl p-4 flex items-start gap-3">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-10 w-10 rounded-full bg-gradient-to-br from-[#9fef00] to-emerald-400">
                        <svg
                          className="w-5 h-5 text-black"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M9 12l2 2 4-4m7 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-bold text-gray-900">
                        Free Upload Available
                      </h3>
                      <p className="text-xs text-gray-600 mt-1">
                        Test picturaSearch with one free upload. Start searching
                        now!
                      </p>
                    </div>
                    <button
                      onClick={() => setShowPopup(false)}
                      className="flex-shrink-0 text-gray-400 hover:text-gray-600"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              )}

              <div className="w-full max-w-[420px] rounded-3xl bg-linear-to-tr from-white/10 to-white/6 p-6 backdrop-blur-sm border border-white/10 shadow-2xl transform hover:scale-105 transition duration-300">
                <div
                  className="h-[260px] rounded-xl bg-linear-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center text-white relative overflow-hidden border-2 border-dashed border-white/30 hover:border-white/50 transition"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const file = e.dataTransfer.files[0];
                    if (file && file.type.startsWith("image/")) {
                      handleUpload(file);
                    }
                  }}
                >
                  <div className="absolute inset-0 opacity-20 bg-noise"></div>
                  <div className="text-center px-6 relative z-10">
                    <svg
                      className="mx-auto w-16 h-16 opacity-95 drop-shadow-lg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V7M16 3l-4 4-4-4"
                      />
                    </svg>
                    <div className="mt-4 font-bold text-lg">
                      Upload or drag an image
                    </div>
                    <div className="mt-2 text-sm text-white/80">
                      Any product photo works
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between px-1">
                  <div className="text-xs text-slate-400 font-medium">
                    JPG, PNG, WEBP
                  </div>
                  <label className="inline-flex items-center cursor-pointer px-4 py-2 bg-white text-black rounded-md font-semibold hover:bg-slate-50 transition duration-200 shadow-md hover:shadow-lg">
                    Upload
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          handleUpload(file);
                        }
                      }}
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FEATURES GRID */}
        <div
          id="features"
          className="mt-24 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        >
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
            <h3 className="font-bold text-white text-lg">Visual Search</h3>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              Advanced ML finds matching products by analyzing visual features,
              colors, shapes, and patterns.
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
                  d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                />
              </svg>
            </div>
            <h3 className="font-bold text-white text-lg">Smart Filters</h3>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              Refine results by color, brand, size, price, and custom attributes
              with intelligent filtering.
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
            <h3 className="font-bold text-white text-lg">Scale & API</h3>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              Enterprise-grade API and SDKs built for high-volume product
              discovery at any scale.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
