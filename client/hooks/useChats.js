"use client";

import { useCallback, useEffect, useState } from "react";
import { listChats, removeChat } from "../services/chatService";

export function useChats(userId) {
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    try {
      setChats(await listChats(userId));
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const upsertLocal = useCallback((chat) => {
    setChats((prev) => {
      const i = prev.findIndex((c) => c.id === chat.id);
      if (i === -1) return [chat, ...prev];
      const next = [...prev];
      next[i] = { ...next[i], ...chat };
      return next;
    });
  }, []);

  const removeLocal = useCallback(async (chatId) => {
    setChats((prev) => prev.filter((c) => c.id !== chatId));
    await removeChat(chatId);
  }, []);

  return { chats, loading, refresh, upsertLocal, removeLocal };
}