"use client";

import { PROMPT_SUGGESTIONS } from "../../constants/predefinedPrompts";

export function PromptSuggestions({ onPick }) {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {PROMPT_SUGGESTIONS.map((p) => (
        <button
          key={p.label}
          type="button"
          onClick={() => onPick(p.prompt)}
          className="group flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-3 text-left transition hover:border-blue-500/30 hover:bg-white/[0.06]"
        >
          <span className="text-lg">{p.icon}</span>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-medium text-white">{p.label}</div>
            <div className="mt-0.5 truncate text-xs text-gray-400 group-hover:text-gray-300">
              {p.prompt}
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}