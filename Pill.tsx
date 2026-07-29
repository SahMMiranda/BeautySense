import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AccessibilityProvider } from "@/context/AccessibilityContext";
import { BellaAssistant } from "@/components/BellaAssistant";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "BeautySense — Beleza para todos. Comunicação para todos.",
  description:
    "Escolha produtos cosméticos de forma simples, segura e independente. Pensado para pessoas autistas, não verbais e para qualquer um que tenha dificuldade de comunicação.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body className="font-sans bg-gray-page min-h-screen">
        <AccessibilityProvider>
          {children}
          <BellaAssistant />
          <footer className="text-center py-10">
            <p className="font-sans text-xs text-[#C9C2DB]">
              BeautySense · MVP · Compatível com WCAG 2.2
            </p>
          </footer>
        </AccessibilityProvider>
      </body>
    </html>
  );
}
