"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import { useChat } from "../../hooks/useChat";
import { useChats } from "../../hooks/useChats";
import { Sidebar } from "../../components/chat/Sidebar";
import { TopBar } from "../../components/chat/TopBar";
import { Welcome } from "../../components/chat/Welcome";
import { MessageList } from "../../components/chat/MessageList";
import { Composer } from "../../components/chat/Composer";
import { Settings, PREFERRED_MODEL_KEY } from "../../components/chat/Settings";

export default function ChatPage() {
  const router = useRouter();
  const { user, logout } = useAuth();

  const [isMobile, setIsMobile] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [model, setModel] = useState("pro");

  // Auth gate
  useEffect(() => {
    if (!user) router.push("/");
  }, [user, router]);

  // Persisted model preference
 useEffect(() => {
  try {
    const saved = localStorage.getItem(PREFERRED_MODEL_KEY);
    if (saved === "pro" || saved === "lite") setModel(saved);
  } catch {}
}, []);

  // Mobile detection
  useEffect(() => {
    const onResize = () => {
      const m = window.innerWidth < 768;
      setIsMobile(m);
      setSidebarOpen(!m);
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const { chats, upsertLocal, removeLocal, refresh } = useChats(user?.uid);

  const handleChatPersisted = useCallback(
    (chat) => upsertLocal(chat),
    [upsertLocal]
  );
  const handleTitleUpdate = useCallback(
    (id, title) => upsertLocal({ id, title }),
    [upsertLocal]
  );

  const {
    activeChatId,
    messages,
    streaming,
    error,
    startNew,
    openChat,
    send,
    stop,
  } = useChat({
    userId: user?.uid,
    model,
    onChatPersisted: handleChatPersisted,
    onTitleUpdate: handleTitleUpdate,
  });

  // Always start with a fresh empty chat — no auto-resume
  // (Selecting from sidebar is the explicit way to open old chats)

  const onSelectChat = useCallback(
    (id) => {
      const chat = chats.find((c) => c.id === id);
      if (chat) openChat({ id: chat.id, messages: chat.messages });
      if (isMobile) setSidebarOpen(false);
    },
    [chats, isMobile, openChat]
  );

  const onNewChat = useCallback(() => {
    startNew();
    if (isMobile) setSidebarOpen(false);
  }, [isMobile, startNew]);

  const onDeleteChat = useCallback(
    async (id) => {
      await removeLocal(id);
      if (id === activeChatId) startNew();
    },
    [activeChatId, removeLocal, startNew]
  );

  const onSendFromComposer = useCallback(
    (text) => {
      send(text);
    },
    [send]
  );

  const onLogout = async () => {
    try {
      await logout();
    } finally {
      router.push("/");
    }
  };

  if (!user) return null;

  const activeTitle =
    chats.find((c) => c.id === activeChatId)?.title || "HistoBot";

  return (
    <div className="flex h-[100dvh] w-full overflow-hidden bg-gray-950 text-white">
      <Sidebar
        open={sidebarOpen}
        isMobile={isMobile}
        onClose={() => setSidebarOpen(false)}
        onNewChat={onNewChat}
        onSignOut={onLogout}
        chats={chats}
        activeChatId={activeChatId}
        onSelectChat={onSelectChat}
        onDeleteChat={onDeleteChat}
      />

      <main className="relative flex min-w-0 flex-1 flex-col">
        <TopBar
          onToggleSidebar={() => setSidebarOpen((v) => !v)}
          model={model}
          onModelChange={setModel}
          user={user}
          onOpenSettings={() => setSettingsOpen(true)}
          onSignOut={onLogout}
          title={messages.length ? activeTitle : "HistoBot"}
        />

        {messages.length === 0 ? (
          <Welcome onPick={onSendFromComposer} />
        ) : (
          <MessageList
            messages={messages}
            userInitial={
              user.displayName?.[0]?.toUpperCase() || user.email?.[0]?.toUpperCase()
            }
          />
        )}

        {error && (
          <div className="mx-auto w-full max-w-3xl px-4">
            <div className="rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-xs text-red-200">
              {error}
            </div>
          </div>
        )}

        <Composer
          onSend={onSendFromComposer}
          onStop={stop}
          streaming={streaming}
          disabled={!user}
        />
      </main>

      <AnimatePresence>
        {settingsOpen && (
          <Settings
            user={user}
            model={model}
            onModelChange={setModel}
            onClose={() => setSettingsOpen(false)}
            onSignOut={onLogout}
          />
        )}
      </AnimatePresence>
    </div>
  );
}