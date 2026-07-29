"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Sparkles,
  Leaf,
  Star,
  Heart,
  ShoppingBag,
  ChevronRight,
} from "lucide-react";
import { TopBar } from "@/components/TopBar";
import { Pill } from "@/components/Pill";
import { mockProduct } from "@/lib/data";

export default function ProdutoPage() {
  const p = mockProduct;
  const [isFav, setIsFav] = useState(false);

  return (
    <div>
      <TopBar title="Produto" showBack />
      <div className="max-w-2xl mx-auto px-6 py-10 pb-24">
        <div className="rounded-[2rem] p-8 mb-6 flex flex-col items-center text-center bg-lilac-pale">
          <div className="text-7xl mb-4">{p.image}</div>
          <span className="font-sans text-sm font-semibold text-purple-deep">{p.brand}</span>
          <h1 className="font-display text-3xl mt-1 mb-2 text-gray-dark">{p.name}</h1>
          <span className="font-sans text-sm mb-4 text-gray-mid">{p.category}</span>
          <div className="flex items-center gap-1 mb-1">
            <Star size={16} className="fill-purple-deep text-purple-deep" />
            <span className="font-sans font-bold text-sm text-gray-dark">{p.rating}</span>
            <span className="font-sans text-sm text-gray-mid">({p.reviews} avaliações)</span>
          </div>
          <span className="font-sans font-extrabold text-2xl mt-2 text-purple-deep">{p.price}</span>
        </div>

        <p className="font-sans text-base leading-relaxed text-center mb-6 text-gray-dark">
          {p.description}
        </p>

        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {p.tags.map((t) => (
            <Pill key={t.label} ok={t.ok}>
              {t.label}
            </Pill>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <div className="rounded-2xl p-5 bg-white border border-lilac-pale">
            <h3 className="font-sans font-bold text-sm mb-2 flex items-center gap-2 text-gray-dark">
              <ShieldCheck size={16} className="text-purple-deep" /> Tipo de pele
            </h3>
            <p className="font-sans text-sm text-gray-mid">{p.skinType}</p>
          </div>
          <div className="rounded-2xl p-5 bg-white border border-lilac-pale">
            <h3 className="font-sans font-bold text-sm mb-2 flex items-center gap-2 text-gray-dark">
              <Sparkles size={16} className="text-purple-deep" /> Modo de uso
            </h3>
            <p className="font-sans text-sm text-gray-mid">{p.usage}</p>
          </div>
        </div>

        <div className="rounded-2xl p-5 mb-8 bg-white border border-lilac-pale">
          <h3 className="font-sans font-bold text-sm mb-3 flex items-center gap-2 text-gray-dark">
            <Leaf size={16} className="text-purple-deep" /> Ingredientes
          </h3>
          <div className="flex flex-wrap gap-2">
            {p.ingredients.map((i) => (
              <span
                key={i}
                className="font-sans text-xs font-medium rounded-full px-3 py-1.5 bg-lilac-pale text-purple-deep"
              >
                {i}
              </span>
            ))}
          </div>
        </div>

        <Link
          href="/perfil-sensorial"
          className="w-full rounded-2xl p-5 mb-4 flex items-center justify-between transition hover:-translate-y-0.5 bg-gradient-to-br from-purple-soft to-purple-deep"
        >
          <span className="font-sans font-bold text-white">Ver Perfil Sensorial completo</span>
          <ChevronRight size={20} className="text-white" />
        </Link>

        <div className="flex gap-3">
          <button
            onClick={() => setIsFav((f) => !f)}
            className={`flex-1 rounded-2xl py-4 flex items-center justify-center gap-2 font-sans font-bold transition hover:-translate-y-0.5 border-[1.5px] ${
              isFav ? "bg-[#FCEDEE] border-alert text-alert" : "bg-white border-lilac-pale text-gray-dark"
            }`}
          >
            <Heart size={18} className={isFav ? "fill-alert" : ""} />
            {isFav ? "Favoritado" : "Favoritar"}
          </button>
          <button className="flex-1 rounded-2xl py-4 flex items-center justify-center gap-2 font-sans font-bold text-white transition hover:-translate-y-0.5 bg-gray-dark">
            <ShoppingBag size={18} />
            Quero comprar
          </button>
        </div>
      </div>
    </div>
  );
}
