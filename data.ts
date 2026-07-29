"use client";

import { useState } from "react";
import { Send, X } from "lucide-react";

interface Message {
  from: "bella" | "user";
  text: string;
}

export function BellaAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      from: "bella",
      text: "Oi! Eu sou a Bella 👋 Posso te ajudar a encontrar o produto ideal. O que você procura hoje?",
    },
  ]);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    setMessages((m) => [
      ...m,
      { from: "user", text: input },
      {
        from: "bella",
        text: "Entendi! Em breve vou te ajudar de verdade a escolher com base no que você sentir. 💜",
      },
    ]);
    setInput("");
  };

  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-5 z-50 w-[calc(100%-2.5rem)] max-w-sm h-[420px] rounded-3xl overflow-hidden shadow-2xl flex flex-col bg-white border border-lilac-pale">
          <div className="px-5 py-4 flex items-center gap-3 bg-gradient-to-br from-purple-soft to-purple-deep">
            <div className="w-9 h-9 rounded-full bg-white/25 flex items-center justify-center text-lg">
              💜
            </div>
            <div>
              <p className="font-sans font-bold text-white text-sm">Bella</p>
              <p className="font-sans text-white/80 text-xs">Assistente de IA</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Fechar chat"
              className="ml-auto text-white/80 hover:text-white"
            >
              <X size={18} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[80%] rounded-2xl px-4 py-2.5 font-sans text-sm ${
                  m.from === "user"
                    ? "self-end bg-purple-deep text-white"
                    : "self-start bg-lilac-pale text-gray-dark"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>
          <div className="p-3 flex gap-2 border-t border-lilac-pale">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Escreva sua mensagem…"
              className="flex-1 rounded-full px-4 py-2.5 text-sm font-sans outline-none bg-gray-page text-gray-dark"
            />
            <button
              onClick={send}
              aria-label="Enviar mensagem"
              className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 bg-purple-deep text-white"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Falar com a Bella"
        className="fixed bottom-6 right-5 z-50 w-14 h-14 rounded-full flex items-center justify-center text-2xl shadow-xl transition hover:scale-105 active:scale-95 bg-gradient-to-br from-purple-soft to-purple-deep"
      >
        💜
      </button>
    </>
  );
}
