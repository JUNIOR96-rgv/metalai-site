"use client";
import React, { useState } from "react"; // Importado useState
import { motion } from "framer-motion";
import { Package, ArrowRight, Cog } from "lucide-react"; 
import PaymentModal from "./PaymentModal"; // Importado o Modal de Pagamento

export default function QuoteSection() {
  // Estado para controlar a abertura do Modal de Pagamento
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  return (
    <section 
      id="calculadora"
      className="relative py-24 flex items-center justify-center overflow-hidden text-white"
      style={{
        backgroundColor: "#020617",
        backgroundImage: "linear-gradient(rgba(2, 6, 23, 0.85), rgba(2, 6, 23, 0.95)), url('https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=1920&auto=format&fit=crop')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed"
      }}
    >
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-600/5 rounded-full blur-[150px]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <motion.span 
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 text-sm font-bold uppercase tracking-tighter mb-4"
          >
            <Package size={16} /> Distribuição & Suprimentos
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter">
            ORÇAMENTO DE <span className="text-orange-500">MATERIAIS</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto font-medium">
            Selecione os itens de serralheria e pintura para receber uma estimativa instantânea.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="max-w-5xl mx-auto"
        >
          <div className="bg-slate-900/60 backdrop-blur-3xl border border-white/10 rounded-[2rem] p-6 md:p-10 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Coluna 1: Categoria e Produto */}
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-black uppercase text-orange-500 mb-3 ml-1">Categoria</label>
                  <select className="w-full bg-slate-950 border border-white/10 rounded-xl p-4 outline-none focus:border-orange-500 transition-all text-slate-200">
                    <option>Metalon (Tubos Estruturais)</option>
                    <option>Perfis e Cantoneiras</option>
                    <option>Tintas e Solventes</option>
                    <option>Parafusos e Fixadores</option>
                    <option>Orjuelas e Acessórios</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-black uppercase text-slate-400 mb-3 ml-1">Especificação</label>
                  <select className="w-full bg-slate-950 border border-white/10 rounded-xl p-4 outline-none focus:border-orange-500 transition-all text-slate-200">
                    <option>Metalon 20x20 - Chapa 18</option>
                    <option>Metalon 30x30 - Chapa 16</option>
                    <option>Metalon 40x40 - Chapa 14</option>
                    <option>Perfil U Enrijecido</option>
                  </select>
                </div>
              </div>

              {/* Coluna 2: Quantidades */}
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-black uppercase text-slate-400 mb-3 ml-1">Quantidade (Unid/Barras)</label>
                  <input type="number" placeholder="0" className="w-full bg-slate-950 border border-white/10 rounded-xl p-4 outline-none focus:border-orange-500 transition-all" />
                </div>
                <div className="p-4 rounded-xl bg-orange-600/5 border border-orange-500/10 flex items-center gap-4">
                    <div className="bg-orange-600/20 p-3 rounded-lg text-orange-500">
                        <Cog size={24} className="animate-spin-slow" />
                    </div>
                    <p className="text-xs text-slate-400 leading-tight">
                        <strong className="text-white block mb-1">Cálculo Automático</strong>
                        Preços atualizados conforme a cotação do aço hoje.
                    </p>
                </div>
              </div>

              {/* Coluna 3: Resumo e Botão */}
              <div className="bg-white/5 rounded-2xl p-6 border border-white/5 flex flex-col justify-between">
                <div className="space-y-4">
                   <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Subtotal:</span>
                      <span className="font-bold">R$ 0,00</span>
                   </div>
                   <div className="h-[1px] bg-white/10 w-full" />
                   <div className="flex justify-between items-end">
                      <span className="text-orange-500 font-bold">Total:</span>
                      <span className="text-2xl font-black text-white">R$ 0,00</span>
                   </div>
                </div>

                {/* Botão configurado com onClick para abrir o Modal */}
                <button 
                  onClick={() => setIsPaymentOpen(true)}
                  className="w-full mt-6 bg-orange-600 hover:bg-orange-500 text-white font-black py-4 rounded-xl transition-all uppercase italic flex items-center justify-center gap-2 group"
                >
                  Adicionar ao Pedido
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

            </div>
          </div>
        </motion.div>
      </div>

      {/* Modal injetado diretamente aqui dentro do contexto do QuoteSection */}
      <PaymentModal 
        isOpen={isPaymentOpen} 
        onClose={() => setIsPaymentOpen(false)} 
        total={0} // Posteriormente alteramos para passar o estado dinâmico do valor total
      />
    </section>
  );
}