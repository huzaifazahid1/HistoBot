const FLASK_BASE = process.env.NEXT_PUBLIC_FLASK_URL || "http://localhost:5000";

/**
 * @param {object}   opts
 * @param {string}   opts.model           'pro' | 'lite'
 * @param {Array}    opts.messages        [{role:'user'|'assistant', content}]
 * @param {AbortSignal} opts.signal
 * @returns {AsyncGenerator<string>}      yields token deltas
 */
export async function* streamChat({ model, messages, signal }) {
  const tier = model === "lite" ? "lite" : "pro";
  const res = await fetch(`${FLASK_BASE}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages, stream: true, tier }),
    signal,
  });
  if (!res.ok || !res.body) throw new Error(`Server error ${res.status}`);
  yield* readSse(res.body, signal);
}

async function* readSse(body, signal) {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  try {
    while (true) {
      if (signal?.aborted) throw new DOMException("aborted", "AbortError");
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      let nl;
      while ((nl = buffer.indexOf("\n")) !== -1) {
        const line = buffer.slice(0, nl).trim();
        buffer = buffer.slice(nl + 1);
        if (!line.startsWith("data:")) continue;
        const payload = line.slice(5).trim();
        if (!payload) continue;
        if (payload === "[DONE]") return;
        try {
          const obj = JSON.parse(payload);
          if (obj.error) throw new Error(obj.error);
          if (obj.delta) yield obj.delta;
        } catch (err) {
          if (err.name === "AbortError") throw err;
        }
      }
    }
  } finally {
    reader.releaseLock?.();
  }
}




function stripMd(s = "") {
  return s
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#*_`>]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}