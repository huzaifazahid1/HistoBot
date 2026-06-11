"use client";

import { useEffect, useRef, useState } from "react";
import { FiMoreHorizontal, FiTrash2 } from "react-icons/fi";
import { chatTimestamp } from "../../services/chatService";

function relativeTime(date) {
  if (!date) return "";
  const diff = (Date.now() - date.getTime()) / 1000;
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
  if (diff < 86400 * 7) return `${Math.floor(diff / 86400)}d`;
  return date.toLocaleDateString();
}

export function ChatListItem({ chat, active, onSelect, onDelete }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e) => {
      if (!ref.current?.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [menuOpen]);

  const ts = chatTimestamp(chat.updatedAt);

  return (
    <li ref={ref} className="relative">
      <button
        type="button"
        onClick={onSelect}
        className={`group flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left transition ${
          active ? "bg-blue-500/15 text-blue-200" : "text-gray-300 hover:bg-white/[0.04]"
        }`}
      >
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-medium">{chat.title || "New chat"}</div>
          <div className="truncate text-[11px] text-gray-500">{relativeTime(ts)}</div>
        </div>
        <span
          role="button"
          tabIndex={0}
          onClick={(e) => {
            e.stopPropagation();
            setMenuOpen((v) => !v);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              e.stopPropagation();
              setMenuOpen((v) => !v);
            }
          }}
          className={`flex h-7 w-7 flex-none items-center justify-center rounded-md text-gray-400 transition ${
            menuOpen ? "bg-white/5 text-white opacity-100" : "opacity-0 hover:bg-white/5 hover:text-white group-hover:opacity-100"
          }`}
          aria-label="Chat options"
        >
          <FiMoreHorizontal className="h-4 w-4" />
        </span>
      </button>

      {menuOpen && (
        <div className="absolute right-2 top-full z-30 mt-1 w-44 overflow-hidden rounded-lg border border-white/10 bg-gray-900/95 shadow-2xl backdrop-blur-md">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              if (window.confirm("Delete this chat? This can't be undone.")) onDelete();
            }}
            className="flex w-full items-center gap-2 px-3 py-2 text-sm text-red-400 hover:bg-white/5"
          >
            <FiTrash2 className="h-4 w-4" />
            Delete chat
          </button>
        </div>
      )}
    </li>
  );
}