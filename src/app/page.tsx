import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import QuoteSection from "./components/QuoteSection";
import AIChat from "./components/AIChat";

export default function Home() {
  return (
    <main className="min-h-screen relative bg-slate-950">
      <Navbar />
      <Hero />
      <Features />
      <QuoteSection />
      <AIChat />
      
      <footer className="bg-slate-950 py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-orange-500 animate-pulse rounded-full" />
            <span className="text-slate-400 font-mono text-[10px] uppercase tracking-widest">
              Sistema Ativo // Gerzain Metalurgia 2026
            </span>
          </div>
          <p className="text-slate-600 text-[10px] font-mono uppercase">
            Brasília - DF // Tecnologia e Precisão Industrial
          </p>
        </div>
      </footer>
    </main>
  );
}