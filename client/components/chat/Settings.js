"use client";

import { motion } from "framer-motion";
import { FiLogOut, FiX } from "react-icons/fi";

const MODEL_KEY = "histobot.preferred_model";

export function Settings({ user, model, onModelChange, onClose, onSignOut }) {
  const persistModel = (next) => {
    onModelChange(next);
    try {
      localStorage.setItem(MODEL_KEY, next);
    } catch {}
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
    >
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md overflow-hidden rounded-t-2xl border border-white/10 bg-gray-950 shadow-2xl sm:rounded-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
          <h2 className="text-base font-semibold text-white">Settings</h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 hover:bg-white/5 hover:text-white"
            aria-label="Close"
          >
            <FiX className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 p-5">
          <section>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
              Account
            </h3>
            <div className="rounded-xl border border-white/5 bg-white/[0.03] p-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-700 font-semibold text-white">
                  {user?.displayName?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || "?"}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium text-white">
                    {user?.displayName || "Anonymous"}
                  </div>
                  <div className="truncate text-xs text-gray-400">{user?.email}</div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
              Default model
            </h3>
            <div className="rounded-xl border border-white/5 bg-white/[0.03] p-1">
              {[
                { id: "pro",  label: "HistoBot Pro",  desc: "Llama 3.3 70B via Groq — best answers" },
                { id: "lite", label: "HistoBot Lite", desc: "Llama 3.1 8B via Groq — ultra fast" },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => persistModel(m.id)}
                  className={`flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition ${
                    model === m.id ? "bg-blue-500/15" : "hover:bg-white/5"
                  }`}
                >
                  <span
                    className={`mt-1.5 h-2 w-2 flex-none rounded-full ${
                      model === m.id ? "bg-blue-400" : "bg-gray-600"
                    }`}
                  />
                  <span className="min-w-0 flex-1">
                    <span className={`block text-sm ${model === m.id ? "text-blue-200" : "text-white"}`}>
                      {m.label}
                    </span>
                    <span className="block text-xs text-gray-400">{m.desc}</span>
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>

        <div className="border-t border-white/5 p-4">
          <button
            type="button"
            onClick={onSignOut}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-white/5 py-2.5 text-sm text-gray-200 transition hover:bg-white/10"
          >
            <FiLogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export const PREFERRED_MODEL_KEY = MODEL_KEY;