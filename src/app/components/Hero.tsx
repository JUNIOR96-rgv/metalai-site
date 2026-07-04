"use client";
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Zap, BookOpen } from "lucide-react";

export default function Hero() {
  // Função para os botões funcionarem
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden text-white"
      style={{
        backgroundColor: "#020617",
        // Sugestão de imagem: Faíscas de solda/corte que harmonizam com o laranja do seu tema
        backgroundImage: "linear-gradient(rgba(2, 6, 23, 0.75), rgba(2, 6, 23, 0.85)), url('https://images.unsplash.com/photo-1513467655676-561b7d489a88?q=80&w=1920&auto=format&fit=crop')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed"
      }}
    >
      {/* Efeitos de brilho (Glow) de fundo */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-orange-600/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 backdrop-blur-md border border-white/10 text-orange-500 text-xs font-bold uppercase mb-8">
            <Zap size={14} /> Inteligência Industrial
          </span>
          
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter mb-6 drop-shadow-2xl">
            METAL<span className="text-orange-500">AI</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-slate-200 text-lg md:text-xl mb-10 font-medium leading-relaxed drop-shadow-md">
            Precisão que molda o futuro. <br className="hidden md:block" /> 
            Soluções metalúrgicas avançadas com tecnologia de ponta.
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            {/* Botão Iniciar Projeto */}
            <button 
              onClick={() => scrollToSection('calculadora')}
              className="w-full md:w-auto bg-orange-600 hover:bg-orange-500 px-10 py-5 rounded-2xl font-black uppercase italic flex items-center justify-center gap-3 transition-all shadow-xl shadow-orange-600/30 hover:scale-105 active:scale-95"
            >
              Iniciar Projeto <ArrowRight size={20} />
            </button>
            
            {/* Botão Catálogo */}
            <button 
              onClick={() => scrollToSection('produtos')}
              className="w-full md:w-auto bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 px-10 py-5 rounded-2xl font-black uppercase italic transition-all flex items-center justify-center gap-3"
            >
              <BookOpen size={20} /> Ver Catálogo
            </button>
          </div>
        </motion.div>
      </div>

      {/* Gradiente suave para transição com a próxima seção */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#020617] to-transparent" />
    </section>
  );
}