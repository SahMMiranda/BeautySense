"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { TopBar } from "@/components/TopBar";
import { inclusiveCards } from "@/lib/data";

export default function AtendimentoPage() {
  const [active, setActive] = useState<number | null>(null);

  if (active !== null) {
    const c = inclusiveCards[active];
    return (
      <div className="fixed inset-0 z-40 flex flex-col items-center justify-center px-8 text-center bg-white">
        <div className="text-[7rem] leading-none mb-8">{c.emoji}</div>
        <h2 className="font-display text-gray-dark max-w-md text-[clamp(1.8rem,5vw,2.6rem)]">
          {c.label}
        </h2>
        <button
          onClick={() => setActive(null)}
          className="mt-12 font-sans font-bold text-white rounded-full px-8 py-4 flex items-center gap-2 bg-gradient-to-br from-purple-soft to-purple-deep"
        >
          <ArrowLeft size={18} /> Voltar
        </button>
      </div>
    );
  }

  return (
    <div>
      <TopBar title="Atendimento Inclusivo" showBack />
      <div className="max-w-4xl mx-auto px-6 py-10 pb-24">
        <div className="text-center mb-10">
          <h1 className="font-display text-3xl mb-2 text-gray-dark">Atendimento Inclusivo</h1>
          <p className="font-sans text-sm text-gray-mid">
            Toque em um cartão. Ele vai ocupar a tela toda para facilitar a leitura.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {inclusiveCards.map((c, i) => (
            <button
              key={c.label}
              onClick={() => setActive(i)}
              className="rounded-3xl p-6 flex flex-col items-center justify-center gap-3 aspect-square text-center transition hover:-translate-y-1 hover:shadow-lg focus:outline-none focus-visible:ring-4 bg-lilac-pale border border-lilac-pale"
            >
              <span className="text-4xl">{c.emoji}</span>
              <span className="font-sans font-semibold text-xs leading-snug text-gray-dark">
                {c.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
