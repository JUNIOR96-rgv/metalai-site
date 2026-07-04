"use client";
import React, { useState } from "react";
import { MessageSquare, X, Send } from "lucide-react";

interface Mensagem {
  id: number;
  texto: string;
  remetente: "usuario" | "ia";
}

export default function AIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [mensagens, setMensagens] = useState<Mensagem[]>([
    { id: 1, texto: "Olá! Sou o assistente técnico da MetalAI. Como posso ajudar no seu projeto metalúrgico hoje?", remetente: "ia" }
  ]);

  // Função para gerar respostas com base na mensagem do usuário
  const gerarRespostaIA = (mensagemUsuario: string): string => {
    const texto = mensagemUsuario.toLowerCase();

    if (texto.includes("olá") || texto.includes("oi") || texto.includes("bom dia") || texto.includes("boa tarde")) {
      return "Olá! Tudo bem? Sou o especialista virtual da MetalAI. Você gostaria de saber mais sobre nosso catálogo de materiais, fazer um cálculo na nossa calculadora ou tirar alguma dúvida técnica?";
    }
    if (texto.includes("metalon") || texto.includes("tubo")) {
      return "Trabalhamos com Metalon em aço carbono de alta resistência! Temos opções como o 20x20 (parede 1.20mm) e o 40x40 estrutural (parede 1.50mm), ideais para portões, coberturas e estruturas metálicas. Eles já estão disponíveis no nosso catálogo acima!";
    }
    if (texto.includes("chapa") || texto.includes("galvanizada")) {
      return "Nossas chapas galvanizadas (como a #14 1200x3000mm) passam por um processo de zincagem que garante proteção máxima contra ferrugem e corrosão. Excelente escolha para calhas, portões e ambientes externos.";
    }
    if (texto.includes("preço") || texto.includes("valor") || texto.includes("quanto custa") || texto.includes("orçamento")) {
      return "Você pode conferir os valores exatos direto no nosso 'Catálogo' acima! Adicione os itens desejados clicando no botão '+' e depois clique em 'Ver Orçamento' no canto inferior da tela para simular o total do seu pedido.";
    }
    if (texto.includes("calculadora") || texto.includes("calcular") || texto.includes("peso")) {
      return "Nossa calculadora industrial automatizada ajuda você a planejar seu projeto! Você pode rolar a página até a seção 'Calculadora' para simular a quantidade necessária de materiais e o peso estimado da estrutura.";
    }
    if (texto.includes("solda") || texto.includes("eletrodo") || texto.includes("ferragem")) {
      return "Para soldagem de qualidade em nossos perfis, recomendamos eletrodos 6013 para acabamentos mais finos ou 7018 para soldas estruturais de alta tração. Na aba 'Ferragens' você também encontra acessórios para portões.";
    }
    if (texto.includes("entrega") || texto.includes("frete") || texto.includes("onde ficam")) {
      return "Realizamos entregas programadas com frota própria para garantir a integridade dos perfis de aço. Ao avançar para a etapa de pagamento, você poderá alinhar os detalhes do frete com a nossa equipe.";
    }
    if (texto.includes("obrigado") || texto.includes("valeu") || texto.includes("obrigada")) {
      return "Por nada! A equipe MetalAI está sempre à disposição para moldar o futuro do seu projeto. Se precisar de algo mais, é só chamar!";
    }

    // Resposta padrão caso nenhuma palavra-chave seja encontrada
    return "Entendido! Como sou um assistente focado em metalurgia, posso te dar informações sobre Metalon, Chapas, Ferragens, Tintas protetivas ou ajudar a usar nossa Calculadora. O que você gostaria de analisar agora?";
  };

  // Função para enviar a mensagem
  const handleEnviar = (e: React.FormEvent) => {
    e.preventDefault(); 
    if (!input.trim()) return; 

    const textoDigitado = input;

    // 1. Adiciona a mensagem do usuário na tela
    const novaMensagemUsuario: Mensagem = {
      id: Date.now(),
      texto: textoDigitado,
      remetente: "usuario"
    };

    setMensagens(prev => [...prev, novaMensagemUsuario]);
    setInput(""); 

    // 2. Processa a resposta inteligente e exibe após 800ms
    setTimeout(() => {
      const respostaTexto = gerarRespostaIA(textoDigitado);
      const respostaIA: Mensagem = {
        id: Date.now() + 1,
        texto: respostaTexto,
        remetente: "ia"
      };
      setMensagens(prev => [...prev, respostaIA]);
    }, 800);
  };

  return (
    <>
      {/* Botão Flutuante para Abrir o Chat */}
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 bg-orange-600 hover:bg-orange-500 text-white p-4 rounded-full shadow-2xl z-[99] transition-all hover:scale-110"
      >
        <MessageSquare size={26} />
      </button>

      {/* Janela do Chat */}
      {isOpen && (
        <div className="fixed bottom-28 right-8 w-80 md:w-96 h-[450px] bg-slate-900 border border-white/10 rounded-3xl shadow-2xl z-[99] flex flex-col overflow-hidden text-white">
          
          {/* Header */}
          <div className="bg-orange-600 p-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="font-black uppercase tracking-wider text-xs">Assistente Técnico</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-1 rounded-full">
              <X size={18} />
            </button>
          </div>

          {/* Área das Mensagens */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-950">
            {mensagens.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex ${msg.remetente === "usuario" ? "justify-end" : "justify-start"}`}
              >
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm font-medium ${
                  msg.remetente === "usuario" 
                    ? "bg-orange-600 text-white rounded-tr-none" 
                    : "bg-slate-800 text-slate-200 rounded-tl-none"
                }`}>
                  {msg.texto}
                </div>
              </div>
            ))}
          </div>

          {/* Formulário de Envio */}
          <form onSubmit={handleEnviar} className="p-3 bg-slate-900 border-t border-white/5 flex gap-2 items-center">
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Digite sua dúvida (ex: metalon, preço)..."
              className="flex-1 bg-slate-950 border border-white/10 rounded-xl p-3 text-sm focus:outline-none focus:border-orange-500 text-white"
            />
            <button 
              type="submit" 
              className="bg-orange-600 hover:bg-orange-500 w-10 h-10 rounded-xl transition-colors text-white flex items-center justify-center shrink-0"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>

        </div>
      )}
    </>
  );
}