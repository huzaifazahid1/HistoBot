"use client";

import { useEffect, useRef, useState } from "react";
import { FiChevronDown } from "react-icons/fi";

const MODELS = [
  { id: "pro",  label: "HistoBot Pro",  desc: "Llama 3.3 70B · best answers" },
  { id: "lite", label: "HistoBot Lite", desc: "Llama 3.1 8B · ultra fast" },
];

export function ModelSwitch({ model, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = MODELS.find((m) => m.id === model) ?? MODELS[0];

  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (!ref.current?.contains(e.target)) setOpen(false);
    };
    const esc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", handler);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 rounded-lg border border-white/5 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-gray-200 transition hover:bg-white/[0.08] sm:text-sm"
      >
        <span className="hidden sm:inline">{current.label}</span>
        <span className="sm:hidden">{current.id === "flask" ? "Pro" : "Lite"}</span>
        <FiChevronDown className={`h-3.5 w-3.5 transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="absolute right-0 top-full z-30 mt-1.5 w-56 overflow-hidden rounded-lg border border-white/10 bg-gray-900/95 shadow-2xl backdrop-blur-md">
          {MODELS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                onChange(m.id);
                setOpen(false);
              }}
              className={`flex w-full flex-col items-start gap-0.5 px-3 py-2 text-left transition ${
                m.id === model ? "bg-blue-500/15" : "hover:bg-white/5"
              }`}
            >
              <span className={`text-sm ${m.id === model ? "text-blue-300" : "text-white"}`}>
                {m.label}
              </span>
              <span className="text-[11px] text-gray-500">{m.desc}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}