"use client";

import { useState } from "react";
import { FiMessageSquare, FiSearch } from "react-icons/fi";
import { ChatListItem } from "./ChatListItem";

export function ChatList({ chats, activeChatId, onSelect, onDelete }) {
  const [q, setQ] = useState("");
  const filtered = q
    ? chats.filter((c) => c.title?.toLowerCase().includes(q.toLowerCase()))
    : chats;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="px-3 pb-2">
        <div className="relative">
          <FiSearch className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search chats"
            className="w-full rounded-lg border border-white/5 bg-white/[0.03] py-1.5 pl-8 pr-3 text-sm text-white placeholder-gray-500 outline-none focus:border-blue-500/40"
          />
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-2">
        {chats.length === 0 ? (
          <EmptyHistory />
        ) : filtered.length === 0 ? (
          <p className="px-3 py-6 text-center text-xs text-gray-500">
            No chats match "{q}".
          </p>
        ) : (
          <ul className="space-y-0.5">
            {filtered.map((chat) => (
              <ChatListItem
                key={chat.id}
                chat={chat}
                active={chat.id === activeChatId}
                onSelect={() => onSelect(chat.id)}
                onDelete={() => onDelete(chat.id)}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function EmptyHistory() {
  return (
    <div className="px-3 py-8 text-center">
      <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/10">
        <FiMessageSquare className="h-4 w-4 text-blue-400" />
      </div>
      <p className="text-xs text-gray-400">No chats yet — start one above.</p>
    </div>
  );
}