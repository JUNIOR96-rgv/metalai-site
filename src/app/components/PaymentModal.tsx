"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CreditCard, ShieldCheck, QrCode } from "lucide-react";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  total: number;
}

export default function PaymentModal({ isOpen, onClose, total }: PaymentModalProps) {
  // Estado para controlar a forma de pagamento selecionada ('pix' ou 'cartao')
  const [metodo, setMetodo] = useState<"pix" | "cartao">("pix");

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 w-screen h-screen z-[99999] flex items-center justify-center p-4 overflow-hidden isolate">
          
          {/* Background Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-2xl z-[10]"
          />

          {/* Card de Pagamento */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative z-[20] w-full max-w-lg bg-white rounded-[2.5rem] overflow-hidden shadow-[0_0_60px_rgba(0,0,0,0.8)] text-slate-900 flex flex-col max-h-[90vh]"
          >
            {/* Header Laranja METALAI */}
            <div className="bg-orange-600 p-6 text-white flex justify-between items-center border-b border-orange-700/20 shrink-0">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-80">Checkout Seguro</span>
                <h3 className="text-xl font-black uppercase italic tracking-tighter flex items-center gap-2">
                  <CreditCard size={22} /> Finalizar Pedido
                </h3>
              </div>
              <button 
                onClick={onClose}
                className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-all hover:rotate-90"
              >
                <X size={20} />
              </button>
            </div>

            {/* Conteúdo com Scroll Interno se necessário */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 layout-modal-content">
              
              {/* Display do Valor Total */}
              <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 text-center shadow-inner">
                 <span className="block text-slate-500 text-xs mb-1 font-bold uppercase tracking-tight">Valor total a pagar:</span>
                 <span className="text-4xl font-black text-orange-600 tracking-tighter">
                   {total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                 </span>
              </div>

              {/* Abas de Seleção de Método */}
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-2xl border border-slate-200/50">
                <button
                  type="button"
                  onClick={() => setMetodo("pix")}
                  className={`py-3 rounded-xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
                    metodo === "pix" 
                      ? "bg-slate-900 text-white shadow-md" 
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  <QrCode size={16} /> Pagar com PIX
                </button>
                <button
                  type="button"
                  onClick={() => setMetodo("cartao")}
                  className={`py-3 rounded-xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
                    metodo === "cartao" 
                      ? "bg-slate-900 text-white shadow-md" 
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  <CreditCard size={16} /> Cartão de Crédito
                </button>
              </div>

              {/* Renderização Condicional das Opções */}
              <div className="min-h-[180px]">
                {metodo === "pix" ? (
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }} 
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-4"
                  >
                    <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-center">
                      <p className="text-xs text-slate-600 font-medium mb-3">
                        Clique abaixo para gerar o código Copia e Cola ou o QR Code.
                      </p>
                    </div>
                    <button className="group w-full bg-slate-900 hover:bg-orange-600 text-white font-black py-5 rounded-2xl transition-all uppercase italic shadow-lg flex items-center justify-center gap-3">
                      Gerar Código PIX
                      <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                        🚀
                      </motion.span>
                    </button>
                  </motion.div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, x: 10 }} 
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-4"
                  >
                    {/* Formulário do Cartão */}
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-1 ml-1">Número do Cartão</label>
                        <input 
                          type="text" 
                          placeholder="0000 0000 0000 0000" 
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:border-orange-500 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-1 ml-1">Nome impresso no Cartão</label>
                        <input 
                          type="text" 
                          placeholder="F. NOME SOBRENOME" 
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:border-orange-500 transition-colors uppercase"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] font-black uppercase text-slate-400 mb-1 ml-1">Validade</label>
                          <input 
                            type="text" 
                            placeholder="MM/AA" 
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:border-orange-500 transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-black uppercase text-slate-400 mb-1 ml-1">CVV</label>
                          <input 
                            type="text" 
                            placeholder="000" 
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:border-orange-500 transition-colors"
                          />
                        </div>
                      </div>
                    </div>

                    <button className="w-full bg-orange-600 hover:bg-orange-500 text-white font-black py-5 rounded-2xl transition-all uppercase italic shadow-lg flex items-center justify-center gap-2 mt-2">
                      Pagar via Cartão
                    </button>
                  </motion.div>
                )}
              </div>

              {/* Selo de Segurança */}
              <div className="flex items-center justify-center gap-2 text-green-600 pt-2 border-t border-slate-100 shrink-0">
                <ShieldCheck size={14} />
                <p className="text-[9px] text-center font-bold uppercase tracking-widest">
                  METALAI - Pagamento Criptografado e Seguro
                </p>
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}