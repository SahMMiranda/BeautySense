import { Sparkles } from "lucide-react";

export function Logo({ size = 28 }: { size?: number }) {
  return (
    <div className="flex items-center gap-2 select-none">
      <div
        className="rounded-full flex items-center justify-center bg-gradient-to-br from-purple-soft to-purple-deep"
        style={{ width: size, height: size }}
      >
        <Sparkles size={size * 0.55} color="white" strokeWidth={2.2} />
      </div>
      <span
        className="font-sans font-extrabold tracking-tight text-gray-dark dark:text-white"
        style={{ fontSize: size * 0.62 }}
      >
        BeautySense
      </span>
    </div>
  );
}
