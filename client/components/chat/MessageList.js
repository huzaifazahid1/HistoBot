"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { FiArrowDown } from "react-icons/fi";
import { Message } from "./Message";

const NEAR_BOTTOM_PX = 96;

export function MessageList({ messages, userInitial }) {
  const scrollerRef = useRef(null);
  const endRef = useRef(null);
  const [pinned, setPinned] = useState(true);

  // Track whether user is near the bottom
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const onScroll = () => {
      const dist = el.scrollHeight - el.scrollTop - el.clientHeight;
      setPinned(dist < NEAR_BOTTOM_PX);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-scroll only if pinned
  useLayoutEffect(() => {
    if (pinned) endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, pinned]);

  const jumpDown = () =>
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });

  return (
    <div className="relative flex-1 overflow-hidden">
      <div
        ref={scrollerRef}
        className="absolute inset-0 overflow-y-auto overscroll-contain px-4 pb-6 pt-4 sm:px-6"
      >
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-5">
          {messages.map((m) => (
            <Message key={m.id} message={m} userInitial={userInitial} />
          ))}
          <div ref={endRef} />
        </div>
      </div>

      {!pinned && (
        <button
          type="button"
          onClick={jumpDown}
          className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/10 bg-gray-900/80 px-3 py-1.5 text-xs text-gray-200 shadow-lg backdrop-blur-md transition hover:bg-gray-800"
        >
          <FiArrowDown className="h-3.5 w-3.5" />
          Jump to latest
        </button>
      )}
    </div>
  );
}