"use client";

const STEPS = [
  {
    n: "I",
    title: "Sign in",
    body:
      "Email or Google. Your chats sync to your account so you can pick up on any device.",
  },
  {
    n: "II",
    title: "Ask the question",
    body:
      "Type a topic, paste a quote, or pick a starter prompt. HistoBot streams an answer in real time.",
  },
  {
    n: "III",
    title: "Keep digging",
    body:
      "Follow-ups, clarifications, tangents — the assistant remembers context within a chat. Branch into a new chat any time.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-blue-300/80">
            How it works
          </span>
          <h2 className="mt-4 font-display text-[36px] leading-[1.05] tracking-[-0.02em] text-white sm:text-[52px]">
            Three acts, no setup.
          </h2>
        </div>

        <ol className="mt-16 grid gap-10 sm:grid-cols-3 sm:gap-6">
          {STEPS.map((s, i) => (
            <li key={s.n} className="relative">
              <div className="flex items-baseline gap-4">
                <span className="font-display text-[68px] leading-none bg-gradient-to-br from-blue-300 to-blue-500 bg-clip-text text-transparent">
                  {s.n}
                </span>
                {i < STEPS.length - 1 && (
                  <span className="hidden h-px flex-1 bg-gradient-to-r from-white/20 to-transparent sm:block" />
                )}
              </div>
              <h3 className="mt-5 font-display text-[24px] leading-tight tracking-tight text-white">
                {s.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-gray-400">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}