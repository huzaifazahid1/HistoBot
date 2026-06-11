"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FiLogOut, FiPlus, FiX } from "react-icons/fi";
import { ChatList } from "./ChatList";

export function Sidebar({
  open,
  isMobile,
  onClose,
  onNewChat,
  onSignOut,
  chats,
  activeChatId,
  onSelectChat,
  onDeleteChat,
}) {
  const content = (
    <aside className="flex h-full w-72 flex-col border-r border-white/5 bg-gray-950/95 backdrop-blur-xl">
      <div className="flex items-center justify-between px-4 pb-3 pt-[max(env(safe-area-inset-top),12px)]">
        <h2 className="bg-gradient-to-r from-blue-300 to-blue-500 bg-clip-text text-lg font-semibold tracking-tight text-transparent">
          HistoBot
        </h2>
        {isMobile && (
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 hover:bg-white/5 hover:text-white"
            aria-label="Close menu"
          >
            <FiX className="h-5 w-5" />
          </button>
        )}
      </div>

      <div className="px-3 pb-3">
        <button
          type="button"
          onClick={onNewChat}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-2.5 text-sm font-medium text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-500"
        >
          <FiPlus className="h-4 w-4" />
          New chat
        </button>
      </div>

      <ChatList
        chats={chats}
        activeChatId={activeChatId}
        onSelect={onSelectChat}
        onDelete={onDeleteChat}
      />

      <div className="border-t border-white/5 px-3 py-3 pb-[max(env(safe-area-inset-bottom),12px)]">
        <button
          type="button"
          onClick={onSignOut}
          className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-gray-400 transition hover:bg-white/5 hover:text-white"
        >
          <FiLogOut className="h-4 w-4" />
          Sign out
        </button>
      </div>
    </aside>
  );

  if (!isMobile) {
    return (
      <div
        className={`flex-none transition-[width] duration-300 ${
          open ? "w-72" : "w-0 overflow-hidden"
        }`}
      >
        {content}
      </div>
    );
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            key="drawer"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed inset-y-0 left-0 z-50"
          >
            {content}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}