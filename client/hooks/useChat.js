"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { streamChat } from "../services/aiservice";
import {
  createChat,
  saveMessages,
  setTitle,
  suggestTitle
} from "../services/chatService";

const CONTEXT_WINDOW = 10; // last N messages sent to the model

const uid = () =>
  typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export function useChat({ userId, model, onChatPersisted, onTitleUpdate }) {
  const [activeChatId, setActiveChatId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState(null);
  const abortRef = useRef(null);

  /** Start a brand new (in-memory) chat. Nothing is written to Firebase
   *  until the user actually sends a message. */
  const startNew = useCallback(() => {
    abortRef.current?.abort();
    setActiveChatId(null);
    setMessages([]);
    setError(null);
    setStreaming(false);
  }, []);

  /** Open an existing chat from history. */
  const openChat = useCallback(({ id, messages: msgs }) => {
    abortRef.current?.abort();
    setActiveChatId(id);
    setMessages(msgs || []);
    setError(null);
    setStreaming(false);
  }, []);

  /** Stop generation. */
  const stop = useCallback(() => {
    abortRef.current?.abort();
  }, []);

  const send = useCallback(
    async (content) => {
      const text = content?.trim();
      if (!text || streaming || !userId) return;

      setError(null);

      const userMsg = {
        id: uid(),
        role: "user",
        content: text,
        createdAt: Date.now(),
      };
      const assistantMsg = {
        id: uid(),
        role: "assistant",
        content: "",
        createdAt: Date.now(),
        streaming: true,
      };

      // Optimistic update
      const baseline = [...messages, userMsg];
      setMessages([...baseline, assistantMsg]);
      setStreaming(true);

      // Persist a chat row on FIRST message only
      let chatId = activeChatId;
      const isFirstMessage = !chatId;
      if (isFirstMessage) {
        try {
          chatId = await createChat(userId, baseline);
          setActiveChatId(chatId);
          onChatPersisted?.({
            id: chatId,
            userId,
            title: "New chat",
            messages: baseline,
            createdAt: new Date(),
            updatedAt: new Date(),
          });
        } catch (e) {
          setStreaming(false);
          setMessages((m) => m.filter((x) => x.id !== assistantMsg.id));
          setError("Couldn't create chat. Check your connection.");
          return;
        }
      }

      const ctx = baseline.slice(-CONTEXT_WINDOW).map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const ctrl = new AbortController();
      abortRef.current = ctrl;

      let accumulated = "";
      try {
        for await (const delta of streamChat({
          model,
          messages: ctx,
          signal: ctrl.signal,
        })) {
          accumulated += delta;
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMsg.id ? { ...m, content: accumulated } : m
            )
          );
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
          accumulated =
            accumulated || "_The connection dropped. Please try again._";
        }
      } finally {
        const finalAssistant = {
          ...assistantMsg,
          content: accumulated,
          streaming: false,
        };
        const finalMessages = [...baseline, finalAssistant];
        setMessages(finalMessages);
        setStreaming(false);
        abortRef.current = null;

        // Persist
        if (chatId) {
          saveMessages(chatId, finalMessages).catch(() => {});
          // Auto-title after first exchange only
          if (isFirstMessage) {
            suggestTitle(finalMessages).then((title) => {
              setTitle(chatId, title).catch(() => {});
              onTitleUpdate?.(chatId, title);
            });
          }
        }
      }
    },
    [activeChatId, messages, model, onChatPersisted, onTitleUpdate, streaming, userId]
  );

  // Cancel stream when user navigates away
  useEffect(() => () => abortRef.current?.abort(), []);

  return {
    activeChatId,
    messages,
    streaming,
    error,
    startNew,
    openChat,
    send,
    stop,
  };
}