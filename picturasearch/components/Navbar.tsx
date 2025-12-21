import React from "react";

type Props = {};

export default function Navbar({}: Props) {
  return (
    <div role="banner" className="sticky top-0 z-50 w-full">
      <div className="backdrop-blur-md bg-black/40 border-b border-white/10 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a
            href="/"
            className="flex items-center gap-3 hover:opacity-80 transition"
          >
            <div className="w-10 h-10 rounded-lg bg-linear-to-tr from-[#9fef00] to-[#7bd000] flex items-center justify-center text-black font-bold text-lg shadow-lg shadow-[#9fef00]/30">
              P
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-white font-bold text-sm md:text-base">
                PicturaSearch
              </span>
              <span className="text-xs text-slate-400 -mt-0.5">
                AI visual search
              </span>
            </div>
          </a>

          <nav
            className="hidden md:flex items-center gap-8"
            aria-label="Main navigation"
          >
            <a className="text-slate-300 text-sm hover:text-[#9fef00] transition duration-200 font-medium">
              Pricing
            </a>
            <a className="text-slate-300 text-sm hover:text-[#9fef00] transition duration-200 font-medium">
              Docs
            </a>
            <a className="text-slate-300 text-sm hover:text-[#9fef00] transition duration-200 font-medium">
              Blog
            </a>
            <div className="h-6 w-px bg-white/10"></div>
            <a
              href="#"
              className="inline-flex items-center px-5 py-2.5 bg-[#9fef00] text-black font-semibold rounded-lg shadow-lg shadow-[#9fef00]/40 hover:shadow-xl hover:shadow-[#9fef00]/60 transform hover:-translate-y-0.5 transition duration-200 text-sm"
            >
              Get started
            </a>
          </nav>

          <div className="md:hidden">
            <button
              aria-label="Open menu"
              className="inline-flex items-center px-3 py-2 bg-white/10 hover:bg-white/15 text-white rounded-md transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M3 5h14a1 1 0 010 2H3a1 1 0 010-2zm0 4h14a1 1 0 010 2H3a1 1 0 010-2zm0 4h14a1 1 0 010 2H3a1 1 0 010-2z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
