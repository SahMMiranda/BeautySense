"use client";

import Link from "next/link";
import { ScanLine, Droplets, MessageCircle, ChevronRight, Sparkles } from "lucide-react";
import { TopBar } from "@/components/TopBar";
import { Logo } from "@/components/Logo";

const cards = [
  {
    href: "/scanner",
    icon: <ScanLine size={30} />,
    title: "Escanear Produto",
    desc: "Aponte para o código de barras e veja tudo sobre o produto.",
  },
  {
    href: "/perfil-sensorial",
    icon: <Droplets size={30} />,
    title: "Perfil Sensorial",
    desc: "Cheiro, textura e sensação na pele, explicados de forma simples.",
  },
  {
    href: "/atendimento",
    icon: <MessageCircle size={30} />,
    title: "Atendimento Inclusivo",
    desc: "Toque em cartões grandes para se comunicar na loja.",
  },
];

export default function HomePage() {
  return (
    <div>
      <TopBar />

      <div className="relative overflow-hidden">
        <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full blur-3xl opacity-40 bg-purple-soft pointer-events-none" />
        <div className="absolute -top-10 right-0 w-96 h-96 rounded-full blur-3xl opacity-30 bg-purple-deep pointer-events-none" />

        <div className="relative max-w-3xl mx-auto px-6 pt-20 pb-16 text-center animate-fade-up">
          <div className="flex justify-center mb-8">
            <Logo size={40} />
          </div>
          <h1 className="font-display font-medium leading-[1.05] mb-5 text-gray-dark text-[clamp(2.2rem,5vw,3.6rem)]">
            Beleza para todos.
            <br />
            <span className="text-purple-deep">Comunicação para todos.</span>
          </h1>
          <p className="font-sans text-lg mb-10 max-w-xl mx-auto text-gray-mid">
            Um jeito simples, seguro e independente de escolher cosméticos —
            pensado para pessoas autistas, não verbais e para qualquer um que
            tenha dificuldade de comunicação.
          </p>
          <Link
            href="#comecar"
            className="inline-flex font-sans font-bold text-white rounded-full px-8 py-4 text-base transition hover:scale-[1.03] active:scale-[0.98] shadow-lg bg-gradient-to-br from-purple-soft to-purple-deep"
          >
            Começar Agora
          </Link>
        </div>
      </div>

      <div id="comecar" className="max-w-5xl mx-auto px-6 pb-24 grid sm:grid-cols-3 gap-5 scroll-mt-24">
        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="text-left rounded-3xl p-7 transition hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-4 bg-white border border-lilac-pale shadow-[0_4px_20px_-8px_rgba(109,79,194,0.15)]"
          >
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 bg-lilac-pale text-purple-deep">
              {c.icon}
            </div>
            <h3 className="font-sans font-bold text-lg mb-2 text-gray-dark">{c.title}</h3>
            <p className="font-sans text-sm leading-relaxed mb-4 text-gray-mid">{c.desc}</p>
            <span className="inline-flex items-center gap-1 text-sm font-sans font-semibold text-purple-deep">
              Abrir <ChevronRight size={16} />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
