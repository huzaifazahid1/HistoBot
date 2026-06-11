"use client";

import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Navbar } from "../components/landing/Navbar";
import { Hero } from "../components/landing/Hero";
import { Pillars } from "../components/landing/Pillars";
import { Features } from "../components/landing/Features";
import { HowItWorks } from "../components/landing/HowItWorks";
import { FAQ } from "../components/landing/FAQ";
import { Footer } from "../components/landing/Footer";

export default function LandingPage() {
  const { user } = useAuth();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <main className="landing relative min-h-screen overflow-x-hidden">
      <div className="grain" aria-hidden />
      <Navbar isAuthed={mounted && !!user} />
      <Hero isAuthed={mounted && !!user} />
      <Pillars />
      <Features />
      <HowItWorks />
      <FAQ />
      <Footer />
    </main>
  );
}