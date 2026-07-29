import { InclusiveCard, Product } from "./types";

// Produto de exemplo — em produção, isso vem do Supabase via lib/supabase.ts
export const mockProduct: Product = {
  id: "1",
  barcode: "7891234567890",
  image: "🧴",
  brand: "Naturê",
  name: "Hidratante Facial Calmante",
  category: "Hidratante facial",
  description:
    "Um creme leve que hidrata e acalma a pele todos os dias, sem deixar sensação pesada.",
  price: "R$ 39,90",
  ingredients: ["Água", "Aloe vera", "Manteiga de karité", "Ácido hialurônico", "Pantenol"],
  tags: [
    { label: "Vegano", ok: true },
    { label: "Cruelty Free", ok: true },
    { label: "Sem álcool", ok: true },
    { label: "Sem perfume", ok: true },
  ],
  skinType: "Todos os tipos, incluindo pele sensível",
  usage: "Aplique de manhã e à noite, em pele limpa, com movimentos suaves.",
  rating: 4.8,
  reviews: 214,
  sensory: {
    smell: 1,
    texture: "Leve e cremosa",
    feel: "Absorção rápida, sem oleosidade",
    skinIndication: "Ideal para peles secas e sensíveis",
    keyIngredients: ["Aloe vera calmante", "Manteiga de karité nutritiva"],
  },
};

export const inclusiveCards: InclusiveCard[] = [
  { emoji: "🧴", label: "Procuro um hidratante" },
  { emoji: "☀️", label: "Quero protetor solar" },
  { emoji: "💄", label: "Quero maquiagem" },
  { emoji: "🧼", label: "Quero sabonete facial" },
  { emoji: "💇", label: "Quero shampoo" },
  { emoji: "😊", label: "Minha pele é sensível" },
  { emoji: "😣", label: "Tenho alergia" },
  { emoji: "👃", label: "Não gosto de perfume forte" },
  { emoji: "✋", label: "Não gosto de produtos pegajosos" },
  { emoji: "💰", label: "Quero um produto barato" },
  { emoji: "💰💰", label: "Posso pagar mais" },
  { emoji: "📍", label: "Onde encontro este produto?" },
  { emoji: "🙋", label: "Preciso de ajuda" },
  { emoji: "🛒", label: "Quero comprar este produto" },
  { emoji: "❤️", label: "Gostei" },
  { emoji: "❌", label: "Não gostei" },
];
