"use client";
import React, { useState } from "react";
import { Menu, X, ShoppingCart, Sun, Moon } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dark, setDark] = useState(true);

  // FUNÇÃO CORRIGIDA PARA O TAILWIND V4
  const toggleTheme = () => {
    const novoEstadoDark = !dark;
    setDark(novoEstadoDark);

    if (novoEstadoDark) {
      // Se voltou a ser dark (true), adiciona a classe dark no html
      document.documentElement.classList.add("dark");
    } else {
      // Se virou claro (false), remove a classe dark do html
      document.documentElement.classList.remove("dark");
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 w-full z-[110] bg-slate-950/80 backdrop-blur-md border-b border-white/5 dark:bg-slate-950/80 html:not(.dark):bg-white/80">
      <div className="max-w-7xl mx-auto px-6 h-24 flex justify-between items-center">
        
        {/* LOGO E BOTÃO DE TEMA */}
        <div className="flex items-center gap-6">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center font-black text-white italic text-xl">
              G
            </div>
            <span className="text-white font-black text-2xl tracking-tighter uppercase italic hidden sm:block html:not(.dark):text-slate-900">
              Gerzain<span className="text-orange-500">Metal</span>
            </span>
          </div>

          {/* BOTÃO MUDAR COR (DIA/NOITE) */}
          <button 
            onClick={toggleTheme}
            className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-2 rounded-xl text-orange-500 hover:bg-white/10 transition-all shadow-lg shadow-black/20 html:not(.dark):bg-slate-100 html:not(.dark):border-slate-200"
          >
            {dark ? <Sun size={20} /> : <Moon size={20} />}
            <span className="text-[10px] font-bold uppercase hidden md:block">
              {dark ? "Modo Dia" : "Modo Noite"}
            </span>
          </button>
        </div>

        {/* MENU DESKTOP */}
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-slate-300 hover:text-orange-500 font-bold text-sm uppercase tracking-widest transition-colors html:not(.dark):text-slate-600">Início</button>
          <button onClick={() => scrollToSection('produtos')} className="text-slate-300 hover:text-orange-500 font-bold text-sm uppercase tracking-widest transition-colors html:not(.dark):text-slate-600">Produtos</button>
          <button onClick={() => scrollToSection('calculadora')} className="text-slate-300 hover:text-orange-500 font-bold text-sm uppercase tracking-widest transition-colors html:not(.dark):text-slate-600">Calculadora</button>
          
          <button 
            onClick={() => scrollToSection('produtos')}
            className="bg-orange-600 hover:bg-orange-500 text-white px-5 py-2.5 rounded-xl font-black text-sm transition-all flex items-center gap-2"
          >
            <ShoppingCart size={18} /> ORÇAMENTO
          </button>
        </div>

        {/* MOBILE TOGGLE */}
        <button className="md:hidden text-white html:not(.dark):text-slate-900" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="md:hidden bg-slate-950 p-6 flex flex-col gap-6 html:not(.dark):bg-white border-b html:not(.dark):border-slate-200">
           {/* Botão de tema também no mobile */}
          <button onClick={toggleTheme} className="flex items-center justify-between bg-white/5 p-4 rounded-xl text-orange-500 html:not(.dark):bg-slate-100">
            <span className="font-bold uppercase text-xs">Mudar Tema</span>
            {dark ? <Sun size={24} /> : <Moon size={24} />}
          </button>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-white font-bold text-xl uppercase text-left html:not(.dark):text-slate-900">Início</button>
          <button onClick={() => scrollToSection('produtos')} className="text-white font-bold text-xl uppercase text-left html:not(.dark):text-slate-900">Produtos</button>
          <button onClick={() => scrollToSection('calculadora')} className="text-white font-bold text-xl uppercase text-left html:not(.dark):text-slate-900">Calculadora</button>
        </div>
      )}
    </nav>
  );
}