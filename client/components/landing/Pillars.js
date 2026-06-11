"use client";

export function Pillars() {
  const items = [
    {
      n: "01",
      title: "Focused, not infinite",
      body:
        "HistoBot only answers history. No code, no horoscopes, no advice on your tax return — which means more attention spent where you actually need it.",
    },
    {
      n: "02",
      title: "Fast where it matters",
      body:
        "Powered by Groq's LPU inference. Answers begin streaming in under a second so the conversation flows the way it would with a knowledgeable friend.",
    },
    {
      n: "03",
      title: "Built for studying",
      body:
        "Markdown formatting, copyable code snippets for sources, and a chat archive you can search. It treats reading like a long, branching session.",
    },
  ];

  return (
    <section id="pillars" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-blue-300/80">
            What it is
          </span>
          <h2 className="mt-4 font-display text-[36px] leading-[1.05] tracking-[-0.02em] text-white sm:text-[52px]">
            A history tutor with the patience
            <br />
            of a librarian and the speed
            <br />
            of{" "}
            <span className="italic bg-gradient-to-r from-blue-300 to-blue-500 bg-clip-text text-transparent">
              curiosity itself
            </span>
            .
          </h2>
        </div>

        <div className="mt-16 grid gap-12 sm:grid-cols-3 sm:gap-8">
          {items.map((it) => (
            <div key={it.n} className="border-t border-white/10 pt-6">
              <div className="font-display text-[13px] font-medium text-blue-400">{it.n}</div>
              <h3 className="mt-3 font-display text-[24px] leading-tight tracking-tight text-white">
                {it.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-gray-400">{it.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}