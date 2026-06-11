"use client";

import Link from "next/link";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-white/10 bg-gray-950">
      {/* Final CTA */}
      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        {/* Background glow */}
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-tr from-blue-600/10 via-transparent to-transparent" />

        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="font-display text-[44px] leading-[1.02] tracking-[-0.02em] text-white sm:text-[68px]">
              Open the chat.
              <br />
              <span className="italic bg-gradient-to-r from-blue-300 to-blue-500 bg-clip-text text-transparent">
                History is waiting.
              </span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Link
              href="/auth/signup"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-3.5 text-[14px] font-medium text-white shadow-lg shadow-blue-600/30 transition hover:from-blue-400 hover:to-blue-500"
            >
              Begin reading
              <FiArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/auth/login"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-[14px] font-medium text-gray-200 backdrop-blur-sm transition hover:border-white/25 hover:bg-white/[0.06]"
            >
              I have an account
            </Link>
          </div>
        </div>
      </div>

      {/* Colophon */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-8 text-[13px] text-gray-400 sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-center gap-3">
            <span className="font-display text-[16px] font-semibold text-white">HistoBot</span>
            <span className="h-3 w-px bg-white/15" />
            <span>A university project by Huzaifa Developer</span>
          </div>
          <div className="flex items-center gap-6">
            
             <a href="https://github.com/huzaifazahid1/HistoBot"
              target="_blank"
              rel="noreferrer"
              className="link-pull inline-flex items-center gap-1.5 text-gray-400 hover:text-white"
            >
              <FiGithub className="h-3.5 w-3.5" /> Source
            </a>
            <span className="text-gray-500">© {year}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
