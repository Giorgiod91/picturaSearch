import Image from "next/image";
import React from "react";

type Props = {};
// the cool looking yellow color #9fef00

function Showcase({}: Props) {
  return (
    <section className="relative max-w-7xl mx-auto px-6 py-12">
      <div
        className="absolute inset-0 bg-black/40 pointer-events-none"
        aria-hidden="true"
      ></div>
      <div className="relative z-10">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-[#9fef00]/30 rounded-full backdrop-blur-sm mb-6">
            <div className="w-2 h-2 bg-[#9fef00] rounded-full animate-pulse"></div>
            <span className="text-sm text-[#9fef00] font-medium">
              3-step process
            </span>
          </div>
          <h2 className="text-5xl sm:text-6xl font-extrabold text-white leading-tight">
            How it works
          </h2>
          <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
            From image to matching products in seconds—our AI-powered process is
            simple and fast.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="group rounded-3xl bg-linear-to-tr from-white/10 to-white/6 p-7 backdrop-blur-sm border border-white/10 shadow-2xl hover:border-[#9fef00]/30 transform hover:scale-105 transition duration-300">
            <div className="relative h-48 rounded-2xl overflow-hidden mb-5">
              <Image
                src="/gucken2.jpg"
                alt="Upload photo"
                fill
                style={{ objectFit: "cover" }}
                className="absolute"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-start justify-between p-4">
                <div className="w-10 h-10 rounded-full bg-[#9fef00] text-black font-bold flex items-center justify-center text-lg shadow-lg">
                  1
                </div>
              </div>
            </div>
            <h3 className="text-white font-bold text-lg">Upload a photo</h3>
            <p className="mt-2 text-slate-300 text-sm leading-relaxed">
              Take a photo of any product or upload a screenshot. Supports JPG,
              PNG, and WEBP.
            </p>
          </div>
          {/* Card 2 */}
          <div className="group rounded-3xl bg-linear-to-tr from-white/10 to-white/6 p-7 backdrop-blur-sm border border-white/10 shadow-2xl hover:border-[#9fef00]/30 transform hover:scale-105 transition duration-300">
            <div className="relative h-48 rounded-2xl overflow-hidden mb-5">
              <Image
                src="/pic1.jpg"
                alt="AI analyzes image"
                fill
                style={{ objectFit: "cover" }}
                className="absolute"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-start justify-between p-4">
                <div className="w-10 h-10 rounded-full bg-[#9fef00] text-black font-bold flex items-center justify-center text-lg shadow-lg">
                  2
                </div>
              </div>
            </div>
            <h3 className="text-white font-bold text-lg">AI analyzes</h3>
            <p className="mt-2 text-slate-300 text-sm leading-relaxed">
              Our ML models extract visual features and search millions of
              product listings in real-time.
            </p>
          </div>
          {/* Card 3 */}
          <div className="group rounded-3xl bg-linear-to-tr from-white/10 to-white/6 p-7 backdrop-blur-sm border border-white/10 shadow-2xl hover:border-[#9fef00]/30 transform hover:scale-105 transition duration-300">
            <div className="relative h-48 rounded-2xl overflow-hidden mb-5">
              <Image
                src="/pic7.jpg"
                alt="Find matches"
                fill
                style={{ objectFit: "cover" }}
                className="absolute"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-start justify-between p-4">
                <div className="w-10 h-10 rounded-full bg-[#9fef00] text-black font-bold flex items-center justify-center text-lg shadow-lg">
                  3
                </div>
              </div>
            </div>
            <h3 className="text-white font-bold text-lg">Get results</h3>
            <p className="mt-2 text-slate-300 text-sm leading-relaxed">
              View matching products ranked by similarity. Compare prices and
              details instantly.
            </p>
          </div>
          {/* CTA Card */}
          <div className="rounded-3xl p-8 bg-linear-to-br from-white/8 to-white/4 border border-white/10 shadow-2xl hover:border-[#9fef00]/30 transition duration-300 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-white">
                Ready to try it?
              </h3>
              <p className="mt-3 text-slate-300 text-sm leading-relaxed">
                Experience AI-powered visual product search. Upload an image now
                and discover products in seconds.
              </p>
            </div>

            <div className="mt-8 flex gap-3 flex-col">
              <a
                href="#"
                className="inline-flex items-center justify-center px-6 py-3 bg-[#9fef00] text-black font-semibold rounded-lg shadow-lg shadow-[#9fef00]/40 hover:shadow-xl hover:shadow-[#9fef00]/60 transform hover:-translate-y-0.5 transition duration-200"
              >
                Upload image →
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center px-6 py-3 border border-white/20 text-slate-300 font-medium rounded-lg hover:border-white/40 hover:bg-white/5 transition duration-200"
              >
                View gallery
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Showcase;
