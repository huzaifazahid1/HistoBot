"use client";

import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

export function Hero({ isAuthed }) {
  return (
    <section className="relative pt-28 sm:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Tagline */}
          <div className="lg:col-span-7">
            <div className="animate-fade-up flex items-center gap-3">
              <span className="h-px w-9 bg-blue-400/40" />
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-blue-300/80">
                Vol. I — An AI for the curious
              </span>
            </div>

            <h1 className="animate-fade-up-1 mt-6 font-display text-[44px] leading-[1.02] tracking-[-0.02em] text-white sm:text-[68px] lg:text-[84px]">
              Every era,
              <br />
              <span className="italic bg-gradient-to-r from-blue-300 to-blue-500 bg-clip-text text-transparent">every</span>{" "}
              person,
              <br />
              <span className="relative inline-block">
                in conversation.
                <svg
                  className="absolute -bottom-2 left-0 h-3 w-full text-blue-400"
                  viewBox="0 0 300 12"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <path
                    d="M2 8 C 80 2, 220 12, 298 4"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="animate-fade-up-2 mt-7 max-w-xl text-[17px] leading-relaxed text-gray-400 sm:text-[18px]">
              HistoBot is a focused AI companion for history. Ask about a battle, a
              philosopher, a forgotten city — and get a clear, sourced-feeling answer
              in seconds. Built for students, teachers, and anyone who reads
              footnotes for fun.
            </p>

            <div className="animate-fade-up-3 mt-9 flex flex-wrap items-center gap-3">
              <Link
                href={isAuthed ? "/chat" : "/auth/signup"}
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-3 text-[14px] font-medium text-white shadow-lg shadow-blue-600/30 transition hover:from-blue-400 hover:to-blue-500"
              >
                {isAuthed ? "Open the chat" : "Begin reading"}
                <FiArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              
               <a href="#how"
                className="rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 text-[14px] font-medium text-gray-200 backdrop-blur-sm transition hover:border-white/25 hover:bg-white/[0.06]"
              >
                See how it works
              </a>
            </div>

            <div className="animate-fade-up-4 mt-10 flex items-center gap-6 text-[12px] text-gray-400">
              <BadgeStat n="3000+" label="years covered" />
              <span className="h-4 w-px bg-white/15" />
              <BadgeStat n="<1s" label="time-to-first-token" />
              <span className="h-4 w-px bg-white/15" />
              <BadgeStat n="0" label="cost to start" />
            </div>
          </div>

          {/* Right: Specimen card */}
          <div className="lg:col-span-5">
            <SpecimenCard />
          </div>
        </div>
      </div>

     
    </section>
  );
}

function BadgeStat({ n, label }) {
  return (
    <div>
      <div className="font-display text-[20px] font-semibold leading-none text-white">{n}</div>
      <div className="mt-0.5 text-[11px] uppercase tracking-wider text-gray-500">{label}</div>
    </div>
  );
}

function SpecimenCard() {
  return (
    <div className="animate-fade-up-2 relative">
      {/* Stamp */}
      <div className="absolute -top-3 right-6 z-10 rotate-[8deg] rounded-sm border-2 border-blue-400/60 bg-gray-950 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-blue-300 shadow-lg shadow-blue-500/10">
        Live preview
      </div>

      {/* Glow underneath */}
      <div className="absolute -inset-4 -z-10 rounded-[24px] bg-gradient-to-br from-blue-500/20 via-blue-600/5 to-transparent blur-2xl" />

      <div className="rounded-[20px] border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] backdrop-blur-xl">
        {/* User question */}
        <div className="flex justify-end">
          <div className="max-w-[85%] rounded-2xl rounded-tr-md bg-gradient-to-br from-blue-500 to-blue-600 px-4 py-2.5 text-[14px] text-white shadow-md">
            Why did the Library of Alexandria really decline?
          </div>
        </div>

        {/* Bot reply */}
        <div className="mt-4 flex gap-3">
          <div className="flex h-8 w-8 flex-none items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-blue-500/20 to-blue-700/20 font-display text-[13px] font-semibold text-blue-300">
            H
          </div>
          <div className="flex-1 rounded-2xl rounded-tl-md border border-white/5 bg-white/[0.03] px-4 py-3 text-[14px] leading-relaxed text-gray-200">
            <p className="m-0">
              Forget the single dramatic fire — the Library faded across{" "}
              <em className="font-display italic text-blue-300">three centuries</em>.
            </p>
            <p className="mt-2.5 m-0">
              Caesar s harbor blaze in <strong className="text-white">48 BCE</strong> singed the
              warehouses. Aurelian s siege of <strong className="text-white">272 CE</strong> took the
              quarter that housed it. By Theophilus decrees in{" "}
              <strong className="text-white">391 CE</strong>, the institution had already…
            </p>
            <span className="mt-2 inline-block h-3 w-[2px] animate-pulse bg-blue-400 align-middle" />
          </div>
        </div>

        {/* Composer faux */}
        <div className="mt-4 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_6px_rgba(96,165,250,0.6)]" />
          <span className="text-[13px] text-gray-500">Ask anything about history…</span>
        </div>
      </div>

      {/* Floating annotation */}
      <div className="absolute -left-4 top-20 hidden rotate-[-6deg] rounded-md border border-white/10 bg-gray-900 px-3 py-1.5 text-[10px] font-medium text-gray-300 shadow-lg sm:block">
        ↳ streams in real time
      </div>
    </div>
  );
}
