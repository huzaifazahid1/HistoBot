"use client";

import { FiMenu } from "react-icons/fi";
import { ModelSwitch } from "./ModelSwitch";
import { ProfileMenu } from "./ProfileMenu";

export function TopBar({
  onToggleSidebar,
  model,
  onModelChange,
  user,
  onOpenSettings,
  onSignOut,
  title,
}) {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b border-white/5 bg-gray-950/80 px-3 backdrop-blur-xl pt-[max(env(safe-area-inset-top),0px)] sm:px-4">
      <div className="flex h-14 min-w-0 items-center gap-2">
        <button
          type="button"
          onClick={onToggleSidebar}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-300 hover:bg-white/5 hover:text-white"
          aria-label="Toggle menu"
        >
          <FiMenu className="h-5 w-5" />
        </button>
        <h1 className="truncate text-sm font-medium text-white sm:text-base">{title || "HistoBot"}</h1>
      </div>
      <div className="flex h-14 items-center gap-2">
        <ModelSwitch model={model} onChange={onModelChange} />
        <ProfileMenu user={user} onOpenSettings={onOpenSettings} onSignOut={onSignOut} />
      </div>
    </header>
  );
}