"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Camera, Loader2, ScanLine } from "lucide-react";
import { TopBar } from "@/components/TopBar";

export default function ScannerPage() {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "scanning">("idle");

  const startScan = () => {
    setStatus("scanning");
    // Em produção: aqui entra a leitura real do código de barras (ex: biblioteca de câmera)
    // e a busca via lib/supabase.ts -> getProductByBarcode(codigo)
    setTimeout(() => router.push("/produto"), 1600);
  };

  return (
    <div>
      <TopBar title="Escanear Produto" showBack />
      <div className="max-w-md mx-auto px-6 py-16 flex flex-col items-center text-center">
        <div className="relative w-64 h-64 rounded-[2.5rem] flex items-center justify-center mb-8 overflow-hidden bg-lilac-pale border-2 border-dashed border-purple-soft">
          {status === "scanning" ? (
            <div className="flex flex-col items-center gap-3">
              <Loader2 size={44} className="animate-spin text-purple-deep" />
              <span className="font-sans font-semibold text-sm text-purple-deep">
                Lendo código de barras…
              </span>
            </div>
          ) : (
            <Camera size={56} className="text-purple-deep" strokeWidth={1.5} />
          )}
        </div>
        <h2 className="font-display text-2xl mb-3 text-gray-dark">Escanear Produto</h2>
        <p className="font-sans text-sm mb-8 text-gray-mid">
          Posicione o código de barras do produto dentro do quadro para ver
          todas as informações.
        </p>
        <button
          onClick={startScan}
          disabled={status === "scanning"}
          className="font-sans font-bold text-white rounded-full px-8 py-4 flex items-center gap-2 transition hover:scale-[1.03] active:scale-[0.98] disabled:opacity-70 bg-gradient-to-br from-purple-soft to-purple-deep"
        >
          <ScanLine size={20} />
          {status === "scanning" ? "Escaneando…" : "Simular leitura"}
        </button>
      </div>
    </div>
  );
}
