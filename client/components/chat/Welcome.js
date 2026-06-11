"use client";

import Image from "next/image";
import { PromptSuggestions } from "./PromptSuggestions";

export function Welcome({ onPick }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-8 sm:py-12">
      <div className="mx-auto w-full max-w-2xl text-center">
        <div className="mx-auto mb-5 h-16 w-16 overflow-hidden rounded-2xl ring-1 ring-white/10">
          <Image src="/bot1.png" alt="HistoBot" width={64} height={64} className="h-16 w-16 object-cover" />
        </div>
        <h1 className="bg-gradient-to-r from-blue-300 to-blue-500 bg-clip-text text-2xl font-semibold tracking-tight text-transparent sm:text-3xl">
          Hi, I'm HistoBot
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-gray-400 sm:text-base">
          Your guide through eras, empires, and curious facts. Pick a starter or ask anything.
        </p>
        <div className="mt-8">
          <PromptSuggestions onPick={onPick} />
        </div>
      </div>
    </div>
  );
}