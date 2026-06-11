"use client";

import { useState } from "react";
import { FiMinus, FiPlus } from "react-icons/fi";

const FAQS = [
  {
    q: "Is HistoBot really free?",
    a: "Yes. It runs on free-tier inference from Groq, which gives generous limits for personal use. There's no paywall and no card required.",
  },
  {
    q: "Will it answer non-history questions?",
    a: "On purpose, no. Try to ask about code or stock tips and HistoBot politely redirects you. The constraint is what makes the answers good.",
  },
  {
    q: "Where do my chats live?",
    a: "Your chats are saved to your Firebase account. You can delete any chat from the sidebar at any time.",
  },
  {
    q: "Can I trust the answers?",
    a: "Treat it like a smart, fast study partner — not a peer-reviewed journal. It's accurate on well-documented topics and flags contested ones, but always verify if the stakes are high.",
  },
  {
    q: "Does it work on mobile?",
    a: "It was designed for mobile first — sticky composer, drawer sidebar, safe-area handling. The layout adapts cleanly to desktop too.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-blue-300/80">
          FAQ
        </span>
        <h2 className="mt-4 font-display text-[36px] leading-[1.05] tracking-[-0.02em] text-white sm:text-[52px]">
          Honest answers
          <br />
          to the obvious questions.
        </h2>

        <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-[19px] leading-snug text-white sm:text-[22px]">
                    {f.q}
                  </span>
                  <span
                    className={`flex h-9 w-9 flex-none items-center justify-center rounded-full border transition ${
                      isOpen
                        ? "border-blue-400/30 bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-600/20"
                        : "border-white/10 text-gray-400"
                    }`}
                  >
                    {isOpen ? <FiMinus className="h-4 w-4" /> : <FiPlus className="h-4 w-4" />}
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl text-[15px] leading-relaxed text-gray-400">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}