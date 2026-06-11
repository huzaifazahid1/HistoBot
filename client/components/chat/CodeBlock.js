"use client";

import { useEffect, useState } from "react";
import { FiCheck, FiCopy } from "react-icons/fi";

let highlighterPromise = null;
async function getHighlighter() {
  if (!highlighterPromise) {
    highlighterPromise = import("shiki").then((shiki) =>
      shiki.createHighlighter({
        themes: ["github-dark-dimmed"],
        langs: [
          "javascript", "typescript", "tsx", "jsx", "json", "bash",
          "python", "html", "css", "markdown", "sql", "yaml",
        ],
      })
    );
  }
  return highlighterPromise;
}

export function CodeBlock({ language = "text", children }) {
  const [html, setHtml] = useState("");
  const [copied, setCopied] = useState(false);
  const code = String(children);
  const lang = (language || "text").toLowerCase();

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const hl = await getHighlighter();
        const supported = hl.getLoadedLanguages().includes(lang);
        const out = hl.codeToHtml(code, {
          lang: supported ? lang : "text",
          theme: "github-dark-dimmed",
        });
        if (!cancelled) setHtml(out);
      } catch {
        if (!cancelled) setHtml("");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [code, lang]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  return (
    <div className="my-3 overflow-hidden rounded-xl border border-white/10 bg-[#1a1f2b]">
      <div className="flex items-center justify-between border-b border-white/5 px-3 py-1.5 text-xs">
        <span className="font-mono text-gray-400">{lang}</span>
        <button
          type="button"
          onClick={copy}
          className="flex items-center gap-1.5 rounded-md px-2 py-1 text-gray-300 transition hover:bg-white/10"
          aria-label="Copy code"
        >
          {copied ? <FiCheck className="h-3.5 w-3.5" /> : <FiCopy className="h-3.5 w-3.5" />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      {html ? (
        <div
          className="overflow-x-auto px-4 py-3 text-[13px] leading-relaxed [&_pre]:!bg-transparent"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      ) : (
        <pre className="overflow-x-auto px-4 py-3 text-[13px] leading-relaxed">
          <code>{code}</code>
        </pre>
      )}
    </div>
  );
}