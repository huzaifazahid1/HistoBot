"use client";

import {
  FiBookOpen,
  FiClock,
  FiCommand,
  FiCpu,
  FiMessageSquare,
  FiMic,
} from "react-icons/fi";

const FEATURES = [
  {
    icon: FiCpu,
    title: "Two model tiers",
    body:
      "Pro (Llama 3.3 70B) for depth. Lite (Llama 3.1 8B) for speed. Switch mid-conversation; the chat keeps its memory.",
    span: "lg:col-span-2",
  },
  {
    icon: FiMessageSquare,
    title: "Streaming replies",
    body:
      "Words appear as the model thinks. Stop a reply mid-stream if it's heading the wrong way.",
  },
  {
    icon: FiBookOpen,
    title: "Markdown that reads",
    body:
      "Headings, lists, tables, italics for foreign words — formatted the way a textbook would lay it out.",
  },
  {
    icon: FiClock,
    title: "Searchable archive",
    body:
      "Every chat is saved to your account, auto-titled, and searchable from the sidebar.",
    span: "lg:col-span-2",
  },
  {
    icon: FiMic,
    title: "Voice input",
    body: "Tap the mic and ask. Optional, off by default.",
  },
  {
    icon: FiCommand,
    title: "Mobile-native",
    body: "Drawer sidebar, sticky composer, dynamic viewport height. Built for phones first.",
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-28 sm:py-36">
      {/* Subtle section glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-blue-300/80">
              Capabilities
            </span>
            <h2 className="mt-4 font-display text-[36px] leading-[1.05] tracking-[-0.02em] text-white sm:text-[52px]">
              Modest list.
              <br />
              <span className="italic bg-gradient-to-r from-blue-300 to-blue-500 bg-clip-text text-transparent">
                Done well.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-gray-400">
            We didn t build a Swiss Army knife. We built six things and made each
            of them feel inevitable.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-[20px] border border-white/10 bg-white/5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className={`group relative flex flex-col gap-3 bg-gray-950/60 p-7 backdrop-blur-sm transition-colors hover:bg-gray-900/80 ${
                f.span || ""
              }`}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-blue-500/10 text-blue-300 transition-all group-hover:border-blue-400/30 group-hover:bg-blue-500/20">
                <f.icon className="h-4 w-4" />
              </div>
              <h3 className="font-display text-[22px] leading-tight tracking-tight text-white">
                {f.title}
              </h3>
              <p className="text-[14.5px] leading-relaxed text-gray-400">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}