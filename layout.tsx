import { Droplets, Wind, Sparkles, ShieldCheck, Check, Leaf } from "lucide-react";
import { TopBar } from "@/components/TopBar";
import { SensoryBar } from "@/components/SensoryBar";
import { mockProduct } from "@/lib/data";

export default function PerfilSensorialPage() {
  const s = mockProduct.sensory;

  return (
    <div>
      <TopBar title="Perfil Sensorial" showBack />
      <div className="max-w-2xl mx-auto px-6 py-10 pb-24">
        <div className="text-center mb-10">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 bg-lilac-pale text-purple-deep">
            <Droplets size={28} />
          </div>
          <h1 className="font-display text-3xl mb-2 text-gray-dark">Perfil Sensorial</h1>
          <p className="font-sans text-sm text-gray-mid">
            {mockProduct.name} · {mockProduct.brand}
          </p>
        </div>

        <div className="grid gap-4">
          <div className="rounded-2xl p-6 bg-white border border-lilac-pale">
            <div className="flex items-center gap-2 mb-3">
              <Wind size={18} className="text-purple-deep" />
              <span className="font-sans font-bold text-sm text-gray-dark">Intensidade do cheiro</span>
            </div>
            <SensoryBar level={s.smell} />
            <p className="font-sans text-xs mt-2 text-gray-mid">Suave — quase imperceptível</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl p-6 bg-white border border-lilac-pale">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles size={18} className="text-purple-deep" />
                <span className="font-sans font-bold text-sm text-gray-dark">Textura</span>
              </div>
              <p className="font-sans text-sm text-gray-mid">{s.texture}</p>
            </div>
            <div className="rounded-2xl p-6 bg-white border border-lilac-pale">
              <div className="flex items-center gap-2 mb-2">
                <ShieldCheck size={18} className="text-purple-deep" />
                <span className="font-sans font-bold text-sm text-gray-dark">Sensação na pele</span>
              </div>
              <p className="font-sans text-sm text-gray-mid">{s.feel}</p>
            </div>
          </div>

          <div className="rounded-2xl p-6 bg-lilac-pale">
            <div className="flex items-center gap-2 mb-2">
              <Check size={18} className="text-purple-deep" />
              <span className="font-sans font-bold text-sm text-gray-dark">
                Indicação por tipo de pele
              </span>
            </div>
            <p className="font-sans text-sm text-purple-deep">{s.skinIndication}</p>
          </div>

          <div className="rounded-2xl p-6 bg-white border border-lilac-pale">
            <div className="flex items-center gap-2 mb-3">
              <Leaf size={18} className="text-purple-deep" />
              <span className="font-sans font-bold text-sm text-gray-dark">
                Ingredientes importantes
              </span>
            </div>
            <div className="flex flex-col gap-2">
              {s.keyIngredients.map((k) => (
                <div key={k} className="flex items-center gap-2 font-sans text-sm text-gray-mid">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-soft" />
                  {k}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
