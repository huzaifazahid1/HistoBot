"use client";

import { useEffect, useRef, useState } from "react";
import { FiLogOut, FiSettings } from "react-icons/fi";

export function ProfileMenu({ user, onOpenSettings, onSignOut }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const initial =
    user?.displayName?.[0]?.toUpperCase() ||
    user?.email?.[0]?.toUpperCase() ||
    "?";

  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (!ref.current?.contains(e.target)) setOpen(false);
    };
    const esc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", handler);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-700 text-sm font-semibold text-white shadow-md transition hover:opacity-90"
        aria-label="Profile"
      >
        {initial}
      </button>
      {open && (
        <div className="absolute right-0 top-full z-30 mt-1.5 w-52 overflow-hidden rounded-lg border border-white/10 bg-gray-900/95 shadow-2xl backdrop-blur-md">
          <div className="border-b border-white/5 px-3 py-2.5">
            <div className="truncate text-sm font-medium text-white">
              {user?.displayName || "Account"}
            </div>
            <div className="truncate text-xs text-gray-400">{user?.email}</div>
          </div>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onOpenSettings();
            }}
            className="flex w-full items-center gap-2 px-3 py-2 text-sm text-gray-200 transition hover:bg-white/5"
          >
            <FiSettings className="h-4 w-4" />
            Settings
          </button>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onSignOut();
            }}
            className="flex w-full items-center gap-2 px-3 py-2 text-sm text-red-400 transition hover:bg-white/5"
          >
            <FiLogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}