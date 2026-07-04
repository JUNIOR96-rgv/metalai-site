"use client";
import React, { useState } from "react";
import { Package, Send, ArrowLeft, Trash2, ShoppingCart, Plus, Minus, X } from "lucide-react";
import PaymentModal from "./PaymentModal";

interface Produto {
  id: number;
  nome: string;
  categoria: string;
  preco: string;
  precoNumero: number;
  detalhes: string;
}

interface ItemCarrinho extends Produto {
  quantidade: number;
}

const catalogo: Produto[] = [
  { id: 1, nome: "Metalon 20x20 (6m)", categoria: "Metalon", preco: "R$ 85,00", precoNumero: 85, detalhes: "Parede 1.20mm - Aço Carbono" },
  { id: 2, nome: "Chapa Galvanizada #14", categoria: "Chapas", preco: "R$ 320,00", precoNumero: 320, detalhes: "Medida 1200x3000mm" },
  { id: 3, nome: "Parafuso Autobrocante", categoria: "Parafusos", preco: "R$ 45,00", precoNumero: 45, detalhes: "Cento - Ponta Agulha" },
  { id: 4, nome: "Zarcão Laranja 3.6L", categoria: "Tintas", preco: "R$ 110,00", precoNumero: 110, detalhes: "Proteção Anti-corrosiva" },
  { id: 5, nome: "Orjuela para Portão", categoria: "Ferragens", preco: "R$ 12,00", precoNumero: 12, detalhes: "Aço Forjado Reforçado" },
  { id: 6, nome: "Metalon 40x40 (6m)", categoria: "Metalon", preco: "R$ 145,00", precoNumero: 145, detalhes: "Parede 1.50mm - Estrutural" },
];

export default function LojaMetalurgica() {
  const [carrinho, setCarrinho] = useState<ItemCarrinho[]>([]);
  const [categoriaAtiva, setCategoriaAtiva] = useState<string | null>(null);
  
  // ESTADO EXCLUSIVO: 'null' | 'orcamento' | 'pagamento'
  const [modalAtivo, setModalAtivo] = useState<'orcamento' | 'pagamento' | null>(null);

  const adicionarAoCarrinho = (produto: Produto) => {
    setCarrinho(prev => {
      const itemExistente = prev.find(item => item.id === produto.id);
      if (itemExistente) {
        return prev.map(item => item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item);
      }
      return [...prev, { ...produto, quantidade: 1 }];
    });
  };

  const removerOuDiminuir = (id: number) => {
    setCarrinho(prev => {
      const item = prev.find(i => i.id === id);
      if (item && item.quantidade > 1) {
        return prev.map(i => i.id === id ? { ...i, quantidade: i.quantidade - 1 } : i);
      }
      return prev.filter(i => i.id !== id);
    });
  };

  const totalValor = carrinho.reduce((acc, item) => acc + (item.precoNumero * item.quantidade), 0);

  return (
    <section id="produtos" className="relative py-20 min-h-screen w-full bg-[#020617] z-30">
      <div className="container mx-auto px-6 relative z-10">
        
        {/* TITULO */}
        <div className="mb-16 p-10 bg-slate-900 rounded-[2.5rem] border border-white/10 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-black text-white uppercase italic tracking-tighter">
             {categoriaAtiva ? categoriaAtiva : "Nosso"} <span className="text-orange-500">Catálogo</span>
          </h2>
        </div>

        {/* PRODUTOS */}
        {!categoriaAtiva ? (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {["Metalon", "Chapas", "Parafusos", "Tintas", "Ferragens"].map(cat => (
              <button 
                key={cat} 
                onClick={() => setCategoriaAtiva(cat)} 
                className="bg-slate-800 p-8 rounded-3xl text-white font-bold uppercase hover:bg-orange-600 transition-all border border-white/5 flex flex-col items-center gap-3"
              >
                <Package size={32} />
                {cat}
              </button>
            ))}
          </div>
        ) : (
          <div>
            <button 
              onClick={() => setCategoriaAtiva(null)} 
              className="text-orange-500 mb-8 font-black uppercase flex items-center gap-2"
            >
              <ArrowLeft size={20} /> Voltar ao Início
            </button>
            <div className="grid md:grid-cols-3 gap-6">
              {catalogo.filter(p => p.categoria === categoriaAtiva).map(prod => (
                <div key={prod.id} className="bg-slate-900 p-6 rounded-3xl border border-white/10 text-white flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-xl">{prod.nome}</h3>
                    <p className="text-slate-400 text-xs mt-2">{prod.detalhes}</p>
                  </div>
                  <div className="flex justify-between items-center mt-6">
                    <span className="text-orange-500 font-black text-2xl">{prod.preco}</span>
                    <button onClick={() => adicionarAoCarrinho(prod)} className="bg-orange-600 p-3 rounded-2xl hover:bg-orange-500 transition-colors">
                      <Plus size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CARRINHO FLUTUANTE */}
        {carrinho.length > 0 && !modalAtivo && (
          <button 
            onClick={() => setModalAtivo('orcamento')}
            className="fixed bottom-8 left-8 bg-orange-600 p-6 rounded-3xl shadow-2xl text-white z-[999] flex items-center gap-4 hover:bg-orange-500 transition-all"
          >
            <ShoppingCart size={24} />
            <span className="font-black">Ver Itens (R$ {totalValor.toFixed(2)})</span>
          </button>
        )}

        {/* MODAL 1: ORÇAMENTO (LARANJA CORRIGIDO) */}
        {modalAtivo === 'orcamento' && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
            <div className="bg-white w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-200">
              <div className="p-8 bg-orange-600 text-white flex justify-between items-center">
                <h3 className="font-black uppercase italic text-xl tracking-tight">Itens Selecionados</h3>
                <button 
                  onClick={() => setModalAtivo(null)}
                  className="hover:bg-white/10 p-1.5 rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
              
              <div className="p-6 max-h-[40vh] overflow-y-auto space-y-4 text-slate-900 bg-white">
                {carrinho.map((item) => (
                  <div key={item.id} className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="flex-1">
                      <p className="font-black text-sm uppercase text-slate-800">{item.nome}</p>
                      <p className="text-orange-600 font-bold text-sm">R$ {(item.precoNumero * item.quantidade).toFixed(2)}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button onClick={() => removerOuDiminuir(item.id)} className="text-slate-400 hover:text-slate-600 transition-colors">
                        {item.quantidade === 1 ? <Trash2 size={18} className="text-red-500" /> : <Minus size={18} />}
                      </button>
                      <span className="font-black text-slate-800 w-4 text-center">{item.quantidade}</span>
                      <button onClick={() => adicionarAoCarrinho(item)} className="text-slate-400 hover:text-slate-600 transition-colors">
                        <Plus size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="p-8 bg-slate-50 border-t border-slate-200">
                <div className="flex justify-between items-center mb-6">
                  <span className="font-bold text-slate-500 uppercase text-xs">Total Parcial:</span>
                  <span className="font-black text-3xl text-slate-900">R$ {totalValor.toFixed(2)}</span>
                </div>
                <button 
                  onClick={() => setModalAtivo('pagamento')}
                  className="w-full bg-slate-900 hover:bg-orange-600 text-white font-black py-5 rounded-2xl uppercase italic flex items-center justify-center gap-3 shadow-lg transition-all"
                >
                  <Send size={20} /> Avançar para o Pagamento
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MODAL 2: PAGAMENTO */}
        {modalAtivo === 'pagamento' && (
          <PaymentModal 
            total={totalValor} 
            isOpen={true} 
            onClose={() => setModalAtivo(null)} 
          />
        )}
      </div>
    </section>
  );
}