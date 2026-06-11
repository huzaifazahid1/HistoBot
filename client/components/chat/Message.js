"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FiCheck, FiCopy, FiUser } from "react-icons/fi";
import Image from "next/image";
import { Markdown } from "./Markdown";

function timeLabel(ts) {
  if (!ts) return "";
  return new Date(ts).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function Message({ message, userInitial }) {
  const isUser = message.role === "user";
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18 }}
      className={`group flex w-full gap-3 ${isUser ? "flex-row-reverse" : ""}`}
    >
      <Avatar isUser={isUser} userInitial={userInitial} />
      <div className={`flex min-w-0 max-w-[85%] flex-col ${isUser ? "items-end" : "items-start"}`}>
        <div
          className={
            isUser
              ? "rounded-2xl rounded-tr-md bg-gradient-to-br from-blue-600 to-blue-700 px-4 py-2.5 text-white shadow-md"
              : "rounded-2xl rounded-tl-md border border-white/5 bg-white/[0.04] px-4 py-3 text-gray-100 backdrop-blur-sm"
          }
        >
          {isUser ? (
            <p className="whitespace-pre-wrap break-words leading-relaxed">{message.content}</p>
          ) : message.content ? (
            <Markdown>{message.content}</Markdown>
          ) : (
            <span className="inline-flex h-5 items-center gap-1">
              <Dot delay={0} />
              <Dot delay={0.15} />
              <Dot delay={0.3} />
            </span>
          )}
          {message.streaming && message.content && (
            <span className="ml-1 inline-block h-4 w-[2px] animate-pulse bg-blue-300 align-middle" />
          )}
        </div>
        <div className={`mt-1 flex items-center gap-2 text-[11px] text-gray-500 ${isUser ? "" : "pl-1"}`}>
          <span>{timeLabel(message.createdAt)}</span>
          {!isUser && message.content && !message.streaming && (
            <button
              type="button"
              onClick={copy}
              className="flex items-center gap-1 rounded px-1.5 py-0.5 opacity-0 transition hover:bg-white/5 group-hover:opacity-100"
              aria-label="Copy message"
            >
              {copied ? <FiCheck className="h-3 w-3" /> : <FiCopy className="h-3 w-3" />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function Avatar({ isUser, userInitial }) {
  if (isUser) {
    return (
      <div className="mt-1 flex h-8 w-8 flex-none items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-700 text-sm font-semibold text-white">
        {userInitial || <FiUser className="h-4 w-4" />}
      </div>
    );
  }
  return (
    <div className="mt-1 h-8 w-8 flex-none overflow-hidden rounded-full ring-1 ring-white/10">
      <Image src="/bot1.png" alt="HistoBot" width={32} height={32} className="h-8 w-8 object-cover" />
    </div>
  );
}

function Dot({ delay }) {
  return (
    <span
      className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400"
      style={{ animationDelay: `${delay}s` }}
    />
  );
}