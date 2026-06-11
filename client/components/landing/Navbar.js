"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export function Navbar({ isAuthed }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-gray-950/70 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <Mark />
          <span className="font-display text-[19px] font-semibold tracking-tight text-white">
            HistoBot
          </span>
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {[
            { href: "#pillars", label: "Premise" },
            { href: "#features", label: "Capabilities" },
            { href: "#how", label: "How it works" },
            { href: "#faq", label: "FAQ" },
          ].map((l) => (
            
            <a key={l.href}
              href={l.href}
              className="link-pull text-[14px] font-medium text-gray-400 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {isAuthed ? (
            <Link
              href="/chat"
              className="rounded-full bg-gradient-to-r from-blue-500 to-blue-600 px-4 py-2 text-[13px] font-medium text-white shadow-lg shadow-blue-600/20 transition hover:from-blue-400 hover:to-blue-500 sm:px-5"
            >
              Open chat
            </Link>
          ) : (
            <>
              <Link
                href="/auth/login"
                className="hidden rounded-full px-4 py-2 text-[13px] font-medium text-gray-300 transition hover:text-white sm:inline-block"
              >
                Sign in
              </Link>
              <Link
                href="/auth/signup"
                className="rounded-full bg-gradient-to-r from-blue-500 to-blue-600 px-4 py-2 text-[13px] font-medium text-white shadow-lg shadow-blue-600/20 transition hover:from-blue-400 hover:to-blue-500 sm:px-5"
              >
                Begin
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

function Mark() {
  return (
    <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-blue-500/20 to-blue-700/20 backdrop-blur-sm">
      <Image src="/bot1.png" height={100} width={100} alt="logo" />
    </span>
  );
}